---
name: "GemStockKeep"
tagline: "Custody tracking for the gem trade: which stone, who holds it, since when."
section: "client"
status: "Deployed"
link: ""
image: ""
order: 2
stack: ["Next.js", "MySQL", "Text.lk"]
---
GemStockKeep records which stones are in stock, who holds them and when they changed hands, so a dealer always knows where the inventory is.

## How it is built

- A Next.js App Router application on MySQL
- One-time-password sign-in by SMS through Text.lk
- Hosted in Docker on our Oracle Cloud servers
