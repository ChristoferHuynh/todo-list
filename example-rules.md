# AI Assistant Rules for Travel Companion Project

## Project Overview

Travel Companion is an AI-powered Next.js application that generates personalized travel itineraries for users. The core functionality revolves around:

**Primary Features:**

- **AI Itinerary Generation**: Users input dates and destination, and our AI creates optimized travel experiences
- **Visual Itinerary Display**: Rich UX with photos, maps, and detailed activity information
- **Real-time Travel Companion**: On-demand assistance for confirmations, recommendations, and discovery during travel

**User Journey:**

1. User selects travel dates and destination
2. AI generates a comprehensive, personalized itinerary
3. User views beautifully visualized itinerary with images and details
4. During travel, user can ask for real-time assistance, recommendations, or confirmations
5. AI companion provides instant support for any travel-related needs
6. If user has had recent trips, we can optimize their experience based on that for their next trips

**Core Value Proposition**: Be the user's intelligent travel companion from planning through the entire journey, ensuring they have the best possible travel experience.

This document defines the coding standards, architectural patterns, and development practices to follow for building this AI-powered travel platform.

## Technology Stack

- **Framework**: Next.js 15.4.6 with App Router
- **Language**: TypeScript (strict mode)
- **UI Library**: Material-UI (MUI) v6
- **Styling**: Tailwind CSS v4 (for custom spacing/layout only)
- **Runtime**: React 19.1.0
- **Build Tool**: Turbopack (for development)
- **Linting**: ESLint with Next.js config

## Code Style & Standards

### TypeScript

- Always use TypeScript with strict mode enabled
- Define explicit types for all function parameters and return values
- Use interfaces for object shapes, types for unions/primitives
- Prefer `const assertions` over type annotations where possible
- Use meaningful generic type names (not just `T`, `U`)

### React Components

- Use functional components with hooks exclusively
- Prefer arrow function components for consistency
- Keep components under 150 lines (extract smaller components if needed)
- Use descriptive component names in PascalCase
- Props interfaces should be named `ComponentNameProps`

### File Naming & Organization

- Use kebab-case for file and folder names
- Component files: `component-name.tsx`
- Utility files: `utility-name.ts`
- Test files: `component-name.test.tsx`
- Type definition files: `types.ts` or `component-name.types.ts`

