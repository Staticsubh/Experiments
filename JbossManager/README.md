# JBoss Manager Backend API

A Spring Boot REST API service for managing JBoss Application Server instances, providing automated server management, log analysis, and intelligent query processing capabilities.

## 🚀 Overview

JBoss Manager is a comprehensive backend service that enables remote management and monitoring of JBoss Application Server instances. It provides RESTful APIs for server operations, configuration management, log analysis, and integrates with AI services for intelligent query processing.

## ✨ Features

- **🔄 Server Management**: Start, stop, and restart JBoss server instances
- **🐛 Debug Configuration**: Toggle debug logging for specific packages
- **📊 Log Analysis**: Real-time log monitoring and analysis
- **🤖 AI Integration**: AthenaGPT integration for intelligent query processing
- **🌐 Proxy Settings**: Configure network proxy settings
- **⚡ Health Monitoring**: Spring Boot Actuator for health checks
- **🔗 CORS Support**: Cross-origin resource sharing for frontend integration

## 🛠 Technology Stack

- **Framework**: Spring Boot 3.1.0
- **Language**: Java 17+
- **Build Tool**: Maven
- **Logging**: SLF4J with Logback
- **JSON Processing**: Gson 2.10.1
- **Monitoring**: Spring Boot Actuator

## 📋 Prerequisites

- Java 17 or higher
- Maven 3.6+
- JBoss Application Server (WildFly/EAP)
- Access to JBoss installation directory

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd JbossManager
```

### 2. Configure Environment
Set the `JBOSS_HOME` environment variable to point to your JBoss installation:

```bash
export JBOSS_HOME=/path/to/your/jboss/installation
```

Or update the `application.properties` file:
```properties
jboss.home=/path/to/your/jboss/installation
```

### 3. Build the Project
```bash
mvn clean compile
```

### 4. Run the Application
```bash
mvn spring-boot:run
```

The API server will start on `http://localhost:8080`

## 📚 API Documentation

### Base URL
```
http://localhost:8080/api
```

### Available Endpoints

#### 1. Query Processing
**POST** `/api/query`
- **Description**: Process intelligent queries using AthenaGPT
- **Request Body**: Plain text query
- **Response**: AI-processed query results
- **Example**:
  ```bash
  curl -X POST http://localhost:8080/api/query \
    -H "Content-Type: text/plain" \
    -d "Show me recent error logs"
  ```

#### 2. Server Restart
**POST** `/api/restart`
- **Description**: Restart the JBoss server instance
- **Response**: 200 OK on success, 400 on error
- **Example**:
  ```bash
  curl -X POST http://localhost:8080/api/restart
  ```

#### 3. Debug Logging
**POST** `/api/debug`
- **Description**: Toggle debug logging for a specific package
- **Request Body**: Package name (e.g., "com.example.myapp")
- **Response**: 200 OK on success, 400 on error
- **Example**:
  ```bash
  curl -X POST http://localhost:8080/api/debug \
    -H "Content-Type: text/plain" \
    -d "com.example.myapp"
  ```

#### 4. Proxy Configuration
**POST** `/api/proxy`
- **Description**: Configure network proxy settings
- **Request Body**: JSON object with proxy settings
- **Response**: 200 OK on success, 400 on error
- **Example**:
  ```bash
  curl -X POST http://localhost:8080/api/proxy \
    -H "Content-Type: application/json" \
    -d '{"host": "proxy.company.com", "port": "8080"}'
  ```

#### 5. Log Retrieval
**GET** `/api/logs`
- **Description**: Retrieve latest server logs
- **Response**: Log content as text
- **Example**:
  ```bash
  curl -X GET http://localhost:8080/api/logs
  ```

### Health Check Endpoint
**GET** `/actuator/health`
- **Description**: Application health status
- **Example**:
  ```bash
  curl -X GET http://localhost:8080/actuator/health
  ```

## 🏗 Project Structure

```
JbossManager/
├── src/main/java/com/jboss/manager/
│   ├── ApiApplication.java           # Main Spring Boot application
│   ├── config/
│   │   └── CorsConfig.java          # CORS configuration
│   ├── controller/
│   │   └── ApiRestController.java   # REST API endpoints
│   └── service/
│       ├── AthenaGPTService.java    # AI query processing
│       ├── JBossManagerService.java # JBoss server management
│       └── LogAnalyzerService.java  # Log analysis service
├── src/main/resources/
│   └── application.properties       # Application configuration
└── pom.xml                         # Maven dependencies
```

## 🔧 Configuration

### Application Properties
```properties
# JBoss installation path
jboss.home=${JBOSS_HOME:/default/path/to/jboss}

# Server port (default: 8080)
server.port=8080

# CORS settings are configured in CorsConfig.java
```

### CORS Configuration
The application is configured to allow cross-origin requests from `http://localhost:3000` (React frontend).

## 🧪 Testing

Run unit tests:
```bash
mvn test
```

Test API endpoints using curl or Postman with the examples provided above.

## 🚀 Deployment

### Development
```bash
mvn spring-boot:run
```

### Production
```bash
# Build JAR
mvn clean package

# Run JAR
java -jar target/jboss-manager-1.0-SNAPSHOT.jar
```

### Docker Deployment
```dockerfile
FROM openjdk:17-jre-slim
COPY target/jboss-manager-1.0-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app.jar"]
```

## 🔍 Troubleshooting

### Common Issues

1. **JBOSS_HOME not set**
   - Ensure `JBOSS_HOME` environment variable points to valid JBoss installation
   - Verify application.properties has correct path

2. **Permission denied on JBoss operations**
   - Ensure the application has proper file system permissions
   - Check JBoss CLI access permissions

3. **Port conflicts**
   - Default port 8080 might be in use
   - Change port in application.properties: `server.port=8081`

### Logs
Application logs are available in the console output. For production, configure logging levels in `application.properties`:

```properties
logging.level.com.jboss.manager=DEBUG
logging.level.org.springframework=INFO
```

## 🤝 Integration

This backend is designed to work with the **Jboss-UI** React frontend application. Ensure both applications are running for full functionality:

- Backend: `http://localhost:8080`
- Frontend: `http://localhost:3000`

## 📄 License

[Add your license information here]

## 👥 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📞 Support

For issues and questions:
- Create GitHub issues for bug reports
- Contact the development team for urgent matters
