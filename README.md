# Dialog Engineering UI - Boilerplate Template

A modern, opinionated boilerplate for building AI-powered dialog interfaces that replaces "vibe coding" with deliberate, small-step development guided by deep understanding.

## 🚀 Use This Template

This is a **GitHub Template Repository**. To create a new project from this template:

### Option 1: Using GitHub (Recommended)
1. Click the **"Use this template"** button at the top of this repository
2. Choose **"Create a new repository"**
3. Name your new project and click **"Create repository"**
4. Clone your new repository and start building!

### Option 2: Using GitHub CLI
```bash
gh repo create my-dialog-app --template nissan/dialog-engineering-ui --public --clone
cd my-dialog-app
```

### Option 3: Manual Clone
```bash
git clone https://github.com/nissan/dialog-engineering-ui.git my-dialog-app
cd my-dialog-app
rm -rf .git
git init
git add .
git commit -m "Initial commit from Dialog Engineering UI template"
```

## 🎯 Philosophy

### From Vibe Coding to Dialog Engineering

This template embodies a shift from intuition-driven "vibe coding" to **Dialog Engineering** - a methodical approach inspired by Jeremy Howard's "solve-it" methodology and the principles of iterative, user-centered development.

**Dialog Engineering** is about:
- **Small Steps, Deep Understanding**: Building incrementally with full comprehension at each stage
- **User-First Iteration**: Starting with conversations, moving through ideation, building, reviewing, and launching
- **Emotional UX Mapping**: Designing based on real user feedback and emotional responses
- **Deliberate Architecture**: Making conscious decisions about tools and patterns

### Why Open Source?

This boilerplate is open source because:

1. **Collective Intelligence**: The best practices for AI dialog interfaces are still emerging. By sharing this foundation, we accelerate learning across the community.

2. **Reducing Friction**: Setting up a full-stack AI application with proper theming, component libraries, and API architecture takes time. This template eliminates that friction, letting you focus on your unique dialog logic.

3. **Democratic Access**: AI-powered interfaces shouldn't require recreating the wheel. Everyone should have access to a solid starting point.

4. **Iterative Improvement**: Open source allows this template to evolve with community feedback, embodying the very Dialog Engineering principles it promotes.

## 🏗️ Technical Architecture

### Why This Stack?

#### Backend: FastAPI + Python

**Python's Rich AI Ecosystem**
- Seamless integration with LLMs (OpenAI, Anthropic, Hugging Face)
- Robust ML/AI libraries (LangChain, LlamaIndex, scikit-learn, PyTorch)
- Data processing powerhouses (pandas, numpy)
- Easy environment management and deployment

**FastAPI Benefits**
- Modern, fast, and type-safe
- Automatic API documentation (Swagger/OpenAPI)
- Async support for handling concurrent requests
- Easy integration with Python's AI libraries
- RESTful API design that cleanly separates concerns

#### Frontend: Next.js + React + shadcn/ui

**Next.js & React Power**
- Server-side rendering (SSR) for better SEO and initial load
- File-based routing for intuitive navigation
- API routes for flexible data handling
- Rich ecosystem of React components and hooks
- Excellent developer experience with hot reload

**shadcn/ui Component Library**
- Accessible, customizable components
- Built-in dark/light mode theming
- Tailwind CSS for rapid styling
- Copy-paste philosophy - you own the code
- Professional design system out of the box

**Package Management: pnpm**
- Faster than npm/yarn
- Efficient disk space usage
- Strict dependency management

### Architecture Benefits

```
┌─────────────────────────────────────────┐
│          Frontend (Next.js)             │
│  - User Interface & Interactions        │
│  - React Components & State Management  │
│  - shadcn/ui Design System             │
│  - Mermaid Diagrams & Visualizations   │
└─────────────┬───────────────────────────┘
              │ REST API
              │ (HTTP/JSON)
┌─────────────▼───────────────────────────┐
│         Backend (FastAPI)               │
│  - Dialog Logic & AI Integration        │
│  - Python AI/ML Libraries              │
│  - Conversation State Management       │
│  - Data Processing & Persistence       │
└─────────────────────────────────────────┘
```

**Why Separate Frontend/Backend?**
1. **Best of Both Worlds**: Python excels at AI/ML; React/Next.js excels at UI/UX
2. **Scalability**: Independent scaling of frontend and backend services
3. **Team Flexibility**: Frontend and backend teams can work independently
4. **Language Strengths**: Use each language where it shines
5. **Deployment Flexibility**: Deploy to different services optimized for each stack

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 18+
- pnpm (or npm/yarn)

