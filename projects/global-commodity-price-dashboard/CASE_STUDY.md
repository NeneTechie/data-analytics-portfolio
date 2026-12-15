# Portfolio Case Study: Global Commodity Price Analysis

## Project summary

This project explores daily prices for 28 commodities across six categories from **1 January 2010 through 30 April 2026**. Microsoft Excel was used for the source data, Data Model, PivotTables, PivotCharts and interactive dashboard. Python supported validation and four separate analytical visualisations.

**Role:** Data Analyst / Project author

**Tools:** Microsoft Excel, Python, pandas, NumPy and Matplotlib

**Dataset:** 110,515 observations; USD and EUR; nine measurement units

**Period:** 1 January 2010–30 April 2026 (2026 is partial)

## Business context and questions

Historical prices can help frame commodity-specific monitoring questions, but this workbook combines multiple currencies and measurement units. The analysis therefore focuses on exploratory patterns and data quality rather than treating unlike raw price values as directly comparable.

The project asks:

1. How are the source records distributed across commodities, categories, currencies, units and time?
2. What recorded price patterns and commodity-level highs, lows and annual summaries are visible in the supplied observations?
3. Are there source-data issues that materially affect interpretation of a commodity's history?
4. Which dashboard summaries are useful for exploration, and where do mixed currencies, units, aggregation and incomplete periods limit their meaning?

## Dataset and scope

The source worksheet, `commodity_prices_supply_chain`, contains 110,515 records for 28 commodities and six categories. Dates range from 1 January 2010 to 30 April 2026. The source has 107,308 USD records and 3,207 EUR records; TTF Natural Gas is the EUR series. Nine units are used: `tonne`, `oz`, `bushel`, `barrel`, `lb`, `kg`, `mtu`, `MMBtu` and `MWh`.

The units and currencies are not interchangeable. Raw prices and averages across different commodities cannot be interpreted as a shared price scale without a documented conversion or normalisation method. Category record counts describe dataset coverage, not global production, consumption, value or market share.

## Work completed and methodology

### Excel analysis

- Used the supplied source table and Data Model without redesigning the workbook.
- Built or retained PivotTables and PivotCharts for category record distribution, commodity-level average prices, annual and monthly summaries, commodity maxima and minima, and record coverage.
- Reviewed the `Dash_Board` worksheet and documented its actual contents:
  - Four KPI cards: `Total Price`, `Total Commodities`, `Total Categories` and `Date Coverage 2010-2026`.
  - Four charts: `Category by Commodity` doughnut, `Average price by commodity` bar, `Monthly price analysis` 3-D columns, and `Historical price Trend by Year` line.
  - Currency and category slicers, plus an interactive date timeline.

The slicers and timeline filter the dashboard view in desktop Excel. Several dashboard summaries aggregate prices with unlike units and currencies: the `Total Price` KPI adds them, the monthly chart sums records across commodities and years, and the annual chart averages price records across commodities. Those totals are not meaningful combined economic quantities. The category chart counts records; it does not show global market share. The per-commodity average chart preserves individual price series but its raw bars are still in different currencies and units.

### Validation and supporting analysis

Python with pandas and NumPy supported structural checks and independent summary calculations. Checks covered missing values, exact duplicates, duplicate date-and-commodity pairs, consistency between `date` and its `year` and `month` fields, and consistency of each commodity's assigned unit, currency and category. These checks found no issues. Per-commodity averages, maximums and minimums were recalculated and reconciled against all 28 cached workbook PivotTable results.

Matplotlib was used for four Python-generated supporting analysis charts. The full Excel dashboard screenshot is available at `screenshots/global-commodity-price-dashboard.png`; the original placeholder text file is retained. The Excel dashboard itself is interactive in desktop Excel, while the exported PNGs are static views.

## Excel Dashboard Visualisations

Excel was used to build the interactive dashboard. The full dashboard screenshot below preserves its overall layout; the four individual chart images are direct Excel-native exports from the `Dash_Board` worksheet.

![Full Excel dashboard screenshot](screenshots/global-commodity-price-dashboard.png)

![Excel Doughnut chart: Category by Commodity](screenshots/excel-dashboard-charts/category-by-commodity-doughnut.png)

![Excel bar chart: Average Price by Commodity](screenshots/excel-dashboard-charts/average-price-by-commodity-bar.png)

![Excel 3-D column chart: Monthly Price Analysis](screenshots/excel-dashboard-charts/monthly-price-analysis-3d-column.png)

![Excel line chart: Historical Price Trend by Year](screenshots/excel-dashboard-charts/historical-price-trend-by-year-line.png)

## Python-Generated Supporting Analysis

Python was used for data checks and summary calculations; Matplotlib was used to produce these four separate analytical visualisations. They supplement the Excel dashboard and are not exports of its chart objects.

![Monthly average prices for gold, copper, lithium carbonate and Brent crude, shown on separate scales](screenshots/headline_price_history.png)

