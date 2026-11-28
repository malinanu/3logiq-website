---
name: "Trunc"
tagline: "Short links, dynamic QR codes, digital business cards and real-time click analytics."
section: "product"
status: "Live"
link: "https://trunc.site"
image: "/work/trunc.webp"
order: 1
stack: ["Go", "PostgreSQL", "Redis", "Next.js", "Polar.sh"]
---
Trunc turns long URLs into branded short links, makes dynamic QR codes and digital business cards, and shows every click as it happens: country, device and referrer.

## What it does

- Custom domains, password-protected and expiring links, UTM tagging
- Destination URLs screened for malware with VirusTotal before a link goes live
- Trunc Pages: link-in-bio pages, digital business cards, shop and event pages at one short link
- Free plan; paid plans from $9.99 a month, billed through Polar.sh

## How it is built

A Go (Gin) API on PostgreSQL and Redis, with a Next.js front end. It runs in Docker on our own Oracle Cloud servers, managed in Portainer, with CloudPanel handling domains and SSL.
