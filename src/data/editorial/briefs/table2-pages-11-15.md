=== 11. rule-of-72-calculator ===
Title: Rule of 72, 114 & 144 Doubling Time Calculator
Category: finance
Formula: Rule of 72 ≈ 72 / r   |   Exact t = ln(k) / ln(1 + r)
Inputs (label | default | min | max | step | unit | options):
  - Annual Compound Rate | 8 | 0.01 | 200 | 0.1 | % | none
  - Starting Investment | 10000 | 0 | 1000000000000 | 500 | none | none
  - Target Multiple | 2 | none | none | none | none | 2 (2× (Double — Rule of 72)); 3 (3× (Triple — Rule of 114)); 4 (4× (Quadruple — Rule of 144))
Outputs at defaults:
  - Exact Time to 2× Money = 9.01 years
  - Rule of 72 Estimate = 9 yrs
  - Continuous Compounding Time = 8.66 yrs
  - Target Portfolio Value = 20,000.00 USD
  - Approximation Variance = -0.01 yrs
References:
  - Rule of 72 — Wikipedia: https://en.wikipedia.org/wiki/Rule_of_72
  - Asset Allocation & Investing Basics | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/diversification
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Annual Compound Rate @ 1.5x (12): Exact Time to 2× Money = 6.12 years | Rule of 72 Estimate = 6 yrs ; Continuous Compounding Time = 5.78 yrs
  - Annual Compound Rate @ 0.5x (4): Exact Time to 2× Money = 17.67 years | Rule of 72 Estimate = 18 yrs ; Continuous Compounding Time = 17.33 yrs
  - Starting Investment @ 1.5x (15000): Exact Time to 2× Money = 9.01 years | Rule of 72 Estimate = 9 yrs ; Continuous Compounding Time = 8.66 yrs
  - Starting Investment @ 0.5x (5000): Exact Time to 2× Money = 9.01 years | Rule of 72 Estimate = 9 yrs ; Continuous Compounding Time = 8.66 yrs

=== 12. apy-to-apr-calculator ===
Title: APY to APR & Effective Rate Converter
Category: finance
Formula: APY = (1 + APR / n)^n − 1   |   APR = n × ((1 + APY)^(1/n) − 1)
Inputs (label | default | min | max | step | unit | options):
  - Conversion Mode | apr_to_apy | none | none | none | none | apr_to_apy (Nominal APR → Effective APY); apy_to_apr (Effective APY → Nominal APR)
  - Input Interest Rate | 6 | 0 | 200 | 0.05 | % | none
  - Compounding Frequency | 12 | none | none | none | none | 365 (Daily (365)); 12 (Monthly (12)); 4 (Quarterly (4)); 2 (Semiannual (2)); continuous (Continuous)
Outputs at defaults:
  - Effective Annual Yield (APY) = 6.1678 %
  - Compounding Spread = 0.1678%
  - Monthly Nominal Rate = 0.5%
  - Growth on 10,000 USD / yr = 616.78 USD
References:
  - Credit Cards — CFPB: https://www.consumerfinance.gov/consumer-tools/credit-cards/
  - Deposit Insurance | FDIC.gov: https://www.fdic.gov/resources/deposit-insurance/
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Input Interest Rate @ 1.5x (9): Effective Annual Yield (APY) = 9.3807 % | Compounding Spread = 0.3807% ; Monthly Nominal Rate = 0.75%
  - Input Interest Rate @ 0.5x (3): Effective Annual Yield (APY) = 3.0416 % | Compounding Spread = 0.0416% ; Monthly Nominal Rate = 0.25%

=== 13. dividend-yield-payout-calculator ===
Title: Dividend Yield & Payout Ratio Calculator
Category: finance
Formula: Yield = Annual Dividend / Share Price   |   Payout Ratio = DPS / EPS
Inputs (label | default | min | max | step | unit | options):
  - Current Share Price | 120 | 0.01 | 1000000000 | 0.5 | none | none
  - Dividend Per Payment | 1.05 | 0 | 1000000 | 0.01 | none | none
  - Payment Frequency | 4 | none | none | none | none | 4 (Quarterly (4/yr)); 12 (Monthly (12/yr)); 2 (Semiannual (2/yr)); 1 (Annual (1/yr))
  - Shares Owned | 250 | 0 | 1000000000 | 1 | none | none
  - Trailing / Forward EPS | 7.5 | 0 | 1000000 | 0.1 | none | none
