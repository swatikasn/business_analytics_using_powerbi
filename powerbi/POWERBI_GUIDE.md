# Power BI Build Guide: E-Commerce Sales Analytics Dashboard

## Prerequisites
- Download Power BI Desktop (free) from microsoft.com/powerbi
- Download the Superstore dataset from Kaggle (link in `analysis/data/README.md`)

## Section 1: Load Data into Power BI
1. Open Power BI Desktop → Get Data → Text/CSV → select `superstore.csv`
2. In Power Query Editor: verify column types — Order Date and Ship Date must be Date type, Sales/Profit/Discount must be Decimal Number
3. Add a custom column: `Days to Ship = [Ship Date] - [Order Date]` (returns duration, format as Whole Number)
4. Add column: `Profit Margin = [Profit] / [Sales]` (format as Percentage)
5. Add column: `Year = Date.Year([Order Date])`
6. Add column: `Quarter = "Q" & Text.From(Date.QuarterOfYear([Order Date]))`
7. Add column: `Month Name = Date.MonthName([Order Date])`
8. Close & Apply

## Section 2: Create a Date Table
In Modeling tab → New Table → paste this DAX:
```dax
DateTable = 
CALENDAR(
    DATE(2014, 1, 1),
    DATE(2017, 12, 31)
)
```
Add columns to DateTable: Year, Month, Month Name, Quarter, Week Number.
Mark as Date Table. Create relationship: DateTable[Date] → Orders[Order Date].

## Section 3: Create DAX Measures
In the Orders table, create these measures:
```dax
Total Revenue = SUM(Orders[Sales])
Total Profit = SUM(Orders[Profit])
Profit Margin % = DIVIDE([Total Profit], [Total Revenue])
Total Orders = DISTINCTCOUNT(Orders[Order ID])
Total Customers = DISTINCTCOUNT(Orders[Customer ID])
Avg Order Value = DIVIDE([Total Revenue], [Total Orders])
YoY Revenue Growth = 
    VAR CurrentYear = [Total Revenue]
    VAR PreviousYear = CALCULATE([Total Revenue], DATEADD(DateTable[Date], -1, YEAR))
    RETURN DIVIDE(CurrentYear - PreviousYear, PreviousYear)
Q4 Revenue = CALCULATE([Total Revenue], MONTH(DateTable[Date]) IN {10, 11, 12})
Q4 Share % = DIVIDE([Q4 Revenue], [Total Revenue])
```

## Section 4: Build Page 1 — Executive Summary
Layout: 1920×1080 canvas. Background: white (#FFFFFF). Font: Segoe UI throughout.

**Row 1 — KPI Cards (top strip, full width)**
Place 5 Card visuals side by side:
- Card 1: Total Revenue
- Card 2: Total Profit
- Card 3: Profit Margin %
- Card 4: Total Orders
- Card 5: Avg Order Value

**Row 2 — Main Charts**
Left chart (60% width): Line Chart — Monthly Revenue & Profit Trend
- X axis: DateTable[Month] + DateTable[Year]
- Y axis: [Total Revenue] (primary), [Total Profit] (secondary axis)
- Revenue line: blue (#3B82F6), Profit line: green (#10B981) dashed

Right chart (40% width): Clustered Bar — Sales by Category
- Y axis: Category
- X axis: [Total Revenue]
- Colors: Technology=#6366F1, Furniture=#F59E0B, Office Supplies=#10B981

**Row 3 — Bottom charts**
- Left (33%): Donut Chart — Customer Segments
- Middle (33%): Clustered Bar — Top 5 Sub-Categories by Profit
- Right (33%): Card matrix — Regional Summary

## Section 5: Build Page 2 — Geographic Analysis
**Full-width map visual**: Filled Map visual using State column, Color saturation: [Total Revenue].

**Bottom half:**
- Left: Bar chart — Revenue by Region
- Middle: Scatter plot — Revenue vs Profit by State
- Right: Table — Top 10 States

## Section 6: Build Page 3 — Product Analysis
**Top:** Slicer bar — Year, Category, Region
**Main matrix:** Sub-Category performance (Rows: Category -> Sub-Category)
**Bottom 2 charts:** Treemap — Revenue by Sub-Category, Bar chart — Top 10 Products by Revenue

## Section 7: Build Page 4 — Shipping & Operations
**Top KPI strip:** Avg Days to Ship, Same Day order count, Standard Class order share %
**Charts:**
- Donut — Orders by Ship Mode
- Bar — Avg Days to Ship by Mode
- Line — Monthly order volume by Ship Mode
- Scatter — Discount vs Profit Margin

## Section 8: Power BI Formatting Standards
- Primary blue: #3B82F6
- Success green: #10B981
- Warning amber: #F59E0B
- Danger red: #EF4444
- Purple accent: #8B5CF6

## Section 9: Publish to Power BI Service (Optional)
1. Publish to My Workspace
2. Share -> "Copy link"

## Section 10: Export for CV
Export to PDF as `Superstore_Dashboard.pdf`
