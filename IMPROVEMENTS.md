# Production Readiness Improvements

This document outlines the improvements needed to make the Jari Demo boilerplate fully production-ready for any SaaS dashboard business domain requiring data manipulation.

## Priority Legend

- 🔴 **Critical** - Required before production deployment
- 🟠 **High** - Strongly recommended for production
- 🟡 **Medium** - Recommended for better DX and maintainability
- 🟢 **Low** - Nice to have, can be added iteratively

---

## 1. Testing Infrastructure 🔴

**Current State:** No testing framework configured.

### Required Additions

#### Unit Testing with Vitest

```bash
npm install -D vitest @vitest/coverage-v8 @vitest/ui
```

**Configuration (`vitest.config.ts`):**

```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    coverage: {
      provider: 'v8',
      thresholds: {
        lines: 80,
        branches: 80,
        functions: 80,
        statements: 80,
      },
    },
  },
});
```

#### React Component Testing

```bash
npm install -D @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

#### E2E Testing with Playwright

```bash
npm install -D @playwright/test
npx playwright install
```

**Playwright Config:**

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
});
```

#### Coverage Thresholds

- Statements: 80%
- Branches: 80%
- Functions: 80%
- Lines: 80%

---

## 2. Authentication & Authorization 🔴

**Current State:** AWS SDK for Cognito is installed but no auth implementation exists.

### Required: Create `@jari-demo/auth` Package

```
packages/auth/
├── src/
│   ├── index.ts
│   ├── AuthProvider.tsx      # React context for auth state
│   ├── useAuth.ts            # Hook for auth operations
│   ├── cognito-client.ts     # Cognito integration
│   ├── session.ts            # JWT/session management
│   ├── guards/
│   │   ├── ProtectedRoute.tsx
│   │   └── RoleGuard.tsx
│   └── types.ts
├── package.json
└── tsconfig.json
```

### Features to Implement

1. **Cognito Client Integration**
   - Sign up, sign in, sign out
   - Password reset flow
   - Email verification
   - MFA support

2. **Session Management**
   - JWT token storage (secure httpOnly cookies preferred)
   - Token refresh logic
   - Session expiration handling

3. **Protected Routes**

   ```typescript
   <ProtectedRoute>
     <Dashboard />
   </ProtectedRoute>
   ```

4. **Role-Based Access Control (RBAC)**

   ```typescript
   <RoleGuard roles={['admin', 'manager']}>
     <AdminPanel />
   </RoleGuard>
   ```

5. **Permission System**
   ```typescript
   interface Permission {
     resource: string;
     actions: ('create' | 'read' | 'update' | 'delete')[];
   }
   ```

---

## 3. State Management 🟠

**Current State:** No state management solution configured.

### Recommended: TanStack Query + Zustand

#### Server State: TanStack Query (already a peer dep)

```typescript
// Example query hook
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => apiClient.getUsers(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (user: CreateUserDto) => apiClient.createUser(user),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}
```

#### Client State: Zustand

```bash
npm install zustand
```

```typescript
import { create } from 'zustand';

interface AppState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));
```

#### Optimistic Updates Pattern

```typescript
useMutation({
  mutationFn: updateUser,
  onMutate: async (newUser) => {
    await queryClient.cancelQueries({ queryKey: ['users', newUser.id] });
    const previousUser = queryClient.getQueryData(['users', newUser.id]);
    queryClient.setQueryData(['users', newUser.id], newUser);
    return { previousUser };
  },
  onError: (err, newUser, context) => {
    queryClient.setQueryData(['users', newUser.id], context?.previousUser);
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ['users'] });
  },
});
```

---

## 4. Form Handling 🟠

**Current State:** No form library configured.

### Recommended: React Hook Form + Zod

```bash
npm install react-hook-form zod @hookform/resolvers
```

#### Form Schema Validation

```typescript
import { z } from 'zod';

export const userSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  role: z.enum(['admin', 'user', 'manager']),
  phone: z.string().optional(),
});

export type UserFormData = z.infer<typeof userSchema>;
```

