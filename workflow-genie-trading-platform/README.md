# Workflow Genie Trading Platform

Node.js/TypeScript server for the Workflow Genie Trading Platform.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional):
```
PORT=3001
MONGODB_URI=mongodb://localhost:27017/workflow-genie-trading
```

3. Run in development mode:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
npm start
```

## API Endpoints

- `GET /` - Welcome message
- `GET /health` - Health check endpoint

## Technology Stack

- Node.js
- Express.js
- TypeScript
- MongoDB (Mongoose)

