'use client'

import { useEffect, useRef } from 'react'
import mermaid from 'mermaid'

export default function MermaidDiagram() {
  const diagramRef = useRef(null)

  useEffect(() => {
    mermaid.initialize({ startOnLoad: true, theme: 'default' })
    if (diagramRef.current) {
      mermaid.contentLoaded()
    }
  }, [])

  const diagramCode = `graph TD
  D[Conversations with potential users]
  A[💡 Ideation & Emotional UX Mapping]
  B[🔧 Dialog Engineering UI]
  C[🚀 Launch Site ]
  B--> | Review| A
  A-->|Small Steps/Deep Understanding| B
  D--> |Listen | A
  B--> |Publish Live| C
  C--> |Showcase| D`

  return (
    <div ref={diagramRef} className="mermaid">
      {diagramCode}
    </div>
  )
}
