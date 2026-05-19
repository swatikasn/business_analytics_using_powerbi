# E-Commerce Sales Analytics Dashboard

> Power BI + Python + Next.js · Superstore Dataset · 2014–2017 · 9,994 Orders · $2.3M Revenue

**[Live Dashboard →](https://ecommerce-dashboard-chi.vercel.app)**

---

## Overview

End-to-end sales analytics project on the Sample Superstore dataset (9,994 orders across 4 years, 
$2.3M total revenue). Includes a full Power BI report, Python data pipeline, and an interactive 
web dashboard deployed to Vercel.

## Key Metrics

| Metric | Value |
|--------|-------|
| Total Revenue | $2,297,200 |
| Total Profit | $286,397 |
| Profit Margin | 12.5% |
| Total Orders | 5,009 |
| Revenue Growth (2014–2017) | +51.4% |
| Best Category by Margin | Technology (17.4%) |

## Top 5 Business Findings

1. **Tables sub-category is loss-making** — -$17,725 loss on $206K revenue (-8.6% margin)
2. **Q4 drives ~33% of annual revenue** — November & December spike 40–60% every year
3. **Technology has 7× higher margin than Furniture** — 17.4% vs 2.5%
4. **Texas and Ohio combined lose -$42.7K** — high discounting driving negative margins
5. **3-year revenue growth of +51.4%** — strongest YoY growth was 2015→2016 at +29.5%

## Project Structure

```
├── analysis/             ← Python data processing pipeline
│   ├── process_data.py
│   └── requirements.txt
├── powerbi/
│   └── POWERBI_GUIDE.md  ← Step-by-step Power BI build instructions (4 pages)
├── dashboard/            ← Next.js web dashboard (deployed to Vercel)
└── README.md
```

## Running the Python Analysis

```bash
cd analysis
pip install -r requirements.txt
# Download dataset → place as data/superstore.csv
python process_data.py
```

## Running the Dashboard Locally

```bash
cd dashboard
npm install
npm run dev
# Open http://localhost:3000
```

## Power BI Report

See [powerbi/POWERBI_GUIDE.md](./powerbi/POWERBI_GUIDE.md) for complete step-by-step instructions 
to build the 4-page Power BI report covering:
- Page 1: Executive Summary (KPIs, trends, category breakdown)
- Page 2: Geographic Analysis (US state map, regional comparison)
- Page 3: Product Analysis (sub-category matrix, treemap, top products)
- Page 4: Shipping & Operations (ship mode analysis, discount vs margin)

## Tech Stack

**BI Tool:** Power BI Desktop (DAX measures, date intelligence, 4 dashboard pages)  
**Data Processing:** Python · Pandas · NumPy · Matplotlib · Seaborn  
**Web Dashboard:** Next.js 14 · TypeScript · Tailwind CSS · Recharts  
**Deployment:** Vercel

## Author

[Your Name] · MBA (Analytics), IIM Kashipur · [LinkedIn URL]