### Installation

1. **Create your project from this template**

   Use the **"Use this template"** button on GitHub or:
   ```bash
   gh repo create my-dialog-app --template nissan/dialog-engineering-ui --public --clone
   cd my-dialog-app
   ```

2. **Backend Setup**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

3. **Frontend Setup**
```bash
cd frontend
pnpm install
```

### Running the Application

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
pnpm dev
```

Access the application at: **http://localhost:3000**

## 🎨 Features

- ✅ **Dark/Light Mode**: System-aware theming with manual toggle
- ✅ **Component Library**: shadcn/ui components ready to use
- ✅ **Layout System**: Separated Header, Main, Footer components
- ✅ **Mermaid Diagrams**: Visual process documentation
- ✅ **FastAPI Backend**: RESTful API with auto-documentation
- ✅ **Type Safety**: Pydantic models in backend, TypeScript-ready frontend
- ✅ **Hot Reload**: Development servers with instant feedback
- ✅ **Responsive Design**: Mobile-first, accessible interfaces

## 📊 The Dialog Engineering Process

This template embodies an iterative development cycle:

```mermaid
graph TD
  D[Conversations with potential users]
  A[💡 Ideation & Emotional UX Mapping]
  B[🔧 Dialog Engineering UI]
  C[🚀 Launch Site ]
  B--> | Review| A
  A-->|Small Steps/Deep Understanding| B
  D--> |Listen | A
  B--> |Publish Live| C
  C--> |Showcase| D
```

1. **Conversations** → Listen to user needs
2. **Ideation** → Map emotional UX and design flows
3. **Engineering** → Build incrementally with understanding
4. **Review** → Refine based on learnings
5. **Launch** → Deploy when ready
6. **Showcase** → Gather feedback and restart

## 🛠️ Project Structure

```
dialog-app/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                 # FastAPI application
│   │   └── routers/
│   │       ├── __init__.py
│   │       └── dialog.py           # Dialog API endpoints
│   ├── requirements.txt
│   └── venv/
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.js           # Root layout with theme
│   │   │   ├── page.js             # Landing page
│   │   │   └── globals.css         # Global styles + theme vars
│   │   ├── components/
│   │   │   ├── ui/                 # shadcn/ui components
│   │   │   │   └── button.js
│   │   │   ├── layout/             # Layout components
│   │   │   │   ├── Header.js
│   │   │   │   ├── Main.js
│   │   │   │   └── Footer.js
│   │   │   ├── theme-provider.js
│   │   │   ├── theme-toggle.js
│   │   │   ├── MermaidDiagram.js
│   │   │   └── DialogUI.js
│   │   └── lib/
│   │       └── utils.js            # Utility functions
│   ├── package.json
│   ├── components.json             # shadcn/ui config
│   ├── jsconfig.json               # Path aliases
│   ├── tailwind.config.js          # Tailwind + theme config
│   └── next.config.js
└── README.md
```

## 🔧 Customization

### Adding AI/LLM Integration

The backend is ready for AI integration. Simply modify `backend/app/routers/dialog.py`:

```python
@router.post("/dialog", response_model=DialogResponse)
async def process_dialog(request: DialogRequest):
    # TODO: Replace with your AI/LLM integration
    # Example: OpenAI, Anthropic, Hugging Face, etc.
    response_text = await your_llm_function(request.message)

    return DialogResponse(
        response=response_text,
        conversation_id=request.conversation_id or "new-conversation"
    )
```

### Adding More shadcn/ui Components

```bash
cd frontend
# Example: Add a card component
npx shadcn-ui@latest add card
```

### Customizing Theme Colors

Edit `frontend/src/app/globals.css` to modify the color palette for light/dark modes.

## 📚 Learn More

### Inspiration & Resources
- [Jeremy Howard's "solve-it" methodology](https://www.fast.ai/)
- [Dialog Engineering principles](https://uxdesign.cc/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)

## 🤝 Contributing

This is an open-source boilerplate template! Contributions are welcome:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes with small, deliberate commits
4. Push to your branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

MIT License - feel free to use this template for any project, commercial or personal.

## 🙏 Acknowledgments

- **Jeremy Howard** for the "solve-it" methodology and fast.ai principles
- The **shadcn/ui** team for an excellent component library
- The **FastAPI** and **Next.js** communities for incredible frameworks
- Everyone who believes in building with small steps and deep understanding

---

**Built with Dialog Engineering principles** 🔧
*Small steps. Deep understanding. Iterative improvement.*
