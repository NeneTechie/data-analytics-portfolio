# Global Commodity Price Analysis and Dashboard

## Project summary

This Excel and Python project explores 110,515 daily commodity price observations for 28 commodities from 1 January 2010 to 30 April 2026. It combines an Excel dashboard with supporting PivotTables and charts, independent data checks, and documented interpretation limits. The analysis is descriptive; it does not forecast prices or establish their causes.

The [portfolio case study](CASE_STUDY.md) describes the project context and work completed. The [data dictionary](DATA_DICTIONARY.md) defines the eight source fields.

## Business question

How can daily commodity price histories be explored while distinguishing commodity-specific evidence from data-quality issues and invalid comparisons across different units and currencies?

## Dataset

- 110,515 observations for 28 commodities in six categories.
- Coverage from 1 January 2010 through 30 April 2026. The 2026 data is partial.
- 107,308 USD records and 3,207 EUR records. TTF Natural Gas is the EUR series.
- Nine measurement units are represented, including tonnes, kilograms, ounces, barrels, MWh, MMBtu, bushels and pounds.
- Source fields: `date`, `year`, `month`, `commodity`, `category`, `unit`, `currency` and `price`.
- The supplied project files do not identify the original data provider or redistribution terms.

## Workbook contents

The supplied workbook contains four sheets:

| Worksheet | Contents |
|---|---|
| `commodity_prices_supply_chain` | Source data in Excel Table `Table1`, loaded to the Data Model |
| `Pivote tables & charts` | 13 PivotTables and eight supporting PivotCharts |
| `Dash_Board` | Dashboard with four charts, slicers and a date timeline |
| `Sheet2` | Blank worksheet retained from the supplied workbook |

The PivotTables explore category distribution, average prices by commodity, annual and monthly views, commodity-level maximum and minimum prices, and record coverage. The source PivotTable worksheet also contains filters. Check their selected values before interpreting a displayed summary.

## Validation and method

The source records were checked for missing values, exact duplicates, duplicate date-and-commodity pairs, agreement between the `date` field and the `year` and `month` fields, and consistency of each commodity's assigned unit, currency and category. These structural checks found no issues.

Per-commodity averages, maxima and minima were independently recalculated from the source data and reconciled to all 28 cached workbook PivotTable results. Python with pandas and NumPy supported these checks and summary calculations; Matplotlib was used for the chart exports. The raw WTI observations were retained and flagged rather than silently changed.

## Key findings

- Thirteen of 28 commodities reached their highest recorded daily price in 2022.
- TTF Natural Gas averaged €261.13/MWh in 2022 and €36.47/MWh in 2025. Its highest recorded price was €384.8383/MWh on 2 September 2022.
- Lithium Carbonate averaged $64,078.33 per tonne in 2022 and $11,572.16 in 2024.
- Average annualised volatility of daily price changes was 66.5% for critical minerals and 33.3% for precious metals. WTI was excluded from this comparison because its anomalous values make its returns unreliable.
- WTI Crude has 760 consecutive observations at exactly $0.01 per barrel from 30 October 2017 through 25 September 2020. Its average is $56.97 with these observations and $69.34 without them.
- Soft commodities account for 29,750 records, the largest category count. Battery metals have 11,544, the smallest. These are counts of observations, not measures of market size or economic importance.

## Screenshots

The four existing chart exports are referenced here using paths relative to this README.

![Monthly average prices for gold, copper, lithium carbonate and Brent crude, shown on separate scales](screenshots/headline_price_history.png)

![Change in annual average price from each commodity's first full year to 2025](screenshots/price_change_first_year_to_2025.png)

![Annualised volatility of daily price changes by commodity](screenshots/volatility_by_commodity.png)

![WTI floor-value anomaly compared with Brent crude](screenshots/wti_vs_brent_data_quality.png)

These are supporting analysis charts, not a screenshot of the Excel `Dash_Board` worksheet. The `assets/dashboard-screenshot-placeholder.txt` file marks that separate dashboard screenshot as pending.

## Business recommendations

1. Flag and investigate the WTI floor segment with the data provider before using the affected series.
2. Compare each commodity in its own unit and currency. Use indexed prices or percentage changes for cross-commodity comparisons.
3. Replace monthly sums across commodities with per-commodity monthly averages and comparable coverage periods.
4. Treat 2026 as a partial year and compare it only with matching year-to-date periods.
5. Use volatility as a monitoring signal for sourcing and procurement review, not as a standalone purchasing decision.

## Interpretation limits and workbook caveats

- The workbook's `Total Price` KPI and cross-commodity Grand Totals add or average unlike units and currencies. They are not meaningful economic quantities.
- The pivot titled `Year highest price` displays yearly average prices, not yearly maxima.
- The monthly price analysis sums prices across commodities. March has the largest sum and the most records, so that result does not establish a seasonal price pattern.
- Some KPI labels are imprecise or repeated, and some charts use 3-D formatting.
- Prices should not be compared across unlike units or currencies without a documented standardisation method.
- The 2026 series covers January through April only. Comparisons with full years are incomplete.
- The Data Model, PivotTables, slicers and timeline require desktop Excel for full interactivity. GitHub and browser file previews do not provide that functionality.
- The data source and redistribution terms were not supplied. Verify provenance and permissions before reusing the data beyond this portfolio.

## Use the workbook

1. Download `Global_Commodity_Price_Dashboard.xlsx` and open it in desktop Microsoft Excel.
2. Use `Dash_Board` for the dashboard overview.
3. Use `Pivote tables & charts` to inspect the supporting PivotTables and charts.
4. Check the selected PivotTable filters and interpret every price with its unit and currency.

## Project files

- `Global_Commodity_Price_Dashboard.xlsx` — the supplied workbook, preserved without changes.
- `CASE_STUDY.md` — project context, objectives, work completed and limitations.
- `DATA_DICTIONARY.md` — source worksheet fields and interpretation guidance.
- `screenshots/` — four supporting chart exports.
- `assets/` — placeholder for a future screenshot of the Excel dashboard itself.