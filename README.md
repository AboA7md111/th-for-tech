# TH for tech

Arabic-first website for TH for tech, a Saudi digital solutions and technology services brand.

## Stack
- Static HTML, CSS and vanilla JavaScript
- Cloudflare Pages compatible
- Supabase project data isolated in the `tht` schema

## Local preview
Serve the repository root with any static HTTP server.

## Deployment
Connect this repository to Cloudflare Pages:
- Production branch: `main`
- Build command: leave empty
- Build output directory: `/`

## Backend
The Supabase foundation is prepared separately. Do not expose the `tht` schema directly to browser clients or place service-role keys in client code. Public lead intake and administration should be implemented through authenticated server-side endpoints.

## Status
Initial visual and responsive website foundation. Contact channel and backend integration are pending configuration.
