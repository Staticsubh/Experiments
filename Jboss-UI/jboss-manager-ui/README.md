# JBoss Manager UI

A modern, responsive React frontend application for managing JBoss Application Server instances through an intuitive web interface. Built with Material-UI components and designed for seamless server administration.

## Overview

JBoss Manager UI provides a user-friendly web interface for managing JBoss Application Server instances. It connects to the JBoss Manager Backend API to offer comprehensive server management capabilities including configuration management, log monitoring, intelligent query processing, and proxy settings.

## Features

- Server Configuration: Interactive panels for JBoss server configuration management
- Intelligent Queries: AI-powered query interface using AthenaGPT integration
- Real-time Logs: Live log monitoring and analysis with search capabilities
- Proxy Management: Easy configuration of network proxy settings
- Modern UI: Material-UI components with responsive design
- Real-time Updates: Live data updates and status monitoring
- Mobile Responsive: Works seamlessly across desktop and mobile devices

## Technology Stack

- Framework: React 19.1.0
- UI Library: Material-UI (MUI) 7.1.0
- HTTP Client: Axios 1.9.0
- Styling: Emotion (CSS-in-JS)
- Build Tool: Create React App
- Testing: Jest, React Testing Library

## Prerequisites

- Node.js 16.x or higher
- npm 8.x or higher
- JBoss Manager Backend API running (see backend README)

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Jboss-UI/jboss-manager-ui
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Backend API
Ensure the JBoss Manager Backend API is running on `http://localhost:8080`

The frontend is configured to connect to:
- Backend API: `http://localhost:8080/api`
- CORS: Already configured in the backend for `http://localhost:3000`

### 4. Start Development Server
```bash
npm start
```

The application will open at `http://localhost:3000`

## Project Structure

```
jboss-manager-ui/
├── public/
│   ├── index.html              # Main HTML template
│   ├── manifest.json           # PWA manifest
│   └── favicon.ico             # Application icon
├── src/
│   ├── components/             # React components
│   │   ├── ConfigPanel.js      # Server configuration management
│   │   ├── LogPanel.js         # Log monitoring interface
│   │   ├── ProxySettings.js    # Proxy configuration
│   │   └── QueryPanel.js       # AI query interface
│   ├── services/               # API service layer
│   ├── App.js                  # Main application component
│   ├── App.css                 # Application styles
│   ├── index.js                # Application entry point
│   └── index.css               # Global styles
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## Components Overview

### 1. ConfigPanel Component
- Purpose: JBoss server configuration management
- Features: 
  - Server restart functionality
  - Debug logging configuration
  - Configuration file management
  - Status monitoring

### 2. QueryPanel Component
- Purpose: AI-powered query interface
- Features:
  - Natural language query input
  - AthenaGPT integration
  - Query history
  - Intelligent responses

### 3. LogPanel Component
- Purpose: Real-time log monitoring
- Features:
  - Live log streaming
  - Search and filter capabilities
  - Log level filtering
  - Export functionality

### 4. ProxySettings Component
- Purpose: Network proxy configuration
- Features:
  - Proxy server setup
  - Authentication settings
  - Connection testing
  - Settings persistence

## Usage Guide

### Starting the Application

1. Start Backend Services:
   ```bash
   # In JbossManager directory
   mvn spring-boot:run
   ```

2. Start Frontend Application:
   ```bash
   # In jboss-manager-ui directory
   npm start
   ```

3. Access the Application:
   - Open browser to `http://localhost:3000`
   - The UI will automatically connect to the backend API

### Key Features Usage

#### Server Management
- Use the Config Panel to restart JBoss servers
- Toggle debug logging for specific packages
- Monitor server status and health

#### Intelligent Queries
- Use the Query Panel to ask natural language questions
- Examples:
  - "Show me recent error logs"
  - "What's the current server status?"
  - "Find performance issues in the last hour"

#### Log Monitoring
- Log Panel displays real-time server logs
- Filter logs by level (ERROR, WARN, INFO, DEBUG)
- Search for specific patterns or keywords

#### Proxy Configuration
- Configure corporate proxy settings
- Test connection settings
- Apply changes to JBoss server configuration

