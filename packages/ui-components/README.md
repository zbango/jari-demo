# @jari-demo/ui-components

React component library for the Jari Demo monorepo. Includes UI components, theme system, toast notifications, and product tour functionality.

## Purpose

This package provides a cohesive set of React components and utilities for building consistent user interfaces across applications. Built with Tailwind CSS and designed for React 19.

## Installation

This package is automatically available within the monorepo via workspace resolution:

```typescript
import { Button, useTheme, useTour } from '@jari-demo/ui-components';
```

## Peer Dependencies

Ensure these are installed in your application:

| Package                 | Version |
| ----------------------- | ------- |
| `react`                 | ^19.0.0 |
| `react-dom`             | ^19.0.0 |
| `@tanstack/react-query` | ^5.62.0 |

## Component Catalog

### Button

A versatile button component with multiple variants and states.

```typescript
import { Button } from '@jari-demo/ui-components';

// Primary button (default)
<Button>Click me</Button>

// With variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="gradient">Gradient</Button>
<Button variant="neutral">Neutral</Button>

// With sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// With loading state
<Button isLoading>Processing...</Button>

// Full width
<Button fullWidth>Full Width</Button>

// With icon
import { FiPlus } from 'react-icons/fi';
<Button icon={<FiPlus />}>Add Item</Button>
```

**Props:**

| Prop        | Type                                                             | Default     | Description                     |
| ----------- | ---------------------------------------------------------------- | ----------- | ------------------------------- |
| `variant`   | `'primary' \| 'secondary' \| 'ghost' \| 'gradient' \| 'neutral'` | `'primary'` | Button style variant            |
| `size`      | `'sm' \| 'md' \| 'lg'`                                           | `'md'`      | Button size                     |
| `fullWidth` | `boolean`                                                        | `false`     | Whether button takes full width |
| `isLoading` | `boolean`                                                        | `false`     | Shows loading spinner           |
| `disabled`  | `boolean`                                                        | `false`     | Disables the button             |
| `icon`      | `ReactNode`                                                      | -           | Icon to display                 |
| `className` | `string`                                                         | -           | Additional CSS classes          |

### Toast Notification System

Context-based toast notifications for user feedback.

**Setup:**

```typescript
import { ToastProvider } from '@jari-demo/ui-components';

function App() {
  return (
    <ToastProvider>
      <YourApp />
    </ToastProvider>
  );
}
```

**Usage:**

```typescript
import { useToast } from '@jari-demo/ui-components';

function MyComponent() {
  const toast = useToast();

  const handleSuccess = () => {
    toast.success('Operation completed successfully!');
  };

  const handleError = () => {
    toast.error('Something went wrong');
  };

  const handleInfo = () => {
    toast.info('Here is some information');
  };

  const handleWarning = () => {
    toast.warning('Please be careful');
  };

  // Custom toast with options
  const handleCustom = () => {
    toast.showToast({
      type: 'success',
      message: 'Custom toast',
      duration: 5000
    });
  };

  return (
    <button onClick={handleSuccess}>Show Toast</button>
  );
}
```

**Toast Types:**

- `success` - Green, for successful operations
- `error` - Red, for errors and failures
- `info` - Blue, for informational messages
- `warning` - Yellow, for warnings

### Product Tour System

Interactive guided tours using react-joyride.

**Setup:**

```typescript
import { TourProvider } from '@jari-demo/ui-components';

function App() {
  return (
    <TourProvider>
      <YourApp />
    </TourProvider>
  );
}
```

**Usage:**

```typescript
import { useTour, getTourIdFromPath } from '@jari-demo/ui-components';
import { useLocation } from 'react-router-dom';

function Dashboard() {
  const { startTour, isTourActive } = useTour();
  const location = useLocation();

  // Start tour based on current route
  const handleStartTour = () => {
    const tourId = getTourIdFromPath(location.pathname);
    if (tourId) {
      startTour(tourId);
    }
  };

  return (
    <button onClick={handleStartTour}>
      Start Tour
    </button>
  );
}
```

**Available Tours:**

| Tour ID         | Path             | Description             |
| --------------- | ---------------- | ----------------------- |
| `dashboard`     | `/dashboard`     | Dashboard overview tour |
| `clientes`      | `/clientes`      | Clients management tour |
| `planes`        | `/planes`        | Plans management tour   |
| `pagos`         | `/pagos`         | Payments tour           |
| `productos`     | `/productos`     | Products tour           |
| `ventas`        | `/ventas`        | Sales tour              |
| `usuarios`      | `/usuarios`      | Users management tour   |
| `configuracion` | `/configuracion` | Settings tour           |

