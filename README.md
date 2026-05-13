# EcomPulse

Chrome Extension for e-commerce review intelligence and market research.

EcomPulse is a Chrome Extension for collecting and analyzing e-commerce review data. It supports review extraction, pagination workflows, sentiment analysis, keyword insights, and CSV/XLSX export for market research and digital marketing.

## Features

- Extract structured review data from e-commerce product pages.
- Detect review data sources directly on the active browser tab.
- Support pagination and auto-load workflows to expand review samples.
- Provide Shopee-focused review collection mode for product comment sections.
- Summarize total reviews, average rating, and product variant signals.
- Identify high-signal customer keywords and recurring feedback themes.
- Classify review signals such as positive feedback, complaints, purchase intent, and information-seeking comments.
- Filter analysis by keyword, product variant, and sentiment category.
- Preview collected data in an interactive table.
- Export datasets to CSV or XLSX for further analysis.
- Copy the full dataset for downstream research workflows.
- Support Vietnamese and English UI labels.

## Use Cases

- Market research for e-commerce products and categories.
- Customer review mining for digital marketing strategy.
- Product positioning and competitor analysis.
- Demand signal discovery across product variants.
- Feedback theme analysis for campaign planning.
- Lightweight internal research automation for marketing teams.

## Tech Stack

- Chrome Extension Manifest V3
- JavaScript
- HTML/CSS
- jQuery
- Handsontable
- PapaParse
- SheetJS / XLSX
- Bootstrap

## Project Structure

```text
.
├── manifest.json        # Chrome Extension configuration
├── background.js        # Extension background service worker
├── onload.js            # Content script for page data detection and collection
├── onload.css           # Content script page overlay styles
├── popup.html           # Extension popup interface
├── popup.js             # Popup UI, analytics, filters, and export workflow
├── popup.css            # Popup dashboard styling
├── js/                  # Bundled third-party JavaScript libraries
├── css/                 # Bundled third-party CSS libraries
├── fonts/               # Bootstrap glyphicons font assets
└── EcomPulse*.png       # Extension icon assets
```

## Disclaimer

EcomPulse is an internal/portfolio research workflow built for structured review collection, market insight exploration, and digital marketing automation experiments. It is intended for responsible research use and should be used in accordance with the terms and policies of the websites being analyzed.
