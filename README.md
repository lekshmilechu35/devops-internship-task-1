#ELevate Labs DevOps Internship – Task 1
## CI/CD Pipeline Using GitHub Actions and Docker

### Project Overview

This project demonstrates the implementation of a basic CI/CD pipeline for a Node.js application using GitHub Actions and Docker.

The pipeline automates application testing, Docker image building, and publishing the image to Docker Hub whenever code is pushed to the `main` branch.

### Technologies Used

- Node.js
- JavaScript
- Git and GitHub
- GitHub Actions
- Docker
- Docker Hub

### Project Structure

```text
devops-internship-task-1/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── test/
│
├── app.js
├── package.json
├── Dockerfile
├── .dockerignore
└── README.md
```

### Application Details

Created a simple HTTP server using Node.js.

The application displays a welcome message in the browser:

**Welcome to My DevOps CI/CD Project!**

To run the application locally:

```bash
node app.js
```

Open: http://localhost:3000

### GitHub Actions – CI/CD Pipeline

Configured GitHub Actions to automate the following steps:

1. Checkout source code from GitHub.
2. Set up Node.js 22.
3. Install project dependencies.
4. Run automated tests using `npm test`.
5. Authenticate with Docker Hub.
6. Build the Docker image.
7. Push the Docker image to Docker Hub.

The workflow is triggered automatically when code is pushed to the `main` branch. Pull requests also trigger the testing job.

### Docker Implementation

Created a Dockerfile to containerize the Node.js application.

**Build Docker image:**

```bash
docker build -t devops-node-app .
```

**Run Docker container:**

```bash
docker run -d -p 3000:3000 --name devops-container devops-node-app
```

### Docker Hub Integration

The Docker image is published to Docker Hub.

**Docker Hub Repository:**

https://hub.docker.com/r/lechu35/devops-node-app

**Image Name:**

`lechu35/devops-node-app:latest`

**Pull Docker image:**

```bash
docker pull lechu35/devops-node-app:latest
```

**Run the published image:**

```bash
docker run -d -p 3001:3000 --name devops-final-test lechu35/devops-node-app:latest
```

Application URL: http://localhost:3001

### Security Configuration

Configured GitHub repository secrets for secure Docker Hub authentication:

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`

Docker Hub authentication uses a Personal Access Token with Read & Write permissions. Credentials are not stored in the source code.

### Testing and Verification

The following activities were successfully completed:

- Node.js application tested locally.
- Automated tests executed through GitHub Actions.
- Docker image built successfully.
- Docker image pushed to Docker Hub.
- Published image pulled successfully.
- Docker container started successfully.
- Application verified in a web browser using localhost:3001.
- GitHub Actions workflow completed successfully.

### Project Outcome

Successfully implemented a basic automated CI/CD pipeline using GitHub Actions and Docker.

This project provided practical experience in version control, automated testing, containerization, Docker image management, and CI/CD automation.

---

**Name:** Lekshmi A  
**Project:** Elevate Labs DevOps Internship – Task 1