> **Note:** Tour content is currently in Spanish.

## Theme System

Multi-theme support with CSS custom properties and localStorage persistence.

### Available Themes

| Theme    | Description       |
| -------- | ----------------- |
| `zeus`   | Gold/Dark theme   |
| `apollo` | Blue/Purple theme |

### Usage

```typescript
import { useTheme, ThemeProvider } from '@jari-demo/ui-components';

// Wrap your app
function App() {
  return (
    <ThemeProvider>
      <YourApp />
    </ThemeProvider>
  );
}

// Use the hook
function ThemeSwitcher() {
  const { theme, setTheme, toggleTheme } = useTheme();

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={() => setTheme('zeus')}>Zeus</button>
      <button onClick={() => setTheme('apollo')}>Apollo</button>
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  );
}
```

### Theme Utilities

```typescript
import {
  getTheme,
  setTheme,
  initializeTheme,
  themes,
} from '@jari-demo/ui-components';

// Get current theme
const currentTheme = getTheme(); // 'zeus' | 'apollo'

// Set theme programmatically
setTheme('apollo');

// Initialize theme on app load (reads from localStorage)
initializeTheme();

// Access theme configurations
console.log(themes.zeus);
console.log(themes.apollo);
```

### CSS Variables

Themes set CSS custom properties on `:root`:

```css
:root {
  --primary: <value>;
  --secondary: <value>;
  --accent: <value>;
  --dark: <value>;
  --card: <value>;
}
```

Use in your CSS:

```css
.my-component {
  background: var(--primary);
  color: var(--secondary);
}
```

## Tailwind Preset

The package includes a Tailwind preset with design tokens.

### Usage in tailwind.config.ts

```typescript
import { tailwindPreset } from '@jari-demo/ui-components/tailwind.preset';

export default {
  presets: [tailwindPreset],
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
};
```

### Available Utilities

**Colors:**

- `primary`, `secondary`, `accent` - Brand colors (use CSS vars)
- `dark`, `card` - Surface colors

**Gradients:**

- `bg-gradient-radial` - Radial gradient from center
- `bg-gradient-conic` - Conic gradient

**Animations:**

- `animate-logo-glow` - Pulsing glow effect

**Text Shadows:**

- `text-shadow-sm` - Small text shadow
- `text-shadow` - Default text shadow
- `text-shadow-lg` - Large text shadow
- `text-shadow-none` - Remove text shadow

## Available Exports

```typescript
// Components
export { Button } from './button/button';
export type { ButtonProps } from './button/button';

// Tour System
export { TourProvider, useTour } from './tour';
export type { TourId } from './tour';
export { tours, getTourIdFromPath } from './tour';

// Toast System
export { ToastProvider, useToast } from './toast';

// Theme System
export {
  useTheme,
  getTheme,
  setTheme,
  initializeTheme,
  themes,
  ThemeProvider,
} from './themes';
```

## Directory Structure

```
src/
├── index.ts              # Main exports
├── assets.d.ts           # Asset type declarations
├── assets/               # SVGs, images
├── button/
│   └── button.tsx        # Button component
├── themes/
│   ├── index.ts
│   ├── theme-config.ts   # Theme definitions
│   ├── theme-utils.ts    # Theme utilities
│   └── useTheme.ts       # Theme hook
├── toast/
│   ├── index.ts
│   ├── ToastContext.tsx  # Toast provider and hook
│   └── ToastContainer.tsx # Toast UI
├── tour/
│   ├── index.ts
│   ├── TourContext.tsx   # Tour provider and hook
│   └── tours.tsx         # Tour step definitions
├── icons/                # Icon components (placeholder)
├── styles/               # CSS/Tailwind styles
└── utils/                # Utility functions (placeholder)
```

> **Note:** The `icons/` and `utils/` directories are currently placeholders for future components.

## Build Commands

```bash
# Build the package (Vite + TypeScript declarations)
npx nx build @jari-demo/ui-components

# Clean build artifacts
npx nx clean @jari-demo/ui-components
```

## Styling Customization

### Extending Components

```typescript
import { Button } from '@jari-demo/ui-components';

// Add custom styles via className
<Button className="my-custom-class">
  Custom Button
</Button>
```

### Overriding Theme Colors

```css
:root {
  --primary: #your-color;
  --secondary: #your-color;
}
```

### Creating Custom Themes

```typescript
import { themes } from '@jari-demo/ui-components';

const myTheme = {
  ...themes.zeus,
  primary: '#custom-color',
};
```