#### Form Component Pattern

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

function UserForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
  });

  const onSubmit = (data: UserFormData) => {
    // Handle submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} />
      {errors.email && <span>{errors.email.message}</span>}
      {/* ... */}
    </form>
  );
}
```

#### Create Form Component Primitives

Add to `@jari-demo/ui-components`:

- `FormField` - Label + input + error wrapper
- `Input` - Styled input component
- `Select` - Dropdown component
- `Checkbox` - Styled checkbox
- `RadioGroup` - Radio button group
- `DatePicker` - Date selection (react-day-picker already installed)

---

## 5. API Layer Improvements 🟠

**Current State:** Basic fetch-based API client.

### Option A: tRPC (Recommended for TypeScript monorepos)

End-to-end type safety between client and server.

```bash
npm install @trpc/server @trpc/client @trpc/react-query
```

**Benefits:**

- Full type inference from backend to frontend
- No code generation needed
- Works well with React Query

### Option B: Enhanced API Client

If staying with REST, enhance the current client:

```typescript
// api-client improvements
class ApiClient {
  private cache: Map<string, CacheEntry>;
  private retryConfig: RetryConfig;

  // Request caching
  async get<T>(url: string, options?: RequestOptions): Promise<T> {
    const cached = this.cache.get(url);
    if (cached && !cached.isStale) return cached.data;
    // ...
  }

  // Automatic retry with exponential backoff
  private async withRetry<T>(fn: () => Promise<T>): Promise<T> {
    // ...
  }

  // Request cancellation
  async get<T>(url: string, signal?: AbortSignal): Promise<T> {
    // ...
  }
}
```

### API Versioning Strategy

```
/api/v1/users
/api/v2/users
```

Or header-based:

```
Accept: application/vnd.jari-demo.v1+json
```

---

## 6. CI/CD Pipeline 🔴

**Current State:** No CI/CD configuration.

### GitHub Actions Workflows

#### `.github/workflows/ci.yml`

```yaml
name: CI

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '24'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint

  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '24'
          cache: 'npm'
      - run: npm ci
      - run: npm run test:coverage
      - uses: codecov/codecov-action@v4

  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v4
        with:
          node-version: '24'
          cache: 'npm'
      - run: npm ci
      - run: npx nx affected --target=build --base=origin/main

  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '24'
          cache: 'npm'
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run e2e
```

#### `.github/workflows/deploy.yml`

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-api:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '24'
          cache: 'npm'
      - run: npm ci
      - run: npm run build:all
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
      - run: npm run deploy:api -- --stage prod
```

### NX Affected Commands

Leverage NX for efficient CI:

```bash
# Only build/test affected packages
npx nx affected --target=build --base=origin/main
npx nx affected --target=test --base=origin/main
npx nx affected --target=lint --base=origin/main
```

---

## 7. Environment Management 🔴

**Current State:** No environment configuration.

### Create `.env.example` Files

#### Root `.env.example`

```env
# Node
NODE_ENV=development

# API
VITE_API_URL=http://localhost:3000

# AWS (for local development)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=

# Cognito
VITE_COGNITO_USER_POOL_ID=
VITE_COGNITO_CLIENT_ID=
```

#### `apps/api/.env.example`

```env
STAGE=dev
AWS_REGION=us-east-1
COGNITO_USER_POOL_ID=
SES_FROM_EMAIL=
DYNAMODB_TABLE_PREFIX=jari-demo-
```

### Environment Validation with Zod

```typescript
// config/env.ts
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'staging', 'production']),
  VITE_API_URL: z.string().url(),
  VITE_COGNITO_USER_POOL_ID: z.string().min(1),
  VITE_COGNITO_CLIENT_ID: z.string().min(1),
});

export const env = envSchema.parse({
  NODE_ENV: import.meta.env.MODE,
  VITE_API_URL: import.meta.env.VITE_API_URL,
  VITE_COGNITO_USER_POOL_ID: import.meta.env.VITE_COGNITO_USER_POOL_ID,
  VITE_COGNITO_CLIENT_ID: import.meta.env.VITE_COGNITO_CLIENT_ID,
});
```

