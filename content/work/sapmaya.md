---
name: "Sapmaya"
tagline: "Location-aware hazard alerts for Sri Lanka, by SMS and browser push."
section: "product"
status: "In development"
link: ""
image: ""
order: 3
stack: ["Go", "PostGIS", "Next.js", "Text.lk", "Web Push"]
---
Sapmaya is an early-warning system for natural hazards in Sri Lanka. It matches hazard zones against where people are and sends the alert through the channels they use.

## How it is built

- Go back end with PostGIS for matching hazard zones to subscribers
- Next.js web app for subscriptions and the live hazard map
- SMS through Text.lk, so alerts reach phones without mobile data
- Web Push for instant browser alerts
