<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.png">
  <img src=".github/assets/banner-light.png" alt="devbot" width="100%">
</picture>

## Features

- Commands in `commands/` and features in `features/`, detected and registered automatically
- Example slash commands for encoding, hashes, QR codes and ping
- Join-to-create voice channels as an optional feature
- Webhook logging to a Discord channel
- Custom presence set through environment variables

## Quick start

```bash
npm install
cp .env.example .env   # set DISCORD_TOKEN and DISCORD_CLIENT_ID
npm start
```

Or with Docker: `docker compose up -d --build`

## Stack

Node.js 20+, discord.js 14, Docker

## License

[PolyForm Noncommercial 1.0.0](LICENSE), © zeroXmrcl. Tags up to and including v2026.2.1 stay under the previous custom license.