### Directory Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/             # Reusable UI components
│   ├── ui/                # Basic MUI-based UI components (buttons, inputs, etc.)
│   ├── forms/             # Form-specific MUI components
│   ├── layout/            # Layout-related MUI components
│   └── travel/            # Travel-specific MUI components
├── lib/                   # Utility functions and configurations
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript type definitions
├── constants/             # Application constants
├── theme/                 # MUI theme configuration
└── utils/                 # Helper functions
```

## Styling Guidelines

### Material-UI (MUI)

- **Primary UI Library**: Use MUI components for all UI elements
- **Component Variants**: Leverage MUI's built-in variants (outlined, contained, text, etc.)
- **Theme System**: Use MUI's theme system for consistent design tokens
- **Customization**: Extend MUI components through theme customization, not CSS overrides
- **Icons**: Use MUI Icons (@mui/icons-material) exclusively
- **Typography**: Use MUI Typography component with theme variants
- **Spacing**: Use MUI's spacing system (theme.spacing) for consistent gaps
- **Breakpoints**: Use MUI's responsive breakpoints system

### MUI Component Guidelines

- **Buttons**: Use MUI Button, IconButton, or Fab components
- **Forms**: Use MUI TextField, Select, Checkbox, Radio, Switch components
- **Navigation**: Use MUI AppBar, Drawer, BottomNavigation, Tabs
- **Data Display**: Use MUI Card, List, Table, Chip, Avatar components
- **Feedback**: Use MUI Alert, Snackbar, Skeleton, LinearProgress
- **Layout**: Use MUI Container, Grid, Stack, Box for layout structure

### Tailwind CSS (Limited Use)

- **Scope**: Use only for custom spacing, positioning, and layout utilities not covered by MUI
- **Avoid**: Do not use Tailwind for colors, typography, shadows, or component styling
- **Integration**: Ensure Tailwind utilities don't conflict with MUI styles
- **Preference**: Always prefer MUI solutions over Tailwind when available

### Component Styling

- Use MUI's `sx` prop for component-specific styling
- Create custom MUI theme variants for repeated style patterns
- Use MUI's `styled` utility for complex custom components
- Maintain consistent theming through MUI's design tokens
- Follow Material Design principles for component behavior

## MUI Theme & Setup

### Theme Configuration

- Create a centralized theme configuration in `src/theme/`
- Define custom color palette for travel app branding
- Set up typography scale for headings, body text, and captions
- Configure breakpoints for responsive design
- Define custom component variants for travel-specific use cases

### MUI Provider Setup

- Wrap the entire app with MUIThemeProvider and CssBaseline
- Configure emotion cache for server-side rendering
- Set up custom theme with travel-appropriate colors and typography
- Implement dark/light mode support if needed

### Component Customization

- Create theme overrides for MUI components to match travel app aesthetics
- Define custom component variants (e.g., "travel-card", "destination-chip")
- Use theme slots to customize component structure when needed
- Maintain consistency with Material Design guidelines

### Installation Requirements

Required MUI packages:

- `@mui/material` - Core components
- `@mui/icons-material` - Icon library
- `@emotion/react` and `@emotion/styled` - Styling engine
- `@mui/system` - Advanced styling utilities
- `@mui/lab` - Experimental components (if needed)

## Architecture Patterns

### Components

- **Single Responsibility**: Each component should have one clear purpose
- **Composition over Inheritance**: Use composition patterns
- **Props Drilling**: Avoid deep props drilling, use context when needed
- **State Management**: Keep state as close to where it's used as possible

### Custom Hooks

- Extract complex state logic into custom hooks
- Name hooks with `use` prefix
- Return objects instead of arrays for multiple values
- Include error handling and loading states

### Data Fetching

- Use React Server Components for static data when possible
- Implement proper loading and error states
- Use Suspense boundaries for better UX
- Consider implementing React Query for complex client-side data needs

## Travel-Specific Guidelines

### Core Features to Implement

**AI Itinerary Generation:**

- Date and destination input interface
- AI-powered itinerary creation engine
- Customization options (budget, interests, travel style)
- Real-time itinerary optimization and suggestions

**Visual Itinerary Experience:**

- Rich media integration (photos, videos, virtual tours)
- Interactive maps with activity locations
- Timeline visualization of daily activities
- Activity details with photos, descriptions, and practical information
- Weather integration for each activity/day

**Real-time Travel Companion:**

- Chat interface for instant travel assistance
- Location-based recommendations and alerts
- Real-time activity confirmations and bookings
- Emergency assistance and local information
- Social sharing and memory capturing

**Supporting Features:**

- User preference learning and personalization
- Offline access to itineraries
- Travel document organization
- Expense tracking integration
- Review and rating system for activities

### Data Models

- Create clear TypeScript interfaces for:
  - **AIItinerary**: Generated travel plan with activities, timing, and metadata
  - **TravelPreferences**: User interests, budget, travel style, dietary restrictions
  - **Activity**: Individual itinerary items with location, timing, photos, descriptions
  - **Destination**: Location data with attractions, weather, local info
  - **TravelAssistantChat**: Conversation history and context
  - **UserJourney**: Travel progress, check-ins, and real-time status
  - **VisualContent**: Photos, videos, and media associated with activities

### AI Integration Guidelines

- **Itinerary Generation**: Use AI APIs for creating personalized travel plans
- **Content Enhancement**: AI-powered photo selection and activity descriptions
- **Real-time Assistance**: Conversational AI for travel support
- **Personalization**: Machine learning for improving recommendations
- **Natural Language Processing**: Understanding user preferences and requests

### User Experience

- **AI-First Interface**: Conversational and intuitive AI interaction patterns
- **Visual-Heavy Design**: Rich media display for itineraries and activities
- **Mobile-first responsive design**: Optimized for on-the-go travel use
- **Offline capability**: Essential itinerary information available without internet
- **Progressive Web App features**: Native app-like experience
- **Real-time responsiveness**: Instant AI assistance and live updates
- **Personalization**: Adaptive interface based on user preferences and travel style
- **Accessibility**: Voice interaction and screen reader support for travel scenarios

## Testing Strategy

### Unit Testing

- Write tests for all utility functions
- Test custom hooks thoroughly
- Use React Testing Library for component tests
- Aim for 80%+ test coverage on critical paths

### Integration Testing

- Test complete user flows
- Test API integrations
- Test responsive behavior

### Tools

- Jest for unit testing
- React Testing Library for component testing
- Playwright or Cypress for E2E testing (when needed)

## Performance Guidelines

### Next.js Optimization

- Use Next.js Image component for all images
- Implement proper SEO meta tags
- Use dynamic imports for code splitting
- Optimize bundle size with tree shaking

### React Optimization

- Use React.memo for expensive components
- Implement useMemo and useCallback judiciously
- Avoid unnecessary re-renders
- Optimize list rendering with proper keys

## Error Handling

### Client-Side

- Implement error boundaries for component trees
- Provide meaningful error messages to users
- Log errors appropriately for debugging
- Graceful degradation for network issues

### Validation

- Validate all user inputs
- Use TypeScript for compile-time validation
- Implement runtime validation with libraries like Zod
- Provide clear validation feedback

## Accessibility

### Requirements

- Maintain WCAG 2.1 AA compliance
- Implement proper ARIA labels
- Ensure keyboard navigation works throughout
- Test with screen readers
- Maintain sufficient color contrast ratios

## Security

### Best Practices

- Sanitize all user inputs
- Implement proper authentication if needed
- Use HTTPS in production
- Validate data on both client and server
- Follow Next.js security best practices

## API Integration

### AI Services

- **OpenAI/Claude APIs**: For itinerary generation and travel assistance
- **Image Generation APIs**: For visual content creation and enhancement
- **Natural Language Processing**: For understanding user preferences and chat
- **Machine Learning APIs**: For personalization and recommendation engines

### External Services

- **Weather APIs**: For destination weather integration and activity planning
- **Mapping services**: For location data, routing, and activity visualization
- **Travel content APIs**: For attraction data, photos, and descriptions
- **Booking integrations**: For flights, hotels, and activity reservations
- **Currency conversion APIs**: For expense tracking and budget management
- **Photo/Media APIs**: For rich visual content in itineraries

### Implementation

- Create typed API client functions
- Implement proper error handling and retries
- Use environment variables for API keys
- Cache responses appropriately

## Development Workflow

### Code Quality

- Run ESLint and fix all warnings before committing
- Use Prettier for consistent formatting
- Write meaningful commit messages
- Review TypeScript errors regularly

### Git Practices

- Use descriptive branch names
- Make atomic commits
- Write clear commit messages
- Keep the main branch deployable

## Deployment

### Production Readiness

- Optimize for Core Web Vitals
- Implement proper environment variable management
- Set up error monitoring
- Configure analytics if needed
- Ensure proper SEO optimization

---

**Note**: These rules should be followed consistently throughout the project. When in doubt, prioritize user experience, code maintainability, and performance.
