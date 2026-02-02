# @jari-demo/api-client

TypeScript HTTP client for communicating with the Jari Demo API backend. Built on native `fetch` with full type safety.

## Purpose

This package provides a type-safe HTTP client that abstracts API communication. It uses interfaces from `@jari-demo/data-models` to ensure consistent request and response typing across the application.

## Installation

This package is automatically available within the monorepo via workspace resolution:

```typescript
import { ApiClient } from '@jari-demo/api-client';
```

## Dependencies

| Package                  | Purpose                                      |
| ------------------------ | -------------------------------------------- |
| `@jari-demo/data-models` | TypeScript interfaces for requests/responses |

## Usage

### Basic Usage

```typescript
import { ApiClient } from '@jari-demo/api-client';
import { ApiRequest } from '@jari-demo/data-models';

// Initialize the client with your API base URL
const client = new ApiClient('https://api.example.com');

// Create a request
const request: ApiRequest = {
  message: 'Hello, API!',
  timestamp: Date.now(),
  source: 'web',
};

// Send the request
const response = await client.sendMessage(request);

if (response.success) {
  console.log('Received at:', response.receivedAt);
  console.log('Data:', response.data);
}
```

### With Local Development

```typescript
import { ApiClient } from '@jari-demo/api-client';

// Use serverless-offline local endpoint
const client = new ApiClient('http://localhost:3000');
```

### In React Components

```typescript
import { ApiClient } from '@jari-demo/api-client';
import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const client = new ApiClient(API_URL);

function MessageForm() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await client.sendMessage({
        message,
        timestamp: Date.now(),
        source: 'web'
      });

      if (response.success) {
        console.log('Message sent successfully');
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button type="submit" disabled={loading}>
        Send
      </button>
    </form>
  );
}
```

## API Reference

### `ApiClient`

#### Constructor

```typescript
constructor(baseUrl: string)
```

| Parameter | Type     | Description                                               |
| --------- | -------- | --------------------------------------------------------- |
| `baseUrl` | `string` | The base URL of the API (e.g., `https://api.example.com`) |

#### Methods

##### `sendMessage(request: ApiRequest): Promise<ApiResponse>`

Sends a message to the `/api/echo` endpoint.

| Parameter | Type         | Description         |
| --------- | ------------ | ------------------- |
| `request` | `ApiRequest` | The request payload |

**Returns:** `Promise<ApiResponse>` - The API response

**Throws:** `Error` - If the request fails or returns a non-OK status

## Error Handling

The client throws errors for failed requests. Always wrap calls in try-catch:

```typescript
import { ApiClient } from '@jari-demo/api-client';

const client = new ApiClient('https://api.example.com');

try {
  const response = await client.sendMessage({
    message: 'Hello',
    timestamp: Date.now(),
    source: 'web',
  });

  // Handle success
  console.log(response.data);
} catch (error) {
  if (error instanceof Error) {
    // Handle network or HTTP errors
    console.error('API Error:', error.message);
  }
}
```

### Common Errors

| Error                     | Cause                             | Solution                                        |
| ------------------------- | --------------------------------- | ----------------------------------------------- |
| `Failed to fetch`         | Network unavailable or CORS issue | Check network connection and CORS configuration |
| `HTTP error! status: 404` | Endpoint not found                | Verify the API URL and endpoint path            |
| `HTTP error! status: 500` | Server error                      | Check API logs for details                      |

## Configuration Options

The client is designed to be simple and straightforward. For advanced configuration needs, you can extend the class:

```typescript
import { ApiClient } from '@jari-demo/api-client';

class AuthenticatedApiClient extends ApiClient {
  private token: string;

  constructor(baseUrl: string, token: string) {
    super(baseUrl);
    this.token = token;
  }

  // Override or add methods as needed
}
```

## Build Commands

```bash
# Build the package
npx nx build @jari-demo/api-client

# Clean build artifacts
npx nx clean @jari-demo/api-client
```

## Export Structure

```
src/
├── index.ts        # Main exports
└── api-client.ts   # ApiClient class implementation
```

## Notes

- The client uses native `fetch` API (no external HTTP libraries)
- All requests are made with `Content-Type: application/json`
- Request bodies are automatically JSON-serialized
- Response bodies are automatically JSON-parsed
- Console logging is used for debugging (requests and responses are logged)
