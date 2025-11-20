# Project Context

## Purpose
Reddi Issue Triager is a web application that helps developers manage GitHub repository issues by automatically categorizing, labeling, and prioritizing them using AI. Users provide their GitHub access token and either an LLM API key or use a local Ollama instance for AI processing.

## Tech Stack
- **Frontend**: Next.js (TypeScript/React)
- **Backend**: Python FastAPI
- **AI/LLM**: Support for external LLM APIs or local Ollama instance
- **Version Control**: Git/GitHub
- **Package Management**: npm/pip

## Project Conventions

### Code Style
- **JavaScript/TypeScript**: ESLint + Prettier for consistent formatting
- **Python**: Follow PEP 8 guidelines
- **Naming**: camelCase for JS/TS, snake_case for Python
- **File Organization**: Component-based structure for frontend, modular API routes for backend

### Architecture Patterns
- **Frontend**: Next.js App Router for routing and server components
- **Backend**: FastAPI with async/await patterns for performance
- **API Communication**: RESTful API design between frontend and backend
- **Separation of Concerns**: UI logic in Next.js, business logic in FastAPI

### Testing Strategy
- **Frontend**: Jest for unit tests, React Testing Library for component tests
- **Backend**: pytest for Python tests
- **Coverage**: Aim for meaningful test coverage on critical paths
- **Integration**: Test API endpoints and GitHub integration flows

### Git Workflow
- **Commits**: Conventional Commits format (feat:, fix:, docs:, etc.)
- **Branching**: Feature branches from main, PR-based workflow
- **Main Branch**: `main` is the primary branch

## Domain Context
- **GitHub Integration**: Work with GitHub's REST API for issue management
- **AI Categorization**: Use LLMs to analyze issue content and suggest categories/labels/priorities
- **Authentication**: Handle GitHub personal access tokens securely
- **LLM Flexibility**: Support both cloud-based LLM APIs and local Ollama deployments

## Important Constraints
- Must handle GitHub API rate limits gracefully
- Secure storage of GitHub tokens and LLM API keys
- Support offline/local LLM option (Ollama) for privacy-conscious users
- Performance: AI processing should not block UI responsiveness

## External Dependencies
- **GitHub API**: For fetching and updating repository issues
- **LLM APIs**: OpenAI, Anthropic, or other providers (user-configurable)
- **Ollama**: Optional local LLM runtime
- **Authentication**: OAuth or personal access tokens for GitHub