![Change in annual average price from each commodity's first full year to 2025](screenshots/price_change_first_year_to_2025.png)

![Annualised volatility of daily price changes by commodity](screenshots/volatility_by_commodity.png)

![WTI floor-value anomaly compared with Brent crude](screenshots/wti_vs_brent_data_quality.png)

## Findings

1. **Recorded highs in 2022:** 13 of the 28 commodities reached their highest recorded daily price in 2022 during the dataset period, 1 January 2010–30 April 2026. The observed maxima are listed in each series' own currency and unit; the raw values are not comparable across unlike series.

   | Commodity | Highest recorded price | Date |
   |---|---:|---|
   | Aluminum | USD 4,278.4158/tonne | 4 March 2022 |
   | Corn | USD 8.8797/bushel | 5 September 2022 |
   | Henry Hub Gas | USD 10.5693/MMBtu | 25 August 2022 |
   | Lithium Carbonate | USD 90,150.2361/tonne | 7 December 2022 |
   | Nickel | USD 106,832.6965/tonne | 22 February 2022 |
   | Nickel Sulfate | USD 11,574.2252/tonne | 19 April 2022 |
   | Palladium | USD 3,525.2389/oz | 14 March 2022 |
   | Palm Oil | USD 2,053.3698/tonne | 7 February 2022 |
   | TTF Natural Gas | EUR 384.8383/MWh | 2 September 2022 |
   | Thermal Coal Newcastle | USD 483.404/tonne | 5 September 2022 |
   | WTI Crude | USD 144.2624/barrel | 21 March 2022 |
   | Wheat | USD 14.1883/bushel | 28 January 2022 |
   | Zinc | USD 4,942.502/tonne | 12 May 2022 |

   These are single-record daily maxima from the supplied data. They describe observed peaks, not a common-scale ranking, market values or the causes of price movements.
2. **TTF Natural Gas:** the series is denominated in **EUR per MWh**. Its annual average daily price was **€261.13/MWh in 2022** and **€36.47/MWh in 2025**. Its highest recorded daily price was **€384.8383/MWh on 2 September 2022**. These observations describe this series; the analysis does not establish their cause or predict future prices.
3. **Lithium Carbonate:** the series is denominated in **USD per tonne**. Its annual average daily price was **$64,078.33/tonne in 2022** and **$11,572.16/tonne in 2024**. This is a same-commodity comparison in the same unit and currency; it is not a basis for raw comparison with other commodities.
4. **WTI Crude data-quality anomaly:** the **USD per barrel** series has **760 consecutive observations at exactly $0.01/barrel**, from **30 October 2017 through 25 September 2020**. The full-series average is **$56.97/barrel**. Excluding those floor-valued observations for a sensitivity check gives **$69.34/barrel**. No observations were removed or corrected; the difference shows why the anomaly requires investigation before the series is used.
5. **Record distribution:** `soft` has the largest category count (**29,750 observations**) and `battery_metal` the smallest (**11,544 observations**). These are record counts in the supplied dataset, not market share, market size or economic importance.

## Business recommendations

1. **Investigate the WTI floor values before using the affected period.** The $0.01/barrel sequence changes the full-series average by comparison with the sensitivity calculation. Confirm the values with the data provider and document any correction decision; retain the raw observations until then.
2. **Keep price comparisons on a consistent basis.** TTF Natural Gas and Lithium Carbonate illustrate separate EUR/MWh and USD/tonne histories. Compare each commodity in its own unit and currency, or document currency conversion and indexing assumptions before cross-commodity comparison.
3. **Replace mixed-commodity dashboard totals for analytical decisions.** The monthly sum combines commodity prices and years, and the annual average combines unlike units and currencies. Use per-commodity summaries or a documented normalisation method for monthly or annual comparisons.
4. **Compare 2026 with matching year-to-date windows.** The source ends on 30 April 2026, so compare January–April 2026 with January–April in prior years rather than with complete calendar years.
5. **Label category charts as record distributions.** The `soft` and `battery_metal` counts describe how many observations the dataset contains. Do not present them as global commodity market shares or measures of economic importance.

## Limitations

- The original data provider, collection methodology and redistribution terms are not documented in the supplied project files. The findings describe this workbook's records and cannot be independently attributed to a documented external source.
- Prices use two currencies and nine measurement units. There is no common-scale conversion or standardisation in this analysis.
- The unit code `mtu` appears in the workbook, but the supplied materials do not define it; confirm its meaning before conversion or cross-unit interpretation.
- The 2026 series covers January through April only.
- PivotTable filters affect displayed summaries and should be checked in desktop Excel.
- The workbook PivotTable titled `Year highest price` displays yearly averages, not annual maxima.
- The dashboard's `Total Price`, monthly price sums and cross-commodity annual averages combine unlike units and/or currencies; they are not meaningful combined economic quantities.
- The analysis is descriptive. It does not establish causes, forecast prices or support a standalone purchasing or investment decision.

## Deliverables

- Original Excel workbook with its source data, Data Model, PivotTables, PivotCharts, slicers, timeline and dashboard.
- [README](README.md) with project overview, findings, workbook notes and recommendations.
- [Data dictionary](DATA_DICTIONARY.md) with source field and unit definitions.
- Full Excel dashboard screenshot: `screenshots/global-commodity-price-dashboard.png`.
- Four Excel-native dashboard chart exports in `screenshots/excel-dashboard-charts/`.
- Four Python-generated supporting analysis charts in `screenshots/`.
- `assets/dashboard-screenshot-placeholder.txt`, retained as the original placeholder note after the dashboard screenshot was added.

The portfolio website links to the project's GitHub folder. No employment, business-impact or causal claim is made from this descriptive workbook analysis.
