# Overview

This is a full-stack data management system built with React, Express, and PostgreSQL. The application provides authenticated users with the ability to create, read, update, and delete data records. Each record contains a title, description, category, and status. The system features a modern, utility-focused UI inspired by Linear and Ant Design principles, with both light and dark theme support.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework**: React 18+ with TypeScript, built using Vite for fast development and optimized production builds.

**Routing**: Uses `wouter` as a lightweight alternative to React Router for client-side navigation.

**State Management**: 
- TanStack Query (React Query) for server state management, data fetching, and caching
- React Hook Form with Zod for form state and validation
- Local React state for UI-specific interactions

**UI Component System**: Shadcn UI components built on Radix UI primitives with Tailwind CSS for styling. The design system emphasizes:
- Utility-first approach with clear visual hierarchy
- Data-dense layouts optimized for scanning
- Consistent spacing using Tailwind's scale (1, 2, 4, 6, 8, 12, 16)
- Typography stack: Inter for UI elements, JetBrains Mono for technical data

**Theme Management**: Custom theme provider supporting light/dark modes with CSS custom properties for theme tokens.

## Backend Architecture

**Framework**: Express.js running on Node.js with TypeScript.

**API Design**: RESTful API endpoints for authentication and CRUD operations on records:
- `/api/auth/*` - Authentication endpoints (register, login, logout, session)
- `/api/records/*` - Record management endpoints

**Session Management**: Express-session with in-memory store (MemoryStore) for development. Sessions persist for 7 days with secure, httpOnly cookies.

**Authentication Flow**: 
- Password hashing using bcrypt (10 salt rounds)
- Session-based authentication (userId stored in session)
- Middleware (`requireAuth`) protects authenticated routes
- User credentials validated using Zod schemas

**Data Access Layer**: Storage abstraction (`IStorage` interface) implemented by `DbStorage` class, separating business logic from database operations.

## Data Storage

**Database**: PostgreSQL (via Neon serverless driver) with connection pooling.

**ORM**: Drizzle ORM for type-safe database queries and schema management.

**Schema Design**:
- `users` table: id (UUID), username (unique), password (hashed)
- `records` table: id (UUID), userId (foreign key with cascade delete), title, description, category, status (default: 'draft'), createdAt (timestamp)

**Migrations**: Drizzle Kit manages schema migrations, stored in `/migrations` directory.

**Type Safety**: Drizzle-Zod integration generates Zod schemas from database schema, ensuring runtime validation matches database structure.

## Design System

**Component Library**: Custom components built on Radix UI primitives (accordion, alert-dialog, avatar, badge, button, card, checkbox, dialog, dropdown-menu, form, input, select, sidebar, table, tabs, toast, etc.).

**Styling Approach**: 
- Tailwind CSS with custom configuration
- CSS custom properties for theming
- Class-variance-authority (CVA) for component variants
- Utility classes for elevation effects (hover-elevate, active-elevate-2)

**Responsive Design**: Mobile-first approach with breakpoint at 768px, using custom `useIsMobile` hook.

# External Dependencies

## Third-Party Services

**Database**: Neon serverless PostgreSQL (configured via `DATABASE_URL` environment variable).

## Key NPM Packages

**UI & Components**:
- `@radix-ui/*` - Accessible UI primitives
- `tailwindcss` - Utility-first CSS framework
- `class-variance-authority` - Component variant management
- `lucide-react` - Icon library
- `cmdk` - Command menu component

**Forms & Validation**:
- `react-hook-form` - Form state management
- `zod` - Schema validation
- `@hookform/resolvers` - Zod resolver for react-hook-form

**Data Fetching**:
- `@tanstack/react-query` - Server state management
- `drizzle-orm` - TypeScript ORM
- `@neondatabase/serverless` - Neon PostgreSQL driver

**Authentication**:
- `bcrypt` - Password hashing
- `express-session` - Session middleware
- `memorystore` - In-memory session store

**Development**:
- `vite` - Build tool and dev server
- `tsx` - TypeScript execution for Node.js
- `esbuild` - Fast JavaScript bundler
- `@replit/*` - Replit-specific development plugins

**Fonts**: Google Fonts (Inter, JetBrains Mono) loaded via CDN in `index.html`.