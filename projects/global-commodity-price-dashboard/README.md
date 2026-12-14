# Global Commodity Price Analysis and Dashboard

## Project summary

This completed Excel and Python project reviews 110,515 daily price observations for 28 commodities from 1 January 2010 to 30 April 2026. It combines an interactive Excel dashboard with independent data validation and chart exports. The analysis is descriptive and identifies data-quality and comparability limits that matter before using the figures in business decisions.

## Business question

How can daily commodity prices be explored over time while separating commodity-level evidence from data-quality issues and invalid comparisons across currencies and units?

## Dataset

- 110,515 observations across 28 commodities and six categories.
- Coverage from 1 January 2010 through 30 April 2026. The 2026 data is partial.
- Twenty-seven commodity series are quoted in USD and TTF Natural Gas is quoted in EUR.
- Units differ by commodity, including tonnes, kilograms, ounces, barrels, MWh, MMBtu, bushels and pounds.
- The supplied files do not identify the original data provider or redistribution terms.

## Tools and method

The workbook uses an Excel Table and Data Model, PivotTables, PivotCharts, slicers and a date timeline. Python with pandas and NumPy was used to check missing fields, duplicate records, date consistency, commodity-level statistics, category volatility and an anomalous WTI segment. Per-commodity averages, maxima and minima were independently recalculated and reconciled to all 28 cached workbook PivotTable results. Matplotlib charts show selected trends and quality findings.

The source data was retained as provided. The 760 WTI observations at or below $0.01 were flagged for selected calculations rather than silently altered.

## Key findings

- Thirteen of 28 commodities reached their highest recorded daily price in 2022.
- TTF Natural Gas averaged €261.13/MWh in 2022 and €36.47/MWh in 2025. Its highest observation was €384.8383/MWh on 2 September 2022.
- Lithium Carbonate averaged $64,078.33 per tonne in 2022 and $11,572.16 in 2024.
- Average annualised volatility of daily price changes was 66.5% for critical minerals and 33.3% for precious metals. WTI was excluded from volatility analysis because of the floor-value anomaly.
- WTI Crude has 760 consecutive observations at exactly $0.01 per barrel between 30 October 2017 and 25 September 2020. Its mean is $56.97 with those rows and $69.34 when they are excluded.

## Screenshots

![Monthly average prices for four commodities, shown on separate scales](screenshots/headline_price_history.png)

![Percentage change in annual average price from each series' first full year to 2025](screenshots/price_change_first_year_to_2025.png)

![Annualised volatility by commodity](screenshots/volatility_by_commodity.png)

![WTI floor-value anomaly compared with Brent](screenshots/wti_vs_brent_data_quality.png)

## Recommendations

1. Flag and investigate the WTI floor segment with the data provider before using the affected series.
2. Compare each commodity in its own unit and currency. Use indexed prices or percentage changes for cross-commodity comparisons.
3. Replace monthly sums across commodities with per-commodity monthly averages and comparable coverage periods.
4. Treat 2026 as a partial year and compare it only with matching year-to-date periods.
5. Use volatility as a monitoring signal for sourcing and procurement review, not as a standalone purchasing decision.

## Workbook limitations

The workbook is supplied for review with its original structure and interactive Excel features. Some labels and measures need care:

- The `Total Price` KPI and cross-commodity Grand Totals add or average unlike units and currencies. They are not meaningful economic quantities.
- The pivot titled `Year highest price` displays yearly average prices, not yearly maxima.
- The monthly price analysis sums prices across commodities. The highest total in March also has the most observations, so it does not demonstrate a seasonal price effect.
- Several KPI labels are imprecise or repeated, and some charts use 3-D formatting.
- The workbook's Data Model, slicers and timeline require desktop Excel. They are not fully interactive in browser previews.
- The original data source and redistribution terms were not included. Verify provenance and permissions before reusing the data beyond this portfolio.

## Files

- `Global_Commodity_Price_Dashboard.xlsx`: the supplied interactive workbook, preserved without edits.
- `screenshots/`: chart exports used to summarize the analysis.