Outputs at defaults:
  - Annualized Dividend Yield = 3.5 %
  - Annual Dividend / Share = 4.20 USD
  - Annual Portfolio Income = 1,050.00 USD
  - Monthly Avg Income = 87.50 USD
  - Earnings Payout Ratio = 56% (1.79× cover)
References:
  - Capital Gains — Investor.gov Glossary: https://www.investor.gov/introduction-investing/investing-basics/glossary/capital-gains
  - Dividends | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/dividends
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Current Share Price @ 1.5x (180): Annualized Dividend Yield = 2.33 % | Annual Dividend / Share = 4.20 USD ; Annual Portfolio Income = 1,050.00 USD
  - Current Share Price @ 0.5x (60): Annualized Dividend Yield = 7 % | Annual Dividend / Share = 4.20 USD ; Annual Portfolio Income = 1,050.00 USD
  - Dividend Per Payment @ 1.5x (1.575): Annualized Dividend Yield = 5.25 % | Annual Dividend / Share = 6.30 USD ; Annual Portfolio Income = 1,575.00 USD
  - Dividend Per Payment @ 0.5x (0.525): Annualized Dividend Yield = 1.75 % | Annual Dividend / Share = 2.10 USD ; Annual Portfolio Income = 525.00 USD
  - Shares Owned @ 1.5x (375): Annualized Dividend Yield = 3.5 % | Annual Dividend / Share = 4.20 USD ; Annual Portfolio Income = 1,575.00 USD
  - Shares Owned @ 0.5x (125): Annualized Dividend Yield = 3.5 % | Annual Dividend / Share = 4.20 USD ; Annual Portfolio Income = 525.00 USD
  - Trailing / Forward EPS @ 1.5x (11.25): Annualized Dividend Yield = 3.5 % | Annual Dividend / Share = 4.20 USD ; Annual Portfolio Income = 1,050.00 USD
  - Trailing / Forward EPS @ 0.5x (3.75): Annualized Dividend Yield = 3.5 % | Annual Dividend / Share = 4.20 USD ; Annual Portfolio Income = 1,050.00 USD

=== 14. stock-options-intrinsic-value-calculator ===
Title: Stock Options Intrinsic Value & Breakeven Calculator
Category: finance
Formula: Call Intrinsic = max(0, S − K)   |   Put Intrinsic = max(0, K − S)
Inputs (label | default | min | max | step | unit | options):
  - Option Type | call | none | none | none | none | call (Call Option); put (Put Option)
  - Underlying Stock Price (S) | 158 | 0.01 | 1000000000 | 0.5 | none | none
  - Strike Price (K) | 150 | 0.01 | 1000000000 | 0.5 | none | none
  - Option Market Premium (per share) | 11.4 | 0 | 1000000 | 0.05 | none | none
  - Number of Contracts (100 sh/contract) | 2 | 1 | 100000 | 1 | none | none
Outputs at defaults:
  - Intrinsic Value Per Share = 8 USD / share
  - Extrinsic (Time) Value = 3.40 USD / sh
  - Expiration Breakeven = 161.40 USD
  - Moneyness Status = In the Money (ITM)
  - Total Contract Cost = 2,280.00 USD
