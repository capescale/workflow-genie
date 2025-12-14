# Workflow Genie UI

Angular frontend application for the Workflow Genie investment bank workflow management system.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Setup

1. Install dependencies:
```bash
npm install
```

2. Make sure the backend server is running on port 3000.

3. Run the development server:
```bash
npm start
```

4. Open [http://localhost:4200](http://localhost:4200) in your browser.

## Build

To build for production:
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Features

- View all workflows in a Material Design table
- Filter and sort workflows
- Update workflow status inline
- Delete workflows
- View workflow details (base fields)
- Responsive design with Angular Material

## API Endpoints Used

- `GET /api/workflows` - Get all workflows
- `GET /api/workflows/:workflowId` - Get workflow by ID
- `PUT /api/workflows/:workflowId` - Update workflow
- `DELETE /api/workflows/:workflowId` - Delete workflow

## Technology Stack

- Angular 17
- Angular Material
- TypeScript
- RxJS
