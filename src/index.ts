import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Create the MCP server
const server = new McpServer({
  name: "yt-transcriber",
  version: "1.0.0",
});

// Define the tool
server.tool(
  "transcribe_youtube",
  "Fetches the transcript and generates a summary for a YouTube video",
  {
    url: z.string().describe("The YouTube video URL to transcribe"),
  },
  async ({ url }) => {
    console.error(`🎬 Transcribing: ${url}`);

    try {
      const response = await fetch("http://localhost:3000/transcribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json() as {
        video_id: string;
        transcript: string;
        summary: string;
      };

      return {
        content: [
          {
            type: "text",
            text: `## Summary\n\n${data.summary}\n\n## Full Transcript\n\n${data.transcript}`,
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error: ${error instanceof Error ? error.message : "Unknown error"}`,
          },
        ],
        isError: true,
      };
    }
  }
);

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("YT Transcriber MCP server running");
}

main().catch(console.error);