References:
  - Black–Scholes Model — Wikipedia: https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_model
  - Options | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/options
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Underlying Stock Price (S) @ 1.5x (237): Intrinsic Value Per Share = 87 USD / share | Extrinsic (Time) Value = -75.60 USD / sh ; Expiration Breakeven = 161.40 USD
  - Underlying Stock Price (S) @ 0.5x (79): Intrinsic Value Per Share = 0 USD / share | Extrinsic (Time) Value = 11.40 USD / sh ; Expiration Breakeven = 161.40 USD
  - Strike Price (K) @ 1.5x (225): Intrinsic Value Per Share = 0 USD / share | Extrinsic (Time) Value = 11.40 USD / sh ; Expiration Breakeven = 236.40 USD
  - Strike Price (K) @ 0.5x (75): Intrinsic Value Per Share = 83 USD / share | Extrinsic (Time) Value = -71.60 USD / sh ; Expiration Breakeven = 86.40 USD
  - Option Market Premium (per share) @ 1.5x (17.1): Intrinsic Value Per Share = 8 USD / share | Extrinsic (Time) Value = 9.10 USD / sh ; Expiration Breakeven = 167.10 USD
  - Option Market Premium (per share) @ 0.5x (5.7): Intrinsic Value Per Share = 8 USD / share | Extrinsic (Time) Value = -2.30 USD / sh ; Expiration Breakeven = 155.70 USD
  - Number of Contracts (100 sh/contract) @ 1.5x (3): Intrinsic Value Per Share = 8 USD / share | Extrinsic (Time) Value = 3.40 USD / sh ; Expiration Breakeven = 161.40 USD
  - Number of Contracts (100 sh/contract) @ 0.5x (1): Intrinsic Value Per Share = 8 USD / share | Extrinsic (Time) Value = 3.40 USD / sh ; Expiration Breakeven = 161.40 USD

=== 15. covered-call-yield-calculator ===
Title: Covered Call Yield & Max Return Calculator
Category: finance
Formula: Static Return = Premium / (Stock − Premium)   |   If-Called = (K − Stock + Premium) / (Stock − Premium)
Inputs (label | default | min | max | step | unit | options):
  - Stock Purchase Price | 96 | 0.01 | 1000000000 | 0.5 | none | none
  - Call Strike Price | 100 | 0.01 | 1000000000 | 0.5 | none | none
  - Call Premium Received | 2.8 | 0 | 1000000 | 0.05 | none | none
  - Days to Expiration (DTE) | 30 | 1 | 1095 | 1 | days | none
  - Contracts (100 shares each) | 1 | 1 | 10000 | 1 | none | none
Outputs at defaults:
  - Annualized Static Return = 36.55 % annualized
  - Static Return (Unassigned) = 3% (280.00 USD)
  - Max Return (If Called) = 7.3% (680.00 USD)
  - Breakeven Price = 93.20 USD
  - Downside Buffer = 2.92%
References:
  - Yield to Maturity — Wikipedia: https://en.wikipedia.org/wiki/Yield_to_maturity
  - Bonds — FAQs | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Stock Purchase Price @ 1.5x (144): Annualized Static Return = 24.13 % annualized | Static Return (Unassigned) = 1.98% (280.00 USD) ; Max Return (If Called) = -29.18% (-4,120.00 USD)
  - Stock Purchase Price @ 0.5x (48): Annualized Static Return = 75.37 % annualized | Static Return (Unassigned) = 6.19% (280.00 USD) ; Max Return (If Called) = 121.24% (5,480.00 USD)
  - Call Strike Price @ 1.5x (150): Annualized Static Return = 36.55 % annualized | Static Return (Unassigned) = 3% (280.00 USD) ; Max Return (If Called) = 60.94% (5,680.00 USD)
  - Call Strike Price @ 0.5x (50): Annualized Static Return = 36.55 % annualized | Static Return (Unassigned) = 3% (280.00 USD) ; Max Return (If Called) = -46.35% (-4,320.00 USD)
  - Call Premium Received @ 1.5x (4.2): Annualized Static Return = 55.66 % annualized | Static Return (Unassigned) = 4.58% (420.00 USD) ; Max Return (If Called) = 8.93% (820.00 USD)
  - Call Premium Received @ 0.5x (1.4): Annualized Static Return = 18.01 % annualized | Static Return (Unassigned) = 1.48% (140.00 USD) ; Max Return (If Called) = 5.71% (540.00 USD)
  - Days to Expiration (DTE) @ 1.5x (45): Annualized Static Return = 24.37 % annualized | Static Return (Unassigned) = 3% (280.00 USD) ; Max Return (If Called) = 7.3% (680.00 USD)
  - Days to Expiration (DTE) @ 0.5x (15): Annualized Static Return = 73.1 % annualized | Static Return (Unassigned) = 3% (280.00 USD) ; Max Return (If Called) = 7.3% (680.00 USD)
  - Contracts (100 shares each) @ 1.5x (1.5): SKIPPED (non-integer for step=1)
  - Contracts (100 shares each) @ 0.5x (0.5): SKIPPED (out of valid bounds [1, 10000])
