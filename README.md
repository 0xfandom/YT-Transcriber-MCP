# YT Transcriber MCP Server

An MCP (Model Context Protocol) server that connects Claude Code to the [yt-transcriber](https://github.com/0xfandom/YT-Transcriber-rs) Rust backend. Lets you fetch YouTube transcripts and summaries directly inside Claude Code.

## How It Works
```
Claude Code → MCP Server → Rust Backend (/transcribe) → yt-dlp + Groq → transcript + summary
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Claude Code](https://claude.ai/code) CLI installed
- [yt-transcriber](https://github.com/0xfandom/YT-Transcriber-rs) Rust backend running locally

## Setup

### 1. Clone the repo
```bash
git clone https://github.com/0xfandom/YT-Transcriber-MCP
cd YT-Transcriber-MCP
```

### 2. Install dependencies
```bash
npm install
```

### 3. Build the project
```bash
npm run build
```

### 4. Register with Claude Code
```bash
claude mcp add yt-transcriber -- node /absolute/path/to/yt-transcriber-mcp/build/index.js
```

Replace `/absolute/path/to/yt-transcriber-mcp` with the actual path on your machine. You can get it by running `pwd` inside the project folder.

Verify it was added:
```bash
claude mcp list
```

### 5. Start the Rust backend

Make sure the [yt-transcriber](https://github.com/0xfandom/YT-Transcriber-rs) backend is running before using the tool:
```bash
cd /path/to/yt-transcriber
cargo run
```

Server should be running at `http://localhost:3000`.

## Usage

Open Claude Code and just ask:
```
transcribe this video: https://www.youtube.com/watch?v=dQw4w9WgXcQ
```

Claude will automatically call the `transcribe_youtube` tool and return:
- A markdown summary of the video
- The full transcript

## Tech Stack

- **TypeScript** — MCP server language
- **MCP SDK** — official Anthropic MCP SDK
- **Zod** — input validation