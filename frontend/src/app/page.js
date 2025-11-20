import MermaidDiagram from '../components/MermaidDiagram'

export default function Home() {
  return (
    <div className="container py-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Dialog Engineering UI</h1>
          <p className="text-xl text-muted-foreground mb-2">
            Building with Small Steps and Deep Understanding
          </p>
          <p className="text-lg text-muted-foreground">
            Dialog Engineering replaces "vibe coding" - we build in small, deliberate steps with full understanding at each stage.
          </p>
        </div>

        <div className="bg-card rounded-lg border shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Our Development Process
          </h2>
          <div className="flex justify-center">
            <MermaidDiagram />
          </div>
        </div>

        <div className="bg-card rounded-lg border shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">The Iterative Process</h2>
          <ol className="space-y-3">
            <li className="flex items-start">
              <span className="font-bold mr-2">1.</span>
              <span><strong>Conversations with potential users</strong> → Listen to needs</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">2.</span>
              <span><strong>Ideation & Emotional UX Mapping</strong> → Design based on feedback</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">3.</span>
              <span><strong>Dialog Engineering UI</strong> → Build incrementally with small steps and deep understanding</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">4.</span>
              <span><strong>Review</strong> → Loop back to refine ideation and UX</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">5.</span>
              <span><strong>Launch Site</strong> → Publish live when ready</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">6.</span>
              <span><strong>Showcase</strong> → Gather user feedback, restart cycle</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  )
}
