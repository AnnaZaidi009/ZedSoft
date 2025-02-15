# ZedSoft

A modern Vue.js application built with TypeScript and Tailwind CSS.

## Features

- ⚡ **Vue 3** with Composition API
- 🔷 **TypeScript** for type safety
- 🎨 **Tailwind CSS** for styling
- 🚀 **Vite** for fast development
- 📱 **Responsive Design**
- 🔄 **Vue Router** for navigation
- 🧩 **Component-based Architecture**

## Project Structure

```
ZedSoft/
├── src/
│   ├── assets/             # Static assets and global styles
│   │   └── main.css        # Global CSS and Tailwind imports
│   ├── components/         # Reusable Vue components
│   │   ├── addRecord/      # Add Record feature components
│   │   │   ├── Step1Basic.vue
│   │   │   ├── Step2Judicial.vue
│   │   │   └── Step3Seals.vue
│   │   ├── DashboardContent.vue
│   │   ├── DashboardLayout.vue
│   │   ├── FeatureCard.vue
│   │   └── Sidebar.vue
│   ├── composables/        # Vue composables for shared logic
│   │   └── useSidebar.ts   # Global sidebar state management
│   ├── views/              # Page components
│   │   ├── AddRecord.vue   # Add Record page
│   │   └── Dashboard.vue   # Dashboard page
│   ├── App.vue             # Root component
│   └── main.ts             # Application entry point & router config
├── public/                 # Public static files
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── vite.config.ts          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ZedSoft
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier
- `npm run lint` - Lint code with ESLint
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run test` - Run tests in watch mode
- `npm run test:run` - Run tests once
- `npm run test:coverage` - Run tests with coverage report

## Development

### Adding New Components

Create new components in the `src/components/` directory:

```vue
<template>
  <div class="bg-white shadow-lg rounded-lg p-6">
    <h2 class="text-xl font-semibold">{{ title }}</h2>
    <p class="text-gray-600">{{ content }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string
  content: string
}

defineProps<Props>()
</script>
```

### Adding New Pages

1. Create a new view in `src/views/`
2. Add the route in `src/main.ts`

### Styling

This project uses Tailwind CSS for styling. You can:

- Use utility classes directly in templates
- Add custom styles in `src/assets/main.css`
- Extend Tailwind configuration in `tailwind.config.js`

### Code Quality

This project includes Prettier for code formatting and ESLint for linting:

#### Prettier Configuration
- Automatic code formatting with consistent style
- Configuration in `.prettierrc`
- Run `npm run format` to format all files

#### ESLint Configuration
- Code linting with Vue 3 and TypeScript support
- Configuration in `eslint.config.js` (ESLint v9+ format)
- Run `npm run lint` to check for issues
- Run `npm run lint:fix` to automatically fix issues

#### Testing Setup
This project uses Vitest for unit testing with Vue Test Utils:

- **Vitest**: Fast unit test framework built for Vite
- **Vue Test Utils**: Official testing utilities for Vue components
- **jsdom**: DOM simulation for testing browser APIs
- **Configuration**: `vitest.config.ts` for test setup

#### Test Structure
```
src/
├── components/
│   └── __tests__/        # Component tests (essential components only)
│       ├── FeatureCard.test.ts
│       └── Sidebar.test.ts
├── composables/
│   └── __tests__/        # Composable tests (core logic)
│       └── useSidebar.test.ts
└── test/
    └── setup.ts          # Global test setup
```

#### Test Coverage Focus
We focus on testing the most critical parts:
- **Core Logic**: Composables like `useSidebar` (100% coverage)
- **Reusable Components**: `FeatureCard`, `Sidebar` (99%+ coverage)
- **Essential Functionality**: Toggle states, event emissions, prop rendering

#### Writing Tests
```typescript
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MyComponent from '../MyComponent.vue'

describe('MyComponent', () => {
  it('should test essential functionality', () => {
    const wrapper = mount(MyComponent, {
      props: { title: 'Test' }
    })
    expect(wrapper.text()).toContain('Test')
  })
})
```

#### Pre-commit Setup (Recommended)
Consider setting up pre-commit hooks to automatically format, lint, and test code:

```bash
npm install --save-dev husky lint-staged

"lint-staged": {
  "*.{js,ts,vue}": ["eslint --fix", "prettier --write", "vitest related --run"],
  "*.{json,css,md}": ["prettier --write"]
}
```

## Technologies Used

- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Typed JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Next-generation frontend tooling
- **Vue Router** - Official router for Vue.js
- **Vitest** - Fast unit testing framework
- **Vue Test Utils** - Vue component testing utilities
- **ESLint** - Code linting and quality
- **Prettier** - Code formatting

## License

ISC