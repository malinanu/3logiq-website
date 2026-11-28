---
name: "Yathra"
tagline: "Short travel videos of Sri Lanka, searched by meaning and shown on a map."
section: "product"
status: "In development"
link: ""
image: ""
order: 2
stack: ["Go", "PostgreSQL + pgvector", "Gemini", "MapLibre"]
---
Ask Yathra for "quiet beaches near Galle at sunset" and it finds the short social videos that show them, placed on a map. It searches by meaning, not keywords.

## How it is built

- Multilingual semantic search with BGE-M3 embeddings in PostgreSQL pgvector
- Gemini Flash-Lite to understand and tag each video
- Self-hosted vector maps with MapLibre and Protomaps
- Background jobs on River, a Go job queue
- A nine-part product specification written before the build
