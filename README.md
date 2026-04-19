# Load Balancer Project

## Overview

This project demonstrates the use of Nginx as a load balancer for a Node.js Express application. The main goal is to distribute incoming requests across multiple instances of the application to improve performance, reliability, and scalability.

## Project Structure

- `app.js`: Main Express application file.
- `bin/www`: Entry point for the application.
- `routes/`: Contains route handlers.
- `views/`: Jade templates for rendering views.
- `public/`: Static assets.
- `Dockerfile`: Defines the Docker image for the Express app.
- `compose.yml`: Docker Compose file to orchestrate services.
- `nginx.conf`: Nginx configuration for load balancing.
- `package.json`: Node.js dependencies and scripts.

## Workflow

1. **Build the Docker Image**: Use the `Dockerfile` to build the Docker image for the Express application.
   ```
   docker build -t express-lb .
   ```

2. **Run the Services**: Use `compose.yml` to start the services, including three instances of the app and the Nginx load balancer.
   ```
   docker-compose up
   ```

The Nginx load balancer listens on port 8000 and distributes requests to the three app instances running on ports 4500, 4501, and 4502. App instances 1 and 2 are primary servers, while Instance 3 is configured as a backup server and only receives traffic if the primary instances are unavailable.

## File Usage

- **Dockerfile**: Builds a Docker image based on Node.js 22 Alpine. It installs dependencies, copies the application code, exposes port 4500, and runs the app.
- **compose.yml**: Defines four services: three app instances (`app1`, `app2`, `app3`) using the `express-lb` image, and an `nginx` service using the official Nginx image. The Nginx service mounts the `nginx.conf` file and exposes port 8000.
- **nginx.conf**: Configures Nginx to act as a load balancer. It defines an upstream group with three app servers (app1 and app2 as primary, app3 as backup) and proxies requests to them using round-robin by default. The backup server only receives traffic if the primary servers are down.

## Request Workflow Diagram

```mermaid
graph TD;
    A[Client] -->|HTTP Request| B[Nginx Load Balancer :8000];
    B -->|Round Robin<br/>Primary| C[App Instance 1 :4500];
    B -->|Round Robin<br/>Primary| D[App Instance 2 :4501];
    B -->|Backup<br/>if 1 & 2 down| E[App Instance 3 :4502<br/>Backup];
    C --> F[Response];
    D --> F;
    E -->|Only if needed| F;
    F --> A;
```

## Running the Project

1. Ensure Docker and Docker Compose are installed.
2. Build the image: `docker build -t express-lb .`
3. Start the services: `docker-compose up`
4. Access the application at `http://localhost:8000`
5. Each request will be load balanced across the app instances, which return their instance ID in JSON format.