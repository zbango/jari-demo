# Jari Demo - SaaS Dashboard Boilerplate

A production-ready NX monorepo boilerplate for building SaaS dashboard applications. This starter provides a solid foundation with shared packages, serverless API, and comprehensive tooling for any business domain requiring data manipulation.

## Tech Stack

| Category            | Technology                           | Version  |
| ------------------- | ------------------------------------ | -------- |
| **Runtime**         | Node.js                              | 24.12.0+ |
| **Package Manager** | NPM                                  | 10.0.0+  |
| **Monorepo**        | NX                                   | 20.3.2   |
| **Language**        | TypeScript                           | 5.7.2    |
| **Frontend**        | React                                | 19.0.0   |
| **Build Tool**      | Vite                                 | 6.0.5    |
| **Styling**         | Tailwind CSS                         | 3.4.17   |
| **Backend**         | Serverless Framework                 | 4.29.0   |
| **Cloud**           | AWS (Lambda, DynamoDB, Cognito, SES) | -        |
| **Linting**         | ESLint                               | 9.18.0   |
| **Formatting**      | Prettier                             | 3.4.2    |
| **Git Hooks**       | Husky                                | 9.1.7    |

## Project Structure

```
jari-demo/
├── apps/
│   └── api/                    # AWS Lambda serverless API
├── packages/
│   ├── data-models/            # Shared TypeScript interfaces
│   ├── api-client/             # HTTP client for API communication
│   └── ui-components/          # React component library
├── .husky/                     # Git hooks configuration
├── nx.json                     # NX workspace configuration
├── tsconfig.base.json          # Base TypeScript configuration
├── .eslintrc.js                # ESLint configuration
├── .prettierrc                 # Prettier configuration
└── package.json                # Root package configuration
```

## Prerequisites

- **Node.js**: >= 24.12.0 (use [NVM](https://github.com/nvm-sh/nvm) for version management)
- **NPM**: >= 10.0.0
- **AWS Account**: Required for API deployment (Cognito, DynamoDB, SES, Lambda)
- **AWS CLI**: Configured with appropriate credentials for deployment

## Quick Start

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd jari-demo

# Install dependencies
npm install

# Build all packages
npm run build:all
```

### Development

```bash
# Run API locally (serverless-offline on port 3000)
npm run dev:api

# Run web app (when available)
npm run dev:web

# Run all apps concurrently
npm run dev:all
```

### Deployment

```bash
# Deploy API to AWS
npm run deploy:api
```

## Available Scripts

| Script                | Description                                     |
| --------------------- | ----------------------------------------------- |
| `npm run build:all`   | Build all packages and apps in dependency order |
| `npm run dev:web`     | Start web app in development mode               |
| `npm run dev:desktop` | Start desktop app in development mode           |
| `npm run dev:all`     | Run web and desktop apps concurrently           |
| `npm run deploy:api`  | Deploy serverless API to AWS                    |
| `npm run clean`       | Reset NX cache                                  |
| `npm run lint`        | Run ESLint on all packages                      |
| `npm run lint:fix`    | Run ESLint with auto-fix                        |

## Packages

### [@jari-demo/data-models](./packages/data-models/README.md)

Shared TypeScript interfaces and types for API communication and database models. This is the foundational package with no dependencies.

### [@jari-demo/api-client](./packages/api-client/README.md)

HTTP client for communicating with the backend API. Built on native `fetch` with full TypeScript support.

### [@jari-demo/ui-components](./packages/ui-components/README.md)

React component library including buttons, themes, toast notifications, and product tour system. Built with Tailwind CSS.

## Apps

### [API](./apps/api/README.md)

AWS Lambda serverless API using Serverless Framework. Includes integrations with Cognito, DynamoDB, and SES.

## Development Workflow

### Branching Strategy

- `main` - Production-ready code
- `feature/*` - New features
- `fix/*` - Bug fixes
- `chore/*` - Maintenance tasks

### Commit Convention

This project enforces [Conventional Commits](https://www.conventionalcommits.org/) via Husky pre-commit hooks.

**Format:** `type(scope?): subject`

**Valid Types:**

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Code style changes (formatting, semicolons, etc.)
- `refactor` - Code refactoring
- `perf` - Performance improvements
- `test` - Adding or updating tests
- `build` - Build system changes
- `ci` - CI configuration changes
- `chore` - Maintenance tasks
- `revert` - Reverting changes

**Examples:**

```bash
git commit -m "feat: add user authentication"
git commit -m "fix(api): resolve CORS issue"
git commit -m "docs: update README with deployment instructions"
```

## Code Quality

### ESLint

TypeScript-aware linting with React best practices:

- Strict TypeScript rules
- React Hooks validation
- Console usage warnings (except `warn`/`error`)
- Unused variables must be prefixed with `_`

### Prettier

Consistent code formatting:

- Single quotes
- Trailing commas on all
- Automatic formatting on commit

### Pre-commit Hooks

Husky runs the following on every commit:

1. **lint-staged**: Lints and formats staged files
2. **commit-msg**: Validates commit message format

## Path Aliases

TypeScript path aliases are configured for clean imports:

```typescript
import { ApiRequest, ApiResponse } from '@jari-demo/data-models';
import { ApiClient } from '@jari-demo/api-client';
import { Button, useTheme } from '@jari-demo/ui-components';
```

## Dependency Graph

```
@jari-demo/data-models (base types)
         │
         ▼
@jari-demo/api-client (HTTP client)
         │
         ▼
@jari-demo/ui-components (React components)
         │
         ▼
    Applications (web, api, desktop)
```

## Environment Setup

### AWS Configuration

Ensure AWS CLI is configured with appropriate credentials:

```bash
aws configure
```

Required AWS services:

- **Lambda** - Serverless function execution
- **API Gateway** - HTTP API endpoints
- **Cognito** - User authentication
- **DynamoDB** - NoSQL database
- **SES** - Email service

### Local Development

The API can be run locally using serverless-offline:

```bash
cd apps/api
npm run dev
# API available at http://localhost:3000
```

## NX Commands

This monorepo uses NX for build orchestration:

```bash
# Build specific package
npx nx build @jari-demo/data-models

# Run affected builds (for CI)
npx nx affected --target=build

# View dependency graph
npx nx graph

# Reset cache
npx nx reset
```

## License

[Add your license here]

---

For production readiness improvements and roadmap, see [IMPROVEMENTS.md](./IMPROVEMENTS.md).
