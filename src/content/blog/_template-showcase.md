---
title: 'Markdown Authoring & Feature Showcase (Draft Template)'
description: 'Local-only draft demonstrating code blocks with filenames, Mermaid architecture diagrams, KaTeX equations, tables, and automatic Table of Contents.'
pubDate: '2026-12-22'
tags: ['template', 'dbt', 'airflow', 'python']
draft: true
---

This file has `draft: true` in its frontmatter. It is visible when running `npm run dev` locally, and **automatically excluded** from production builds (`npm run build`), RSS feeds, tags, and search.

## Code Blocks with Filenames & Highlighting

Expressive Code adds a copy button, theme-aware syntax highlighting, and optional file headers:

```python title="pipelines/keywords_ingest.py" {4-6}
from datetime import datetime
from google.cloud import bigquery

def build_partition_id(run_date: datetime) -> str:
    """Return a BigQuery daily partition suffix."""
    return run_date.strftime("%Y%m%d")
```

```sql title="models/marts/fct_campaign_roi.sql"
select
    c.campaign_id,
    c.channel,
    sum(c.spend_eur) as total_spend,
    sum(o.attributed_revenue_eur) as total_revenue,
    safe_divide(sum(o.attributed_revenue_eur), sum(c.spend_eur)) as roas
from {{ ref('stg_ad_spend') }} as c
left join {{ ref('stg_hubspot_deals') }} as o
    on c.campaign_id = o.campaign_id
group by 1, 2
```

## Architecture Diagrams with Mermaid

Mermaid diagrams render automatically and adapt when you toggle between light and dark themes:

```mermaid
flowchart LR
    A[External APIs<br/>Google / Mailchimp / HubSpot] --> B[Apache Airflow<br/>Ingestion DAGs]
    B --> C[(BigQuery<br/>Raw Layer)]
    C --> D[dbt Models<br/>Staging & Marts]
    D --> E[Client-Facing<br/>Analytics]
```

## Math & Metrics with KaTeX

Inline math like $O(N \log N)$ or $\text{ROAS} = \frac{\text{Revenue}}{\text{Ad Spend}}$ works seamlessly, as well as display equations:

$$
\text{Speedup} = \frac{T_{\text{before}} - T_{\text{after}}}{T_{\text{before}}} \times 100\%
$$

## Callouts & Tables

> **Tip:** Run `npm run new:post "My Article Title"` or `npm run new:til "My Quick Note"` to scaffold a new Markdown file with today's date and `draft: true`.

| Layer | Tool | Responsibility |
|---|---|---|
| Orchestration | Apache Airflow | Scheduling, retries, backfills |
| Transformation | dbt | Modular SQL, lineage, data tests |
| Warehouse | BigQuery | Partitioned analytical storage |
