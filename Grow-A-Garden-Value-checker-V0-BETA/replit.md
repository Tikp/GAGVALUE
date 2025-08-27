# Fruit Value Calculator

## Overview

A React-based web application for calculating "Grow A Garden" item values with fruit presets, variant multipliers, and mutation systems. Users can select from predefined fruits, choose variant types (Normal, Gold, Rainbow), add mutations that sum together, and see real-time calculations using the formula: Base Value × (Variant × Sum of Mutations).

## Recent Changes (August 2025)

- Added variant system with Normal (1x), Gold (20x), and Rainbow (50x) multipliers
- Updated calculation formula to: Base Value × (Variant × Sum of Mutations)
- Added mutation presets: Disco (×125), Shocked (×100), Frozen (×10), Choc (×2)
- Added fruit preset: Mushroom (150,000 base value)
- Implemented quick-add mutation buttons for common mutations
- Added comprehensive database panels for fruits, variants, and mutations

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React hooks (useState, useEffect) for local component state
- **Data Fetching**: TanStack Query (React Query) for server state management and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming support
- **Form Handling**: React Hook Form with Zod resolvers for validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Data Storage**: In-memory storage implementation with interface for easy database migration
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Development**: Hot module replacement via Vite middleware in development mode

### Design Patterns
- **Monorepo Structure**: Shared schemas and types between client and server
- **Component Composition**: Reusable UI components with variant-based styling
- **Type Safety**: End-to-end TypeScript with shared Zod schemas for validation
- **Separation of Concerns**: Clear separation between presentation, business logic, and data layers
- **Interface-Based Storage**: Abstract storage interface allowing easy switching between memory and database implementations

### Data Flow
- **Real-time Calculations**: Immediate UI updates when users modify fruit selections or mutations
- **Optimistic Updates**: UI responds instantly to user interactions before server confirmation
- **Client-Side Validation**: Form validation using Zod schemas before submission
- **Shared Types**: Common data models defined in shared directory used by both client and server

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless driver for database connectivity
- **drizzle-orm**: Type-safe ORM for database operations with PostgreSQL dialect
- **drizzle-kit**: CLI tools for database migrations and schema management

### UI and Styling
- **@radix-ui/***: Accessible, unstyled UI primitives for complex components
- **tailwindcss**: Utility-first CSS framework for styling
- **class-variance-authority**: Type-safe variant API for component styling
- **lucide-react**: Feather-inspired icon library

### Development and Build Tools
- **vite**: Fast build tool and development server
- **@vitejs/plugin-react**: React plugin for Vite
- **esbuild**: Fast JavaScript bundler for production builds
- **tsx**: TypeScript execution environment for development

### Data Management
- **@tanstack/react-query**: Server state management and caching library
- **react-hook-form**: Performant forms library with minimal re-renders
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: TypeScript-first schema validation library

### Utilities
- **date-fns**: Modern JavaScript date utility library
- **clsx**: Utility for constructing className strings conditionally
- **nanoid**: Secure, URL-friendly unique string ID generator