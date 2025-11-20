# Design Document: AI Issue Triager

## Context
This is the initial implementation of the AI Issue Triager system. The application needs to integrate with GitHub's API to fetch issues, use LLMs to analyze them, and provide a user-friendly interface for managing AI suggestions. The design must support both cloud-based LLM APIs and local Ollama instances to accommodate different user preferences for privacy and cost.

## Goals / Non-Goals

### Goals
- Provide seamless GitHub integration with proper authentication
- Support multiple LLM providers with a unified interface
- Enable both online (API) and offline (Ollama) AI processing
- Deliver a responsive, intuitive web interface
- Handle GitHub API rate limits gracefully
- Secure handling of credentials and API keys

### Non-Goals
- Real-time collaboration between multiple users
- Mobile native applications (web-only for now)
- Custom LLM training or fine-tuning
- Issue creation or complex GitHub workflows (focus on triaging existing issues)

## Decisions

### Architecture: Frontend/Backend Separation
**Decision**: Use Next.js for frontend and Python FastAPI for backend as separate services.

**Rationale**:
- Next.js provides excellent developer experience and modern React features
- Python FastAPI is ideal for AI/ML integrations with rich ecosystem
- Separation allows independent scaling and deployment
- Python has better LLM library support (OpenAI, Anthropic SDKs, Ollama client)

**Alternatives considered**:
- All-in-one Next.js with API routes: Would require Node.js LLM clients, less mature ecosystem
- Python-only with templates: Weaker frontend capabilities, harder to build modern UI

### LLM Abstraction Layer
**Decision**: Create a provider-agnostic interface with implementations for each LLM type.

**Rationale**:
- Users can switch providers without code changes
- Easier to add new providers in future
- Consistent error handling and retry logic
- Simplified testing with mock providers

**Implementation**:
```python
class LLMProvider(ABC):
    @abstractmethod
    async def analyze_issue(self, issue_content: str) -> IssueAnalysis:
        pass

class OpenAIProvider(LLMProvider): ...
class AnthropicProvider(LLMProvider): ...
class OllamaProvider(LLMProvider): ...
```

### Credential Storage
**Decision**: Use environment variables for development, with option for encrypted file storage.

**Rationale**:
- Environment variables are standard practice and work well for development
- Avoid storing tokens in database initially (simpler, fewer security concerns)
- Can add encrypted storage later if multi-user support needed

**Security measures**:
- Never log credentials
- Use HTTPS for all API communication
- GitHub tokens with minimal required scopes
- Clear documentation on token permissions

### Issue Analysis Strategy
**Decision**: Single-pass LLM analysis with structured output for categories, labels, and priority.

**Rationale**:
- Minimize API calls/costs
- Faster processing
- LLMs are capable of multi-faceted analysis in one request

**Prompt structure**:
```
Analyze this GitHub issue and provide:
1. Category (bug/feature/documentation/etc.)
2. Suggested labels (max 5)
3. Priority (low/medium/high/critical)
4. Brief justification

Issue: [content]
```

### Rate Limiting
**Decision**: Implement exponential backoff with jitter for GitHub API, queue-based processing.

**Rationale**:
- GitHub has rate limits (5000/hour authenticated)
- Graceful degradation better than hard failures
- Queue allows batching and progress tracking

## Risks / Trade-offs

### Risk: LLM API Costs
**Mitigation**:
- Add response caching for recently analyzed issues
- Use smaller models where appropriate (GPT-3.5 vs GPT-4)
- Offer Ollama for cost-free local processing
- Show estimated costs before batch operations

### Risk: GitHub Token Security
**Mitigation**:
- Request minimal required permissions (read issues, write labels)
- Never transmit tokens to frontend
- Store encrypted at rest
- Add token validation on startup

### Risk: LLM Accuracy
**Mitigation**:
- Show suggestions as recommendations, not automatic changes
- Require user approval before applying changes
- Allow editing suggestions before applying
- Track accuracy metrics to improve prompts

### Trade-off: Complexity vs Features
**Decision**: Start with core triaging features only, avoid premature abstraction.

**Rationale**:
- Faster time to working prototype
- Learn from user feedback before adding complexity
- Can always add features later

## Migration Plan

N/A - This is an initial implementation with no existing data to migrate.

## Open Questions

1. **Should we support organization-level deployments?**
   - Current design is single-user focused
   - May need database and auth system for multi-user
   - Decision: Defer until we validate single-user use case

2. **What's the right caching strategy for LLM responses?**
   - Cache by issue content hash?
   - How long to keep cache entries?
   - Decision: Start with simple in-memory cache, evaluate persistence later

3. **Should we support custom label taxonomies?**
   - Some repos have specific label conventions
   - Could allow users to define expected labels
   - Decision: Start with AI freeform suggestions, add constraints later

4. **How to handle issue updates after initial analysis?**
   - Re-analyze when issue is updated?
   - Only analyze on manual trigger?
   - Decision: Manual trigger only for MVP, add automation later
