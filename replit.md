# Q2 2025 Competitive Market Intelligence: Digital Pharma Landscape

## Overview

This is a comprehensive digital pharmaceutical market intelligence dashboard that provides competitive analysis of the pharmaceutical industry's digital transformation. The application presents data on pharmaceutical companies' AI adoption, tech giant innovations, strategic partnerships, acquisitions, and future outlook predictions. It's designed as an interactive reporting platform styled after Microsoft Sway, featuring smooth navigation, rich visualizations, and detailed competitive intelligence for Sanofi's Digital Strategy & Operations team.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom pharma-purple color palette and CSS variables for theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and data fetching
- **Data Visualization**: Recharts library for charts and data visualization components

### Backend Architecture
- **Server Framework**: Express.js with TypeScript
- **API Design**: RESTful API pattern with endpoints for companies, tech giants, partnerships, recommendations, outlook predictions, and emerging trends
- **Development Server**: Vite dev server integration in development mode for HMR (Hot Module Replacement)
- **File Upload**: Multer middleware for handling file uploads (CSV data import functionality)

### Database & ORM
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL via Neon serverless driver (@neondatabase/serverless)
- **Schema Location**: `shared/schema.ts` - centralized schema definitions shared between client and server
- **Migration Strategy**: Drizzle Kit for schema migrations with push-based deployment
- **Tables**: 
  - `companies` - pharmaceutical company data with digital maturity scores
  - `tech_giants` - technology company information and innovations
  - `partnerships` - strategic partnerships and acquisitions
  - `recommendations` - strategic recommendations
  - `outlook_predictions` - future outlook predictions
  - `emerging_trends` - emerging technology trends

### Project Structure
- **Monorepo Pattern**: Shared code between client and server via `shared/` directory
- **Path Aliases**: TypeScript path mapping for clean imports (@/, @shared/, @assets/)
- **Client Root**: `client/` directory contains all frontend code
- **Server Root**: `server/` directory contains all backend code
- **Build Output**: Separate builds for client (dist/public) and server (dist/)

## External Dependencies

### Third-Party UI Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives (dialogs, dropdowns, tooltips, etc.)
- **Tailwind CSS**: Utility-first CSS framework with custom pharma color scheme
- **Lucide React**: Icon library for consistent iconography
- **Recharts**: Chart library for data visualization
- **React Hook Form**: Form state management with Zod schema validation
- **Embla Carousel**: Carousel/slider component

### Database & Backend Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe ORM with Zod integration for validation
- **Express.js**: Web server framework

### Development Tools
- **Vite**: Frontend build tool and dev server
- **TypeScript**: Type safety across the entire stack
- **ESBuild**: Server-side bundling for production
- **Replit Integration**: Development environment integration with runtime error overlay and cartographer plugins

### Data Processing
- **Multer**: File upload handling for CSV import functionality
- **Zod**: Schema validation for API requests and database operations
- **date-fns**: Date manipulation and formatting

### Key Design Patterns
1. **Type Sharing**: Database schemas generate TypeScript types shared across client and server
2. **API Layer**: Query client abstraction for consistent API calls with error handling
3. **Component Organization**: Feature-based component structure with reusable UI components
4. **Responsive Design**: Mobile-first approach with Tailwind breakpoints
5. **Theme System**: CSS variable-based theming for consistent branding