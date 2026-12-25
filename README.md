# Zyntro Clip

A private-access AI video clipping workspace.

## Stack
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Lucide icons

## Development
```bash
npm install
npm run dev
```

## Current status
The initial activation-page UI is scaffolded. License validation is intentionally not simulated in the browser; the secure server-side license service, database, admin panel, and clip-processing pipeline are still to be implemented.

## Environment
Never commit API credentials or database secrets. Use server-only environment variables.