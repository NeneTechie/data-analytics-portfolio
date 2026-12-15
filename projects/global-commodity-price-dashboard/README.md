# Global Commodity Price Analysis and Dashboard

## Project summary

This descriptive analysis explores **110,515 daily price observations** for 28 commodities across six categories, from **1 January 2010 through 30 April 2026**. The project combines the supplied Excel workbook, its PivotTables and interactive dashboard, independent data checks, and four supporting analysis charts. It does not forecast prices or establish why prices changed.

![Global Commodity Price Dashboard in Microsoft Excel](screenshots/global-commodity-price-dashboard.png)

*Excel dashboard overview showing the workbook's KPI cards, charts, currency and category slicers, and date timeline.*

See the [portfolio case study](CASE_STUDY.md) for the business questions, method, findings and recommendations, and the [data dictionary](DATA_DICTIONARY.md) for source fields and measurement units.

## Business question

How can historical commodity prices be explored while keeping commodity-specific evidence, data-quality issues, currencies and units of measurement clear?

## Dataset at a glance

- 110,515 observations for 28 commodities in six categories.
- Dates span 1 January 2010 to 30 April 2026. The 2026 observations cover January through April only.
- 107,308 records are denominated in USD and 3,207 in EUR. TTF Natural Gas is the EUR series.
- Nine measurement units appear in the source: `tonne`, `oz`, `bushel`, `barrel`, `lb`, `kg`, `mtu`, `MMBtu` and `MWh`.
- Source fields: `date`, `year`, `month`, `commodity`, `category`, `unit`, `currency` and `price`.
- The supplied project files do not identify the original data provider or redistribution terms.

Prices are not on a common scale: both currency and measurement unit vary. A raw-price sum or average across commodities therefore has no consistent economic interpretation. Any standardisation, such as currency conversion or price indexing, would require documented assumptions and is not performed by this project.

## Workbook and dashboard

The supplied workbook contains four worksheets:

| Worksheet | Contents |
|---|---|
| `commodity_prices_supply_chain` | Source records in Excel Table `Table1`, loaded to the Data Model |
| `Pivote tables & charts` | 13 PivotTables and eight supporting PivotCharts |
| `Dash_Board` | Dashboard with four KPI cards, four charts, two slicers and a date timeline |
| `Sheet2` | Blank worksheet retained from the supplied workbook |

The `Dash_Board` worksheet contains:

- **KPI cards:** `Total Price`, `Total Commodities`, `Total Categories` and `Date Coverage 2010-2026`. The `Total Price` value adds prices with unlike currencies and units; it is not a meaningful combined price. The date label includes a partial 2026.
- **Charts:** `Category by Commodity` (doughnut), `Average price by commodity` (bar), `Monthly price analysis` (3-D columns) and `Historical price Trend by Year` (line).
- **Filters:** interactive currency and category slicers, plus a date timeline.

The monthly chart sums price records by calendar month across commodities and years; the annual chart averages price records across commodities by year. Both aggregate unlike units and currencies, so those dashboard totals are not suitable for direct economic interpretation. The category doughnut shows the distribution of dataset records, not global commodity market share. The per-commodity average chart retains commodity-specific price units, which also makes raw bar heights unsuitable as a direct cross-commodity comparison. The dashboard is best treated as an exploratory workbook view; inspect commodity-specific PivotTable results with their unit, currency and filters before drawing conclusions.

The PivotTables explore category record distribution, average prices by commodity, annual and monthly views, commodity-level maximum and minimum prices, and record coverage. One PivotTable is titled `Year highest price` but displays yearly average prices, not yearly maxima. Check selected PivotTable filters before interpreting a summary.

## Tools and validation

- **Microsoft Excel:** source table, Data Model, PivotTables, PivotCharts, dashboard, slicers and timeline.
- **Python, pandas and NumPy:** structural checks and independent summary calculations.
- **Matplotlib:** four supporting analysis chart exports in `screenshots/`.

Checks covered missing values, exact duplicates, duplicate date-and-commodity pairs, agreement between `date` and the `year` and `month` fields, and consistency of each commodity's assigned unit, currency and category. No issues were identified in the specified structural validation checks. A separate value-level investigation identified repeated $0.01 WTI observations, which were retained and flagged for further investigation. Per-commodity averages, maxima and minima were independently recalculated and reconciled to all 28 cached workbook PivotTable results. Raw WTI records were retained and flagged; they were not silently changed.

## Findings

