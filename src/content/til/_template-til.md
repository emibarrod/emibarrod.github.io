---
title: 'TIL Template: BigQuery SAFE_DIVIDE avoids division-by-zero errors'
description: 'Draft template for writing short Today I Learned notes.'
pubDate: '2026-12-22'
tags: ['bigquery', 'sql']
draft: true
---

In BigQuery, wrapping ratio calculations in `SAFE_DIVIDE(numerator, denominator)` returns `NULL` instead of failing the query when `denominator` is `0`:

```sql
select
    campaign_id,
    safe_divide(clicks, impressions) as ctr
from analytics.daily_campaigns
```

Clean, concise, and avoids verbose `CASE WHEN impressions = 0 THEN NULL ELSE ... END` boilerplate.
