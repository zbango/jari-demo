# Jari Demo API

AWS Lambda serverless API backend using Serverless Framework. Provides REST endpoints for the Jari Demo SaaS application.

## Purpose

This application serves as the backend API for the Jari Demo platform. It runs on AWS Lambda with API Gateway, integrating with AWS Cognito for authentication, DynamoDB for data storage, and SES for email services.

## AWS Services Used

| Service         | Purpose                            |
| --------------- | ---------------------------------- |
| **Lambda**      | Serverless function execution      |
| **API Gateway** | HTTP API routing and CORS          |
| **Cognito**     | User authentication and management |
| **DynamoDB**    | NoSQL database storage             |
| **SES**         | Email sending service              |

## Prerequisites

- AWS Account with appropriate permissions
- AWS CLI configured with credentials
- Node.js >= 24.12.0
- Serverless Framework 4.x

## Quick Start

### Installation

```bash
# From the root of the monorepo
npm install

# Build dependencies
npm run build:all
```

### Local Development

```bash
# Start local API server
cd apps/api
npm run dev

# Or from root
npm run dev:api
```

The API will be available at `http://localhost:3000`.

### Deployment

```bash
# Deploy to AWS (default: dev stage)
npm run deploy

# Or from root
npm run deploy:api
```

## API Endpoints

### POST /api/echo

Echoes back the received message with metadata.

**Request:**

```json
{
  "message": "Hello, API!",
  "timestamp": 1706745600000,
  "source": "web"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "message": "Hello, API!",
    "timestamp": 1706745600000,
    "source": "web"
  },
  "receivedAt": "2024-02-01T12:00:00.000Z"
}
```

**Error Response:**

```json
{
  "success": false,
  "error": "Error message"
}
```

## Available Scripts

| Script           | Description                            |
| ---------------- | -------------------------------------- |
| `npm run dev`    | Start serverless-offline on port 3000  |
| `npm run deploy` | Deploy to AWS (dev stage)              |
| `npm run remove` | Remove deployed stack from AWS         |
| `npm run logs`   | Tail CloudWatch logs for echo function |

## Environment Variables

Configure these in your AWS environment or `.env` file:

| Variable     | Description                           | Required                |
| ------------ | ------------------------------------- | ----------------------- |
| `STAGE`      | Deployment stage (dev, staging, prod) | No (default: dev)       |
| `AWS_REGION` | AWS region for deployment             | No (default: us-east-1) |

## Serverless Configuration

Key settings from `serverless.yml`:

```yaml
service: jari-demo-api
provider:
  name: aws
  runtime: nodejs22.x
  region: us-east-1
  memorySize: 512
  timeout: 30

functions:
  echo:
    handler: .build/handlers/echo.handler
    events:
      - httpApi:
          path: /api/echo
          method: post
```

### CORS Configuration

CORS is enabled for all origins to support web and desktop clients:

```yaml
httpApi:
  cors:
    allowedOrigins:
      - '*'
    allowedHeaders:
      - Content-Type
      - Authorization
    allowedMethods:
      - POST
      - GET
      - OPTIONS
```

## IAM Permissions

The Lambda function requires these IAM permissions:

### Cognito User Management

```yaml
- Effect: Allow
  Action:
    - cognito-idp:AdminCreateUser
    - cognito-idp:AdminSetUserPassword
    - cognito-idp:AdminGetUser
    - cognito-idp:AdminUpdateUserAttributes
    - cognito-idp:AdminDeleteUser
    - cognito-idp:AdminEnableUser
    - cognito-idp:AdminDisableUser
  Resource: 'arn:aws:cognito-idp:${region}:${accountId}:userpool/*'
```

### SES Email

```yaml
- Effect: Allow
  Action:
    - ses:SendEmail
    - ses:SendRawEmail
  Resource: '*'
```

## Project Structure

```
apps/api/
├── src/
│   ├── handlers/
│   │   └── echo.ts        # Echo endpoint handler
│   └── lib/               # Utility functions
├── .build/                # Compiled output (generated)
├── serverless.yml         # Serverless Framework config
├── tsconfig.json          # TypeScript config
├── project.json           # NX project config
└── package.json           # Dependencies
```

## Handler Implementation

Handlers follow the AWS Lambda pattern:

```typescript
import { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from 'aws-lambda';
import { ApiRequest, ApiResponse } from '@jari-demo/data-models';

export const handler = async (
  event: APIGatewayProxyEventV2,
): Promise<APIGatewayProxyResultV2> => {
  try {
    const body: ApiRequest = JSON.parse(event.body || '{}');

    const response: ApiResponse = {
      success: true,
      data: body,
      receivedAt: new Date().toISOString(),
    };

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify(response),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, error: String(error) }),
    };
  }
};
```

## Dependencies

| Package                                     | Purpose                  |
| ------------------------------------------- | ------------------------ |
| `@aws-sdk/client-cognito-identity-provider` | Cognito user management  |
| `@aws-sdk/client-dynamodb`                  | DynamoDB operations      |
| `@aws-sdk/client-ses`                       | Email sending            |
| `@aws-sdk/lib-dynamodb`                     | DynamoDB document client |
| `@jari-demo/data-models`                    | Shared TypeScript types  |

## Viewing Logs

```bash
# Tail logs for the echo function
npm run logs

# Or use serverless CLI directly
serverless logs -f echo -t --stage dev
```

## Troubleshooting

### Common Issues

**CORS Errors:**

- Ensure the handler returns `Access-Control-Allow-Origin` header
- Check that httpApi CORS is configured in serverless.yml

**Deployment Failures:**

- Verify AWS credentials are configured
- Check IAM permissions for CloudFormation, Lambda, API Gateway
- Ensure Node.js version matches runtime

**Local Development Issues:**

- Ensure serverless-offline is installed
- Check that port 3000 is not in use
- Verify the build output exists in `.build/`

## AWS Setup Requirements

1. **AWS Account** with admin access or appropriate IAM permissions
2. **Cognito User Pool** (create manually or via CloudFormation)
3. **SES** verified domain/email for sending
4. **DynamoDB** tables (create as needed for your business domain)

## NX Commands

```bash
# Build the API
npx nx build api

# Deploy
npx nx deploy api

# Remove from AWS
npx nx remove api

# View logs
npx nx logs api
```
