# bailiff-panel-client

React + Vite client for the "Panel komornika" QA recruitment exercise.

## Requirements

- Node.js 20+
- npm
- Running `bailiff-panel-server` at `http://localhost:8080`

## Install

```bash
npm install
```

## Configure

```bash
cp .env.example .env
```

Default API URL:

```text
VITE_API_BASE_URL=http://localhost:8080
```

## Run

```bash
npm run dev
```

The app is available at:

```text
http://localhost:5173
```

## Build

```bash
npm run build
```

## Tests

```bash
npm test
```
