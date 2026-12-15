# Data Dictionary

The source worksheet is named `commodity_prices_supply_chain`. It contains **110,515 observations** for 28 commodities from **1 January 2010 through 30 April 2026**, across six categories. The source fields are listed below.

| Field | Description | Interpretation notes |
|---|---|---|
| `date` | Observation date | Date associated with the recorded price. The observed range is 1 January 2010–30 April 2026. |
| `year` | Calendar year | Year component of `date`. The 2026 records cover January through April only. |
| `month` | Calendar month number | Month component of `date`, represented numerically from 1 to 12. |
| `commodity` | Commodity name | Commodity associated with the observation. Each commodity's price series has its own unit and currency context. |
| `category` | Commodity group | Assigned group for the commodity. Category counts measure source-record distribution, not global market share or market size. |
| `unit` | Measurement unit code | Unit for the recorded `price`. Nine distinct codes appear; see the unit reference below. |
| `currency` | Currency code | Currency for the recorded `price`: USD or EUR. The workbook contains 107,308 USD records and 3,207 EUR records; TTF Natural Gas is the EUR series. |
| `price` | Recorded numeric price | Must be interpreted together with `commodity`, `unit`, `currency` and `date`. It is not a standardised cross-commodity price. |

## Measurement units

These nine unit codes appear in the source data. Their differences matter: a price per tonne cannot be compared directly with a price per barrel or per energy unit. Currency also varies, so a unit match alone does not make two series comparable.

| Workbook code | Meaning or status | Relevance to interpretation |
|---|---|---|
| `tonne` | Tonne (metric tonne) | Mass-based price. Do not equate it with prices per kilogram or pound without a documented conversion. |
| `oz` | Ounce; the supplied materials do not specify the ounce convention | Weight-based price. Confirm the convention before converting or comparing. |
| `bushel` | Bushel | Agricultural quantity unit. The supplied materials do not document commodity-specific weight conversions; do not assume every bushel represents the same mass across commodities. |
| `barrel` | Barrel | Volume-based price. Keep it with the commodity series and currency; no conversion basis is supplied. |
| `lb` | Pound | Mass-based price. It is distinct from kilogram and tonne values unless converted using an explicit method. |
| `kg` | Kilogram | Mass-based price. It is distinct from tonne and pound values unless converted using an explicit method. |
| `mtu` | Unit code as recorded; full definition is not provided in the project materials | Confirm its meaning and conversion basis before comparing or standardising prices with this unit. |
| `MMBtu` | Million British thermal units | Energy-based price. It is not directly comparable with mass, volume or MWh-based prices. |
| `MWh` | Megawatt-hour | Energy-based price. It is not directly comparable with mass, volume or MMBtu-based prices without a documented conversion. |

## Interpretation and aggregation

- The workbook contains both USD and EUR, and nine measurement units. Do not compare or aggregate raw `price` values across currencies and units as if they shared a common scale.
- The dashboard `Total Price` KPI, monthly price sum and annual average across commodities aggregate values from unlike series. These outputs are not meaningful combined economic quantities.
- The dashboard's category chart and the category counts in this dataset describe the distribution of records, not global commodity market share, production, consumption or economic importance.
- 2026 is partial, with records only through 30 April. Year-over-year comparisons should use matching January–April periods where relevant.
- Any currency conversion, unit conversion, price indexing or other standardisation should document its rates, assumptions, source and method separately. The supplied workbook does not provide a common-scale standardisation.
