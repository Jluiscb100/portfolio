---
title: "Financial Model Builder"
summary: "Enter your assumptions and get a linked three-statement model, with scenarios, an Excel file with live formulas and a PDF report."
question: "With your assumptions, what do the three financial statements look like, year by year?"
domain: modeling
status: live
audience: both
tools: [python, excel, streamlit]
appUrl: "https://financial-model-builder.streamlit.app/"
appNote: "Best on a computer. On a phone, it is for viewing only."
dataNote: "You enter your own assumptions. The figures in the examples are illustrative and have no source. No employer data is used. The app has no accounts and no database: to keep your work, download the model file."
disclaimer: "This is an educational tool. It is not investment, financial, tax or accounting advice, and it does not consider your particular situation. A projection shows what the assumptions produce, not what is expected to happen."
cover: "/images/projects/financial-model-builder/cover.webp"
coverAlt: "The Financial Model Builder with the coffee chain example: the forecast checks, the sentences that read the result and the first metrics by year."
screenshots:
  - image: "/images/projects/financial-model-builder/summary.webp"
    alt: "The Summary tab with the coffee chain example: the forecast checks, the sentences that read the result, the metrics by year, the three cases side by side and the charts."
    caption: "The coffee chain example on one page."
  - image: "/images/projects/financial-model-builder/income-statement.webp"
    alt: "The income statement of the example, from 2024 to 2031, with a dotted line between the history and the forecast."
    caption: "The income statement: three years of history and five projected."
  - image: "/images/projects/financial-model-builder/balance-sheet.webp"
    alt: "The balance sheet of the example, from 2024 to 2031. Its last row, assets less liabilities and equity, is zero every year."
    caption: "The balance sheet, with its check on the last row."
  - image: "/images/projects/financial-model-builder/cash-flow-statement.webp"
    alt: "The cash flow statement of the example, from 2024 to 2031: operating, investing and financing activities, and the change in cash."
    caption: "The cash flow statement, down to the change in cash."
  - image: "/images/projects/financial-model-builder/scenarios.webp"
    alt: "The Scenarios tab: cost inflation, cups sold growth and price per cup, each with a row for the Base, Best and Worst cases and the row the model is using."
    caption: "Three assumptions, each with a base, a best and a worst case."
  - image: "/images/projects/financial-model-builder/excel.webp"
    alt: "The downloaded workbook open in Excel, on the income statement sheet. The 2031 depreciation cell is selected, and the formula bar shows that it reads the Fixed assets sheet."
    caption: "The downloaded Excel file: the selected cell is a formula, not a typed number."
date: 2026-11-28
updated: 2026-12-30
---

## How it works

Think of three connected gears. Turn one and the other two have to move. The income statement, the balance sheet and the cash flow statement work the same way: change one assumption about sales, and profit, cash and the balance sheet have to follow.

You start from one of three examples (a coffee chain, a gym chain or a subscription software company), from a blank model or from a file you saved. Then you choose how each line behaves.

- **Revenue:** volume and price, market share, installed capacity, customers with churn, a growth rate or direct entry.
- **Costs:** per unit, a percentage of revenue, a fixed amount, per unit of capacity or pre-opening.

The app projects 5 to 10 years, with up to 3 years of history. Each rule is written once and used twice: Python calculates it on screen, and Excel receives it as a live formula. The tests recalculate the example workbooks and compare every row with the app.

## What it shows

You see the three statements, the scenarios and the checks that tell you if the model holds together. You can trace a number back to where it comes from. If going on would give a wrong number, the app stops and says why. While something is missing, a list tells you what it is and takes you there.

You can take the model with you in two ways. The Excel file keeps its formulas, with every schedule on one sheet or each on its own. The PDF report comes with the number color code or all in black.

## Limits

The model works by year, so a cash shortfall inside a year does not show. It is built for non-financial companies: banks and insurers need a different structure. It leaves out non-controlling interests and investments in associates. The methodology inside the app lists the rest.
