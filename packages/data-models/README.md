# @jari-demo/data-models

Shared TypeScript interfaces and types for the Jari Demo monorepo. This package provides the foundational type definitions for API communication and database models.

## Purpose

This package serves as the single source of truth for all shared types across the monorepo. It has no dependencies, making it the base layer of the dependency graph.

## Installation

This package is automatically available within the monorepo via workspace resolution:

```typescript
import { ApiRequest, ApiResponse, IBaseSQLModel } from '@jari-demo/data-models';
```

## Available Interfaces

### ApiRequest

Defines the structure for incoming API requests.

```typescript
interface ApiRequest {
  message: string; // The message content
  timestamp: number; // Unix timestamp of the request
  source: 'web' | 'desktop'; // Origin of the request
}
```

**Usage:**

```typescript
import { ApiRequest } from '@jari-demo/data-models';

const request: ApiRequest = {
  message: 'Hello, API!',
  timestamp: Date.now(),
  source: 'web',
};
```

### ApiResponse

Defines the structure for API responses.

```typescript
interface ApiResponse {
  success: boolean; // Whether the request was successful
  data: ApiRequest; // The echoed request data
  receivedAt: string; // ISO timestamp of when the request was received
}
```

**Usage:**

```typescript
import { ApiResponse } from '@jari-demo/data-models';

const response: ApiResponse = {
  success: true,
  data: {
    message: 'Hello, API!',
    timestamp: 1706745600000,
    source: 'web',
  },
  receivedAt: '2024-02-01T12:00:00.000Z',
};
```

### IBaseSQLModel

Base interface for all SQL database models. Provides common fields for tracking record creation and updates.

```typescript
interface IBaseSQLModel {
  id: number; // Primary key
  created_at: string; // Creation timestamp
  updated_at: string; // Last update timestamp
}
```

**Usage:**

```typescript
import { IBaseSQLModel } from '@jari-demo/data-models';

interface User extends IBaseSQLModel {
  email: string;
  name: string;
  role: 'admin' | 'user';
}

const user: User = {
  id: 1,
  email: 'user@example.com',
  name: 'John Doe',
  role: 'user',
  created_at: '2024-02-01T12:00:00.000Z',
  updated_at: '2024-02-01T12:00:00.000Z',
};
```

## Build Commands

```bash
# Build the package
npx nx build @jari-demo/data-models

# Clean build artifacts
npx nx clean @jari-demo/data-models
```

## Export Structure

```
src/
├── index.ts          # Main exports
├── api-request.ts    # ApiRequest interface
├── api-response.ts   # ApiResponse interface
└── db.ts             # IBaseSQLModel interface
```

## Output

The package compiles to ESM JavaScript with TypeScript declaration files:

```
dist/
└── packages/
    └── data-models/
        └── src/
            ├── index.js
            ├── index.d.ts
            ├── api-request.js
            ├── api-request.d.ts
            ├── api-response.js
            ├── api-response.d.ts
            ├── db.js
            └── db.d.ts
```

## Extending Types

When adding new shared types:

1. Create a new file in `src/` with the interface definition
2. Export it from `src/index.ts`
3. Rebuild the package: `npx nx build @jari-demo/data-models`

**Example:**

```typescript
// src/pagination.ts
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// src/index.ts
export { ApiRequest } from './api-request';
export { ApiResponse } from './api-response';
export { IBaseSQLModel } from './db';
export { PaginatedResponse } from './pagination'; // Add new export
```