- **Recorded highs clustered in 2022:** 13 of the 28 commodities reached their highest recorded daily price in 2022. This is a count of commodity-specific maxima across the dataset; each maximum remains in that commodity's recorded currency and unit and is not a common-scale comparison.
- **TTF Natural Gas (EUR/MWh):** the annual average daily price was **€261.13/MWh in 2022** and **€36.47/MWh in 2025**. The highest recorded daily price was **€384.8383/MWh on 2 September 2022**. These are descriptive observations for the EUR-denominated gas series, not evidence of causes or a forecast.
- **Lithium Carbonate (USD/tonne):** the annual average daily price was **$64,078.33 per tonne in 2022** and **$11,572.16 per tonne in 2024**. These are values for the same commodity and unit; they should not be compared as raw levels with other commodities.
- **WTI Crude data-quality flag (USD/barrel):** the source contains **760 consecutive observations at exactly $0.01 per barrel**, from **30 October 2017 through 25 September 2020**. The full-series average is **$56.97 per barrel**; excluding those floor-valued observations for a sensitivity check gives **$69.34 per barrel**. The latter is diagnostic only: the anomalous observations remain in the workbook and should be investigated with the data provider before the series is used.
- **Record distribution:** `soft` is the largest category by observation count (**29,750 records**) and `battery_metal` the smallest (**11,544 records**). These counts describe how the dataset is distributed; they do not measure global production, consumption, value or market share.

## Business recommendations

1. **Investigate WTI before relying on it.** The 760 consecutive $0.01/barrel records materially change the WTI full-series average. Confirm their provenance with the data provider; preserve the raw observations until a documented correction decision is made.
2. **Keep prices commodity-specific unless standardised.** The source contains USD and EUR and nine units. Compare a commodity to its own history in the same currency and unit, or document a conversion/indexing method before cross-commodity comparison.
3. **Replace mixed-commodity monthly sums with like-for-like views.** The dashboard's monthly chart sums price observations across commodities and years. Use per-commodity averages or indexed series and matched coverage when asking about seasonality; this dataset alone does not establish a seasonal cause.
4. **Treat 2026 as year-to-date.** The source ends on 30 April 2026. Compare it with January–April periods in prior years rather than with complete calendar years.
5. **Describe category counts as record coverage only.** The 29,750 soft-commodity records and 11,544 battery-metal records measure dataset record volume, not global market share or economic importance.

## Excel Dashboard Visualisations

The four images below are direct Excel-native exports of the chart objects on the `Dash_Board` worksheet. The full dashboard screenshot is shown below the project introduction above.

![Excel Doughnut chart: Category by Commodity](screenshots/excel-dashboard-charts/category-by-commodity-doughnut.png)

![Excel bar chart: Average Price by Commodity](screenshots/excel-dashboard-charts/average-price-by-commodity-bar.png)

![Excel 3-D column chart: Monthly Price Analysis](screenshots/excel-dashboard-charts/monthly-price-analysis-3d-column.png)

![Excel line chart: Historical Price Trend by Year](screenshots/excel-dashboard-charts/historical-price-trend-by-year-line.png)

## Python-Generated Supporting Analysis

These four existing charts were generated with Python to provide supporting analyses. They are separate from the Excel dashboard chart exports above.

![Monthly average prices for gold, copper, lithium carbonate and Brent crude, shown on separate scales](screenshots/headline_price_history.png)

![Change in annual average price from each commodity's first full year to 2025](screenshots/price_change_first_year_to_2025.png)

![Annualised volatility of daily price changes by commodity](screenshots/volatility_by_commodity.png)

![WTI floor-value anomaly compared with Brent crude](screenshots/wti_vs_brent_data_quality.png)

## Limitations and interpretation notes

- The workbook's `Total Price` KPI, cross-commodity Grand Totals, monthly price sums and annual average across commodities combine unlike units and/or currencies. They are not comparable economic quantities.
- `Average price by commodity` displays commodity-specific averages; the different price units and currencies mean raw bar heights cannot rank economic value across commodities.
- The `Year highest price` PivotTable displays annual averages, not annual maxima.
- March has the largest sum in the monthly dashboard chart and the largest record count. Because the chart sums prices across commodities and years, this does not establish a seasonal price pattern.
- Soft and battery-metal record counts are dataset coverage measures, not global market shares.
- 2026 contains January–April data only; comparisons with full years are incomplete.
- PivotTable filter selections affect the summaries shown. The Data Model, PivotTables, slicers and timeline require desktop Excel for full interactivity; GitHub and browser file previews do not provide that functionality.
- The source provider, collection methodology and redistribution terms were not supplied. Verify provenance and permissions before reuse beyond this portfolio.
- The exact definition of the workbook unit code `mtu` is not supplied in the project materials; confirm it before converting or comparing prices recorded in that unit.

## Use the workbook

1. Download `Global_Commodity_Price_Dashboard.xlsx` and open it in desktop Microsoft Excel.
2. Use `Dash_Board` for the interactive overview. The currency and category slicers and date timeline filter the dashboard view.
3. Use `Pivote tables & charts` to inspect supporting PivotTables and charts.
4. Check selected filters and interpret every price with its commodity, currency and unit.

## Project files

- `Global_Commodity_Price_Dashboard.xlsx` — supplied workbook, preserved without changes.
- `CASE_STUDY.md` — business questions, method, findings, recommendations and limitations.
- `DATA_DICTIONARY.md` — source fields, units and interpretation guidance.
- `screenshots/global-commodity-price-dashboard.png` — full Excel dashboard screenshot.
- `screenshots/excel-dashboard-charts/` — four Excel-native dashboard chart exports.
- `screenshots/` — four Python-generated supporting analysis charts.
- `assets/dashboard-screenshot-placeholder.txt` — original placeholder note retained after adding the dashboard screenshot above.
