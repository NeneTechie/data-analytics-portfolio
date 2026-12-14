# Data Dictionary

The source worksheet is named `commodity_prices_supply_chain`.

| Field | Description | Notes |
|---|---|---|
| `date` | Observation date | Date associated with the recorded price. |
| `year` | Calendar year | Year component of `date`. |
| `month` | Calendar month number | Month component of `date`, represented numerically from 1 to 12. |
| `commodity` | Commodity name | Identifies the commodity for the observation. |
| `category` | Commodity group | Category assigned to the commodity. |
| `unit` | Measurement unit | Unit in which the commodity price is recorded. |
| `currency` | Currency code | Currency in which the price is recorded (USD or EUR in this workbook). |
| `price` | Recorded price | Numeric price value; interpret together with `unit` and `currency`. |

## Interpretation
Do not compare raw `price` values across different currencies or measurement units as if they were on a common scale. Any conversion or standardisation should be documented separately.