## Testing

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm test -- --watch
```

### Run Tests with Coverage
```bash
npm test -- --coverage
```

### Component Testing
Each component includes comprehensive tests:
- Unit tests for component functionality
- Integration tests for API interactions
- UI interaction tests

## Building for Production

### Create Production Build
```bash
npm run build
```

This creates an optimized build in the `build/` directory.

### Preview Production Build
```bash
# Install serve globally
npm install -g serve

# Serve the build
serve -s build
```

### Deploy to Web Server
Copy the contents of the `build/` directory to your web server:

```bash
# Example: Deploy to Apache/Nginx
cp -r build/* /var/www/html/jboss-manager/
```

## Configuration

### Environment Variables
Create a `.env` file for custom configuration:

```env
# API Configuration
REACT_APP_API_BASE_URL=http://localhost:8080/api
REACT_APP_API_TIMEOUT=10000

# UI Configuration
REACT_APP_TITLE=JBoss Manager
REACT_APP_VERSION=1.0.0
```

### Theme Customization
Modify the Material-UI theme in `src/App.js`:

```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // Custom primary color
    },
    background: {
      default: '#f5f5f5', // Custom background
    },
  },
});
```

## Responsive Design

The application is fully responsive and optimized for:
- Desktop: Full feature access with optimal layout
- Tablet: Adapted layouts for touch interfaces
- Mobile: Essential features with mobile-optimized UI

### Supported Screen Sizes
- Large Desktop: 1920px+
- Desktop: 1024px - 1919px
- Tablet: 768px - 1023px
- Mobile: 320px - 767px

## Troubleshooting

### Common Issues

1. Cannot connect to backend
   ```bash
   # Check if backend is running
   curl http://localhost:8080/actuator/health
   
   # Verify CORS settings in backend CorsConfig.java
   ```

2. Build failures
   ```bash
   # Clear npm cache
   npm cache clean --force
   
   # Delete node_modules and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. Performance issues
   ```bash
   # Analyze bundle size
   npm run build
   npx webpack-bundle-analyzer build/static/js/*.js
   ```

### Browser Compatibility

- Recommended: Chrome 90+, Firefox 88+, Safari 14+
- Minimum: Chrome 80+, Firefox 75+, Safari 13+
- Not Supported: Internet Explorer

## API Integration

The frontend communicates with the backend through these endpoints:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/query` | POST | AI query processing |
| `/api/restart` | POST | Server restart |
| `/api/debug` | POST | Debug logging toggle |
| `/api/proxy` | POST | Proxy configuration |
| `/api/logs` | GET | Log retrieval |

### API Service Configuration
API calls are configured in the `services/` directory with:
- Automatic retry logic
- Error handling
- Request/response interceptors
- Loading state management

## Customization

### Adding New Components
1. Create component in `src/components/`
2. Add corresponding tests
3. Import and use in `App.js`
4. Update routing if needed

### Modifying Existing Components
1. Components are modular and self-contained
2. Use Material-UI design system
3. Follow existing patterns for API integration
4. Update tests when modifying functionality

## Available Scripts

- `npm start`: Runs development server
- `npm test`: Runs test suite
- `npm run build`: Creates production build
- `npm run eject`: Ejects from Create React App (irreversible)

## Integration with Backend

This frontend requires the **JBoss Manager Backend API** to function properly:

### Backend Requirements
- Backend API running on `http://localhost:8080`
- CORS configured for `http://localhost:3000`
- All API endpoints available and functional

### Full Stack Setup
1. Start backend: `cd JbossManager && mvn spring-boot:run`
2. Start frontend: `cd Jboss-UI/jboss-manager-ui && npm start`
3. Access application: `http://localhost:3000`

## License

[Add your license information here]

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes and add tests
4. Commit changes: `git commit -am 'Add new feature'`
5. Push to branch: `git push origin feature/new-feature`
6. Submit a pull request

## Support

For issues and questions:
- Create GitHub issues for bug reports
- Check browser console for error details
- Verify backend API connectivity
- Contact the development team for urgent matters

## Future Enhancements

- Real-time WebSocket updates
- Advanced log analytics dashboard
- Multi-server management
- Custom dashboard widgets
- Enhanced mobile experience