### Secrets Management

Use AWS Secrets Manager for sensitive values:

```typescript
import {
  SecretsManagerClient,
  GetSecretValueCommand,
} from '@aws-sdk/client-secrets-manager';

async function getSecret(secretName: string): Promise<string> {
  const client = new SecretsManagerClient({ region: process.env.AWS_REGION });
  const response = await client.send(
    new GetSecretValueCommand({ SecretId: secretName }),
  );
  return response.SecretString!;
}
```

---

## 8. Observability 🟠

**Current State:** Basic console logging.

### Error Tracking: Sentry

```bash
npm install @sentry/react @sentry/node
```

```typescript
// Frontend
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration(),
  ],
  tracesSampleRate: 0.1,
  replaysSessionSampleRate: 0.1,
});
```

### Structured Logging

```typescript
// Backend logging
interface LogEntry {
  level: 'debug' | 'info' | 'warn' | 'error';
  message: string;
  timestamp: string;
  requestId?: string;
  userId?: string;
  metadata?: Record<string, unknown>;
}

function log(entry: LogEntry): void {
  console.log(JSON.stringify(entry));
}
```

### Performance Monitoring

- **Frontend:** Web Vitals tracking
- **Backend:** Lambda cold start monitoring
- **Database:** Query performance tracking

### Analytics Integration

Consider:

- PostHog (open source)
- Mixpanel
- Amplitude

---

## 9. Security Hardening 🔴

**Current State:** CORS configured, but minimal security measures.

### Input Validation Library

Create shared validation schemas:

```typescript
// @jari-demo/validation
import { z } from 'zod';

export const sanitizeString = (str: string) =>
  str.replace(/<[^>]*>/g, '').trim();

export const emailSchema = z
  .string()
  .email()
  .transform((s) => s.toLowerCase());
export const uuidSchema = z.string().uuid();
export const paginationSchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().min(1).max(100).default(20),
});
```

### Rate Limiting

```typescript
// API Gateway level or application level
const rateLimit = {
  anonymous: { requests: 100, window: '15m' },
  authenticated: { requests: 1000, window: '15m' },
};
```

### CORS Configuration Per Environment

```yaml
# serverless.yml
httpApi:
  cors:
    allowedOrigins:
      - ${self:custom.corsOrigins.${sls:stage}}

custom:
  corsOrigins:
    dev: '*'
    staging: 'https://staging.jari-demo.com'
    prod: 'https://jari-demo.com'
```

### Security Headers

```typescript
const securityHeaders = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Content-Security-Policy': "default-src 'self'",
};
```

### Dependency Auditing

```json
// package.json
{
  "scripts": {
    "audit": "npm audit --audit-level=high",
    "audit:fix": "npm audit fix"
  }
}
```

---

## 10. Developer Experience 🟡

**Current State:** Basic monorepo setup.

### Storybook for UI Components

```bash
npx storybook@latest init
```

```typescript
// packages/ui-components/.storybook/main.ts
export default {
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx|mdx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
  ],
  framework: '@storybook/react-vite',
};
```

### Component Documentation

```typescript
// Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    children: 'Button',
    variant: 'primary',
  },
};
```

### API Documentation (OpenAPI/Swagger)

```bash
npm install -D @serverless/typescript serverless-openapi-documentation
```

### Database Seeding

```typescript
// scripts/seed.ts
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';

async function seed() {
  // Seed development data
  const users = [
    { id: '1', email: 'admin@example.com', role: 'admin' },
    { id: '2', email: 'user@example.com', role: 'user' },
  ];

  for (const user of users) {
    await createUser(user);
  }
}
```

---

## 11. Production Infrastructure 🟠

**Current State:** Single stage deployment configured.

### Database Migrations Strategy

Consider using:

- **DynamoDB:** Version-controlled table schemas with CloudFormation
- **SQL (if needed):** Drizzle ORM or Prisma Migrate

### Multi-Environment Setup

