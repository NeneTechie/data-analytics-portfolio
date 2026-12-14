# Portfolio Case Study: Global Commodity Price Analysis Using Excel

## Project summary
This project uses Microsoft Excel to explore historical commodity price observations across multiple commodity groups. The workbook includes a source-data worksheet, PivotTable summaries, supporting charts and a dashboard.

**Role:** Data Analyst / Project author  
**Tool:** Microsoft Excel  
**Period covered:** January 2010 – April 2026

## Business context
Commodity prices can change over time and may show different patterns across products and categories. A structured view of historical observations can help analysts explore patterns, understand the coverage of available data and identify areas that may require further investigation.

## Project objective
To organise and explore a multi-commodity historical price dataset in Excel, and present selected summaries and visual patterns through PivotTables, charts and a dashboard.

## Dataset
The workbook's source-data sheet contains 110,515 observations for 28 commodities across six categories, covering 1 January 2010 to 30 April 2026. The fields include date, year, month, commodity, category, unit, currency and price.

The data includes two currencies (USD and EUR) and nine measurement units. These differences are important when interpreting price comparisons.

## Work completed
- Prepared the dataset for analysis in Excel.
- Organised the data using PivotTables.
- Created supporting charts to explore category distribution, average prices by commodity, annual patterns, monthly patterns, maximum and minimum recorded prices, and record distribution.
- Built an Excel dashboard to bring selected visual summaries together.

## Analytical areas represented in the workbook
1. Commodity-category distribution.
2. Average recorded price by commodity.
3. Historical annual price patterns.
4. Monthly price patterns.
5. Maximum and minimum recorded prices by commodity.
6. Record coverage by commodity.

## Findings and interpretation
The dataset contains 110,515 observations, 28 commodities and six categories. The date range runs from 1 January 2010 through 30 April 2026. USD accounts for 107,308 records and EUR for 3,207 records.

The largest category by record count is `soft` with 29,750 observations; the smallest is `battery_metal` with 11,544 observations. These are counts of records, not measures of market size or economic importance.

The workbook includes average-price and annual/monthly summaries. Before reporting specific price comparisons or trends, the selected PivotTable filters should be confirmed and the currency and measurement unit should be considered. The 2026 data is partial.

## Business relevance
This type of analysis can support exploratory monitoring and help analysts frame follow-up questions about commodity-specific price movements and data coverage. It should not be treated as a forecast, investment signal or direct comparison of unlike commodities.

## Limitations
- The workbook does not document the external source and collection methodology for the dataset.
- Prices are recorded in different currencies and measurement units.
- The year 2026 is incomplete in the available data.
- PivotTable filter selections affect the summaries shown.
- The analysis is descriptive; it does not establish causes or forecast future prices.

## Deliverables
- Original Excel workbook containing the data, PivotTables, charts and dashboard.
- GitHub README and data dictionary.
- Four supporting analysis screenshots in `screenshots/`. A screenshot of the Excel `Dash_Board` worksheet is still pending.

## Next improvement
Capture a clean screenshot of the `Dash_Board` worksheet in desktop Excel and add it to `assets/commodity-dashboard.png`. The portfolio website already links to this project's GitHub folder.
