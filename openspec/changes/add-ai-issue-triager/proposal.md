# Change: Add AI-Powered Issue Triager

## Why
GitHub repositories often accumulate large numbers of issues that need manual categorization, labeling, and prioritization. This is time-consuming and inconsistent. An AI-powered solution can automatically analyze issue content and suggest appropriate categories, labels, and priorities, saving developer time and improving issue management consistency.

## What Changes
- Add GitHub API integration to fetch and update repository issues
- Add LLM integration supporting both external APIs (OpenAI, Anthropic, etc.) and local Ollama instances
- Add AI-powered issue analysis for automatic categorization, labeling, and prioritization
- Add user authentication and configuration for GitHub tokens and LLM settings
- Add Next.js frontend for issue management interface
- Add Python FastAPI backend for processing and AI operations
- Add secure credential storage for GitHub tokens and API keys

## Impact
- Affected specs: `issue-triager` (new capability)
- Affected code: Initial implementation - no existing code to modify
- External dependencies: GitHub API, LLM APIs (optional), Ollama (optional)
