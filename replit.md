# Persian Payroll Management System

## Overview

This is a comprehensive Persian (Farsi) payroll management system designed for enterprise use. The application provides complete payroll processing capabilities with full support for the Persian (Shamsi) calendar, RTL (Right-to-Left) interface design, and complex payroll calculations. The system includes modules for employee management, fiscal year management, payroll item configuration, employee orders, worktime calculation, and payroll processing.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development
- **UI Library**: Tailwind CSS with shadcn/ui components for consistent design
- **Internationalization**: Full RTL (Right-to-Left) support for Persian language
- **Typography**: Vazirmatn font for Persian text, Inter for English, JetBrains Mono for data/numbers
- **State Management**: React Query (TanStack Query) for server state and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for RESTful API development
- **Database ORM**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful endpoints with JSON responses
- **Error Handling**: Centralized error handling middleware
- **Development Tools**: Hot reload with Vite integration

### Database Design
- **Database**: PostgreSQL with connection pooling via Neon serverless
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Type Safety**: Full TypeScript integration with Drizzle schema definitions
- **Connection**: Serverless-optimized connection handling with WebSocket support

### Component Architecture
- **Design System**: Fluent Design principles adapted for Persian RTL interface
- **Component Library**: Radix UI primitives with custom Persian styling
- **Layout System**: Sidebar-based navigation with responsive design
- **Theme Support**: Light/dark mode with CSS custom properties
- **Cards & Modals**: Reusable card components for different data types (employees, fiscal years, payroll items, worktimes)

### Authentication & Authorization
- **Session Management**: Placeholder authentication system ready for implementation
- **Role-Based Access**: Prepared for admin, HR, and viewer roles
- **Security**: Environment-based configuration with secure credential handling

### Development Infrastructure
- **Build System**: Vite with TypeScript compilation and hot reload
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Deployment**: Replit-optimized with proper build and start scripts
- **Environment Management**: Environment variables for database and configuration

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless connection with WebSocket support
- **drizzle-orm**: Type-safe database ORM with PostgreSQL dialect
- **@tanstack/react-query**: Server state management and caching
- **@radix-ui/***: Headless UI primitives for accessible components
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Form validation resolvers
- **drizzle-zod**: Zod integration for database schema validation

### UI & Styling
- **tailwindcss**: Utility-first CSS framework with RTL support
- **class-variance-authority**: Type-safe component variants
- **clsx & tailwind-merge**: Conditional CSS class utilities
- **lucide-react**: Icon library for consistent iconography

### Development Tools
- **vite**: Fast build tool and development server
- **@vitejs/plugin-react**: React support for Vite
- **typescript**: Static type checking
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Replit integration

### Database & Validation
- **zod**: Schema validation library
- **date-fns**: Date manipulation utilities for Persian calendar support
- **ws**: WebSocket support for database connections

### Additional Utilities
- **wouter**: Lightweight React router
- **cmdk**: Command palette component
- **connect-pg-simple**: PostgreSQL session store
- **memoizee**: Memoization utilities for performance optimization