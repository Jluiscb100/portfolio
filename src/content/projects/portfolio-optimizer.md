---
title: "Portfolio Optimizer"
summary: "Pick a set of assets and compare five ways to build a portfolio from them, with the answer first and the math in plain sight."
question: "With the same assets, what does each way of building a portfolio tell you?"
domain: portfolio
status: live
audience: both
tools: [python, streamlit]
appUrl: "https://luiscruz-portfolio-optimizer.streamlit.app/"
repo: "portfolio-optimizer"
dataNote: "Prices are daily adjusted closes from Yahoo Finance, read through the open-source yfinance library. They may contain errors or delays. The example opens on a saved copy of its prices. No employer data is used."
disclaimer: "Educational content. Not investment advice, and it does not consider your particular situation. Any securities named are used only to illustrate the method."
cover: "/images/projects/portfolio-optimizer/cover.webp"
coverAlt: "The Portfolio Optimizer with its ready-made example: ten assets on the left, the sentence that reads the result, and the table that compares the five methods."
screenshots:
  - image: "/images/projects/portfolio-optimizer/comparison.webp"
    alt: "The ready-made example on the Comparison tab: the one-sentence answer, the comparison table and the efficient frontier with each method marked."
    caption: "The five methods side by side on the example."
  - image: "/images/projects/portfolio-optimizer/risk.webp"
    alt: "The Risk tab: how much of each portfolio’s risk comes from each asset."
    caption: "Where each portfolio’s risk comes from."
  - image: "/images/projects/portfolio-optimizer/returns.webp"
    alt: "The Returns tab: growth of 1 USD for each method over the period."
    caption: "Growth of 1 USD for each method over the period."
  - image: "/images/projects/portfolio-optimizer/phone.webp"
    alt: "The answer and the comparison table on a phone."
    caption: "The same answer on a phone."
date: 2026-11-28
updated: 2026-12-21
---

## How it works

Think of a recipe: the same ingredients in different proportions give a different dish. Here the ingredients are your assets, and the method decides the proportions.

You pick up to 30 stocks, ETFs or cryptocurrencies quoted in US dollars, and a period. The app builds five portfolios from them. No method is "the best one": each answers a different question.

- **Equal weight:** what if every asset gets the same share?
- **Minimum variance:** which mix has the smallest swings?
- **Maximum Sharpe:** which mix gave the most return for the risk it took?
- **Risk parity:** which mix makes every asset add the same amount of risk?
- **Inverse volatility:** what if calmer assets get a bigger share?

All five use the same price history, so the differences come from the method, not the data.

From daily prices, the app estimates each asset’s average return and how the assets move together. Minimum variance and maximum Sharpe are solved by an optimizer, long-only and fully invested, under the maximum weight per asset you set. Every figure on screen is computed by code, and the Methodology tab shows each formula and each assumption.

## What it shows

The five portfolios sit side by side, so you can see what each one gives and what it costs. A few sentences at the top read the result for you: which method earned the most above cash for the risk it took, and which mix was the steadiest. Below them, one table compares the five on return, volatility, Sharpe, concentration, and one-day VaR and CVaR.

Seven tabs go deeper: the efficient frontier with each method on it, the weights, where the risk comes from, the inputs, the data with CSV downloads, the growth of 1 USD with its deepest fall, and the methodology. Your selection lives in the page address, so a link opens the same view for someone else.

## Limits and next steps

The app describes the past. The portfolios are built and measured on the same period, so they show what would have worked then. They are not a forecast.

Fees, taxes and trading costs are left out, so a real portfolio would have earned less. Only assets that still trade today can be picked, which leaves out the companies that failed. Results can change a lot with the period you choose, above all for maximum Sharpe.

Next, I’m collecting feedback from its first users to decide what a second version should do.
