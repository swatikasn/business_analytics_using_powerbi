# Dataset

**Name:** Sample Superstore Sales Dataset  
**Source:** Kaggle  
**Kaggle URL:** https://www.kaggle.com/datasets/vivek468/superstore-dataset-final  
**Alternative:** Also bundled with Tableau Public Desktop for free  
**File name:** Sample - Superstore.csv  
**Size:** ~10,000 rows · 21 columns  
**Period:** 2014–2017  

## Download Instructions

1. Go to: https://www.kaggle.com/datasets/vivek468/superstore-dataset-final
2. Sign in / create a free Kaggle account
3. Click "Download" → extract the ZIP
4. Rename the file to `superstore.csv`
5. Place it in this `/data/` folder
6. Run: `python process_data.py`

## Column Reference

| Column | Description |
|--------|-------------|
| Order ID | Unique order identifier |
| Order Date | Date the order was placed |
| Ship Date | Date the order was shipped |
| Ship Mode | Shipping method (Standard, Second Class, First Class, Same Day) |
| Customer ID | Unique customer identifier |
| Customer Name | Customer full name |
| Segment | Customer segment (Consumer, Corporate, Home Office) |
| Country | Always "United States" |
| City | City of delivery |
| State | US state |
| Region | East, West, Central, South |
| Product ID | Unique product identifier |
| Category | Furniture, Office Supplies, Technology |
| Sub-Category | 17 sub-categories |
| Product Name | Full product name |
| Sales | Revenue in USD |
| Quantity | Units ordered |
| Discount | Discount applied (0–0.8) |
| Profit | Profit in USD (can be negative) |
| Profit Ratio | Profit / Sales |
| Postal Code | Delivery postal code |
