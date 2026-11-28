---
name: "Car marketplace for Sri Lanka"
tagline: "Vehicle search that understands misspellings and plain descriptions."
section: "client"
status: "Built"
link: ""
image: ""
order: 3
stack: ["PostgreSQL", "pg_trgm", "pgvector"]
---
Buyers can type the way they talk, misspell a model name or describe what they want, and still find the right cars.

## How it is built

- Layered search in PostgreSQL: full-text, fuzzy matching with pg_trgm and vector search with pgvector
- Listing, browsing and filtering for buyers and sellers
