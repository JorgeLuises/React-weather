# React Weather App

## Project Description

React Weather App is a modern weather application built with React and TypeScript that allows users to search for current weather conditions by city and country. The application integrates with the OpenWeatherMap API to fetch real-time weather data including temperature, maximum and minimum temperatures.

### Features

- **City and Country Search**: Search weather information by specifying a city and country combination
- **Real-time Weather Data**: Fetch current temperature, maximum and minimum temperatures for any location
- **Modern UI**: Clean and intuitive user interface with loading states and error handling
- **Responsive Design**: Optimized layout that adapts to different screen sizes
- **Type-Safe**: Built with TypeScript for enhanced code reliability and developer experience
- **Performance Optimized**: Utilizes Vite for fast development and optimized production builds

## Technologies Used

### Core Framework & Build Tools
- **React 19.2.0**: JavaScript library for building user interfaces with component-based architecture
- **TypeScript 5.9.3**: Typed superset of JavaScript for enhanced code quality and maintainability
- **Vite 7.2.4**: Next-generation frontend build tool providing fast HMR and optimized builds
- **React DOM 19.2.0**: React package for rendering components to the DOM

### HTTP & Data Handling
- **Axios 1.13.2**: Promise-based HTTP client for API requests
- **Valibot 1.2.0**: Lightweight schema validation library for type-safe data parsing

### UI & Styling
- **React Icons 5.5.0**: Comprehensive icon library for React components
- **CSS Modules**: Scoped styling solution for component-specific CSS

### Development Tools
- **ESLint 9.39.1**: JavaScript linting utility for code quality
- **TypeScript ESLint 8.46.4**: ESLint rules for TypeScript
- **ESLint Plugin React Hooks 7.0.1**: Best practices for React Hooks
- **ESLint Plugin React Refresh 0.4.24**: Validation for React Fast Refresh

### Architecture & Patterns
- **Custom React Hooks**: `useWeather` hook for encapsulating weather-fetching logic
- **Component-Based Structure**: Modular component architecture with dedicated components for forms, alerts, loading states, and weather details
- **Environment Variables**: Secure API key management through environment configuration
