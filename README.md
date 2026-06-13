# Nexus Enterprise Career RAG

Premium enterprise-grade career counselling retrieval-augmented generation system built with Next.js App Router, Tailwind CSS, and Lucide React.

## Startup

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

## Environment

Set the following environment variable for production inference:

```bash
GROQ_API_KEY=your_groq_api_key_here
```

## Routes

- `/` — Marketing landing page
- `/ingest` — Enterprise data ingestion suite
- `/advisor` — Multi-thread advisor terminal
- `/api/rag` — Grounded AI route

## Local Storage Keys

- `nexus_enterprise_context` — persisted categorized ingestion content
- `nexus_premium_threads` — advisory session threads

## Notes

If `GROQ_API_KEY` is not configured locally, `/api/rag` will return a simulated advisor response so the UI can still operate for development.