```
environments/
├── dev/
│   └── serverless.yml
├── staging/
│   └── serverless.yml
└── prod/
    └── serverless.yml
```

Or use Serverless stages:

```bash
serverless deploy --stage dev
serverless deploy --stage staging
serverless deploy --stage prod
```

### Feature Flags System

```typescript
interface FeatureFlag {
  key: string;
  enabled: boolean;
  rolloutPercentage?: number;
  allowedUsers?: string[];
}

function isFeatureEnabled(flagKey: string, userId?: string): boolean {
  // Check feature flag configuration
}
```

Consider: LaunchDarkly, Flagsmith, or custom implementation.

### A/B Testing Capability

```typescript
interface Experiment {
  id: string;
  variants: Array<{
    id: string;
    weight: number;
  }>;
}

function getVariant(experimentId: string, userId: string): string {
  // Deterministic variant assignment
}
```

---

## 12. Missing App: React + Vite Web Application 🔴

**Current State:** No frontend web application exists.

### Create `apps/web/`

```
apps/web/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── router/
│   │   ├── index.tsx
│   │   └── routes.tsx
│   ├── layouts/
│   │   ├── MainLayout.tsx
│   │   └── AuthLayout.tsx
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── Login/
│   │   └── NotFound/
│   ├── features/
│   │   └── [domain-specific]/
│   ├── hooks/
│   ├── lib/
│   └── styles/
├── public/
├── index.html
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── project.json
└── package.json
```

### Router Setup

**Option A: React Router (Recommended)**

```bash
npm install react-router-dom
```

```typescript
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'clientes', element: <Clientes /> },
      // ...
    ],
  },
  {
    path: '/login',
    element: <Login />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}
```

**Option B: TanStack Router**

```bash
npm install @tanstack/react-router
```

Type-safe routing with automatic route generation.

### Layout System

```typescript
// layouts/MainLayout.tsx
import { Outlet } from 'react-router-dom';

export function MainLayout() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <Navbar />
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
```

### Integration of All Packages

```typescript
// main.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TourProvider, ToastProvider, ThemeProvider } from '@jari-demo/ui-components';
import { AuthProvider } from '@jari-demo/auth'; // Future package

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider>
          <ToastProvider>
            <TourProvider>
              <App />
            </TourProvider>
          </ToastProvider>
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
```

---

## Implementation Roadmap

### Phase 1: Foundation (Weeks 1-2)

- [ ] Create `apps/web` React application
- [ ] Set up routing and layouts
- [ ] Configure environment variables
- [ ] Create `.env.example` files

### Phase 2: Testing & CI (Weeks 2-3)

- [ ] Add Vitest configuration
- [ ] Write initial unit tests
- [ ] Set up GitHub Actions CI pipeline
- [ ] Add Playwright for E2E

### Phase 3: Authentication (Weeks 3-4)

- [ ] Create `@jari-demo/auth` package
- [ ] Implement Cognito integration
- [ ] Add protected routes
- [ ] Implement RBAC

### Phase 4: State & Forms (Week 4-5)

- [ ] Set up TanStack Query patterns
- [ ] Add Zustand for client state
- [ ] Implement React Hook Form + Zod
- [ ] Create form primitives in ui-components

### Phase 5: Security & Observability (Week 5-6)

- [ ] Add Sentry integration
- [ ] Implement structured logging
- [ ] Add security headers
- [ ] Set up rate limiting
- [ ] Configure CORS per environment

### Phase 6: DX & Documentation (Week 6-7)

- [ ] Set up Storybook
- [ ] Document all components
- [ ] Add OpenAPI documentation
- [ ] Create database seeding scripts

### Phase 7: Production Readiness (Week 7-8)

- [ ] Multi-environment deployment
- [ ] Feature flags system
- [ ] Performance monitoring
- [ ] Final security audit

---

## Resources

- [NX Documentation](https://nx.dev)
- [Serverless Framework](https://www.serverless.com/framework/docs)
- [AWS SDK for JavaScript v3](https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/)
- [TanStack Query](https://tanstack.com/query)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
