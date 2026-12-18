# Table-2 Calculator Briefs: Pages 11–20

## 11. Rule of 72, 114 & 144 Doubling Time Calculator (`rule-of-72-calculator`)
- Title: Rule of 72, 114 & 144 Doubling Time Calculator
- Category: finance
- Formula: Rule of 72 ≈ 72 / r   |   Exact t = ln(k) / ln(1 + r)
- Inputs:
  - annualRate (Annual Compound Rate): default=8, min=0.01, max=200, step=0.1, unit=%
  - startingAmount (Starting Investment): default=10000, min=0, max=1000000000000, step=500, unit=none
  - targetMultiple (Target Multiple): type=select, default=2, options=[2 ("2× (Double — Rule of 72)"), 3 ("3× (Triple — Rule of 114)"), 4 ("4× (Quadruple — Rule of 144)")]
- Outputs at Defaults:
  - Primary: Exact Time to 2× Money = 9.01 years
  - Secondary: Rule of 72 Estimate: 9 yrs | Continuous Compounding Time: 8.66 yrs | Target Portfolio Value: $20,000.00 | Approximation Variance: -0.01 yrs
- References:
  - Rule of 72 — Wikipedia (Wikipedia): https://en.wikipedia.org/wiki/Rule_of_72
  - Asset Allocation & Investing Basics | Investor.gov (U.S. Securities and Exchange Commission (SEC)): https://www.investor.gov/introduction-investing/investing-basics/glossary/diversification
- Current FAQs:
  - Q1: How is Rule of 72, 114 & 144 Doubling Time calculated?
    A1: The Rule of 72, 114 & 144 Doubling Time Calculator applies the formula Rule of 72 ≈ 72 / r   |   Exact t = ln(k) / ln(1 + r). It uses Annual Compound Rate, Starting Investment, and Target Multiple as inputs to calculate Exact Time to 2× Money. Alongside Exact Time to 2× Money, the Rule of 72, 114 & 144 Doubling Time Calculator also reports Rule of 72 Estimate, Continuous Compounding Time and Target Portfolio Value.
  - Q2: What result does this calculator give with the default inputs?
    A2: With the default inputs (Annual Compound Rate = 8%, Starting Investment = $10,000, Target Multiple = 2× (Double — Rule of 72)), the Rule of 72, 114 & 144 Doubling Time Calculator computes a computed Time to 2× Money of 9.01 years. For those same Rule of 72, 114 & 144 Doubling Time defaults, the secondary outputs are Rule of 72 Estimate: 9 yrs; Continuous Compounding Time: 8.66 yrs.
  - Q3: What happens if Annual Compound Rate is changed to 10%?
    A3: Changing Annual Compound Rate from 8% to 10% while holding the other Rule of 72, 114 & 144 Doubling Time inputs at their defaults updates computed Time to 2× Money from 9.01 years to 7.27 years. Verify that Annual Compound Rate is entered in the displayed unit before comparing the updated computed Time to 2× Money with external figures.
- Sensitivity (Each numeric input at 1.5x and 0.5x):
  - annualRate @ 1.5x (12): Primary=6.12 years | Rule of 72 Estimate: 6 yrs | Continuous Compounding Time: 5.78 yrs | Target Portfolio Value: $20,000.00 | Approximation Variance: -0.12 yrs
  - annualRate @ 0.5x (4): Primary=17.67 years | Rule of 72 Estimate: 18 yrs | Continuous Compounding Time: 17.33 yrs | Target Portfolio Value: $20,000.00 | Approximation Variance: 0.33 yrs
  - startingAmount @ 1.5x (15000): Primary=9.01 years | Rule of 72 Estimate: 9 yrs | Continuous Compounding Time: 8.66 yrs | Target Portfolio Value: $30,000.00 | Approximation Variance: -0.01 yrs
  - startingAmount @ 0.5x (5000): Primary=9.01 years | Rule of 72 Estimate: 9 yrs | Continuous Compounding Time: 8.66 yrs | Target Portfolio Value: $10,000.00 | Approximation Variance: -0.01 yrs

## 12. APY to APR & Effective Rate Converter (`apy-to-apr-calculator`)
- Title: APY to APR & Effective Rate Converter
- Category: finance
- Formula: APY = (1 + APR / n)^n − 1   |   APR = n × ((1 + APY)^(1/n) − 1)
- Inputs:
  - direction (Conversion Mode): type=select, default=apr_to_apy, options=[apr_to_apy ("Nominal APR → Effective APY"), apy_to_apr ("Effective APY → Nominal APR")]
  - ratePct (Input Interest Rate): default=6, min=0, max=200, step=0.05, unit=%
  - compounding (Compounding Frequency): type=select, default=12, options=[365 ("Daily (365)"), 12 ("Monthly (12)"), 4 ("Quarterly (4)"), 2 ("Semiannual (2)"), continuous ("Continuous")]
- Outputs at Defaults:
  - Primary: Effective Annual Yield (APY) = 6.1678 %
  - Secondary: Compounding Spread: 0.1678% | Monthly Nominal Rate: 0.5% | Growth on $10,000 / yr: $616.78
- References:
  - Credit Cards — CFPB (Consumer Financial Protection Bureau): https://www.consumerfinance.gov/consumer-tools/credit-cards/
  - Deposit Insurance | FDIC.gov (Federal Deposit Insurance Corporation (FDIC)): https://www.fdic.gov/resources/deposit-insurance/
- Current FAQs:
  - Q1: How does the APY to APR & Effective Rate Converter convert units?
    A1: The APY to APR & Effective Rate Converter applies the formula APY = (1 + APR / n)^n − 1; APR = n × ((1 + APY)^(1/n) − 1). It takes Conversion Mode, Input Interest Rate, Compounding Frequency as inputs and returns Effective Annual Yield (APY) as the primary output. Alongside Effective Annual Yield (APY), the APY to APR & Effective Rate Converter also reports Compounding Spread and Monthly Nominal Rate.
  - Q2: What result does this calculator give with the default inputs?
    A2: With the default inputs (Conversion Mode = Nominal APR → Effective APY, Input Interest Rate = 6%, Compounding Frequency = Monthly (12)), the APY to APR & Effective Rate Converter computes the Effective Annual Yield (APY) of 6.1678%. For those same APY to APR & Effective Rate defaults, the secondary outputs are Compounding Spread: 0.1678%; Monthly Nominal Rate: 0.5%.
  - Q3: Why is my result different from another calculator?
    A3: Savings and investment calculators differ depending on compounding frequency and whether cash flows occur at month-end or month-start; the APY to APR & Effective Rate Converter applies Compounding Frequency (Monthly (12)). Matching compounding frequency aligns Effective Annual Yield (APY) across tools.
- Sensitivity (Each numeric input at 1.5x and 0.5x):
  - ratePct @ 1.5x (9): Primary=9.3807 % | Compounding Spread: 0.3807% | Monthly Nominal Rate: 0.75% | Growth on $10,000 / yr: $938.07
  - ratePct @ 0.5x (3): Primary=3.0416 % | Compounding Spread: 0.0416% | Monthly Nominal Rate: 0.25% | Growth on $10,000 / yr: $304.16

## 13. Dividend Yield & Payout Ratio Calculator (`dividend-yield-payout-calculator`)
- Title: Dividend Yield & Payout Ratio Calculator
- Category: finance
- Formula: Yield = Annual Dividend / Share Price   |   Payout Ratio = DPS / EPS
- Inputs:
  - sharePrice (Current Share Price): default=120, min=0.01, max=1000000000, step=0.5, unit=none
  - dividendPerPayment (Dividend Per Payment): default=1.05, min=0, max=1000000, step=0.01, unit=none
  - paymentsPerYear (Payment Frequency): type=select, default=4, options=[4 ("Quarterly (4/yr)"), 12 ("Monthly (12/yr)"), 2 ("Semiannual (2/yr)"), 1 ("Annual (1/yr)")]
  - sharesOwned (Shares Owned): default=250, min=0, max=1000000000, step=1, unit=none
  - eps (Trailing / Forward EPS): default=7.5, min=0, max=1000000, step=0.1, unit=none
- Outputs at Defaults:
  - Primary: Annualized Dividend Yield = 3.5 %
  - Secondary: Annual Dividend / Share: $4.20 | Annual Portfolio Income: $1,050.00 | Monthly Avg Income: $87.50 | Earnings Payout Ratio: 56% (1.79× cover)
- References:
  - Capital Gains — Investor.gov Glossary (U.S. Securities and Exchange Commission (SEC)): https://www.investor.gov/introduction-investing/investing-basics/glossary/capital-gains
  - Dividends | Investor.gov (U.S. Securities and Exchange Commission (SEC)): https://www.investor.gov/introduction-investing/investing-basics/glossary/dividends
- Current FAQs:
  - Q1: How is Dividend Yield & Payout Ratio calculated?
    A1: The Dividend Yield & Payout Ratio Calculator applies the formula Yield = Annual Dividend / Share Price   |   Payout Ratio = DPS / EPS. It uses Current Share Price, Dividend Per Payment, Payment Frequency, Shares Owned, and Trailing / Forward EPS as inputs to calculate Annualized Dividend Yield. Alongside Annualized Dividend Yield, the Dividend Yield & Payout Ratio Calculator also reports Annual Dividend / Share, Annual Portfolio Income and Monthly Avg Income.
  - Q2: What result does this calculator give with the default inputs?
    A2: With the default inputs (Current Share Price = $120, Dividend Per Payment = $1.05, Payment Frequency = Quarterly (4/yr), Shares Owned = 250, Trailing / Forward EPS = $7.5), the Dividend Yield & Payout Ratio Calculator computes the Annualized Dividend Yield of 3.5%. For those same Dividend Yield & Payout Ratio defaults, the secondary outputs are Annual Dividend / Share: $4.20; Annual Portfolio Income: $1,050.00.
  - Q3: What are the valid input limits for this calculator?
    A3: The Dividend Yield & Payout Ratio Calculator validates Current Share Price (0.01 to 1000000000), Dividend Per Payment (0 to 1000000), Payment Frequency (4 preset options), Shares Owned (0 to 1000000000), Trailing / Forward EPS (0 to 1000000) before computing Annualized Dividend Yield. Values outside those ranges, invalid divisors such as zero for Trailing / Forward EPS, or mismatched input units trigger a validation error instead of a Annualized Dividend Yield output. Figures computed by the Dividend Yield & Payout Ratio Calculator follow the displayed formula directly and do not include unmodeled external fees, transaction costs, or local tax rules.
- Sensitivity (Each numeric input at 1.5x and 0.5x):
  - sharePrice @ 1.5x (180): Primary=2.33 % | Annual Dividend / Share: $4.20 | Annual Portfolio Income: $1,050.00 | Monthly Avg Income: $87.50 | Earnings Payout Ratio: 56% (1.79× cover)
  - sharePrice @ 0.5x (60): Primary=7 % | Annual Dividend / Share: $4.20 | Annual Portfolio Income: $1,050.00 | Monthly Avg Income: $87.50 | Earnings Payout Ratio: 56% (1.79× cover)
  - dividendPerPayment @ 1.5x (1.575): Primary=5.25 % | Annual Dividend / Share: $6.30 | Annual Portfolio Income: $1,575.00 | Monthly Avg Income: $131.25 | Earnings Payout Ratio: 84% (1.19× cover)
  - dividendPerPayment @ 0.5x (0.525): Primary=1.75 % | Annual Dividend / Share: $2.10 | Annual Portfolio Income: $525.00 | Monthly Avg Income: $43.75 | Earnings Payout Ratio: 28% (3.57× cover)
  - sharesOwned @ 1.5x (375): Primary=3.5 % | Annual Dividend / Share: $4.20 | Annual Portfolio Income: $1,575.00 | Monthly Avg Income: $131.25 | Earnings Payout Ratio: 56% (1.79× cover)
  - sharesOwned @ 0.5x (125): Primary=3.5 % | Annual Dividend / Share: $4.20 | Annual Portfolio Income: $525.00 | Monthly Avg Income: $43.75 | Earnings Payout Ratio: 56% (1.79× cover)
  - eps @ 1.5x (11.25): Primary=3.5 % | Annual Dividend / Share: $4.20 | Annual Portfolio Income: $1,050.00 | Monthly Avg Income: $87.50 | Earnings Payout Ratio: 37.3% (2.68× cover)
  - eps @ 0.5x (3.75): Primary=3.5 % | Annual Dividend / Share: $4.20 | Annual Portfolio Income: $1,050.00 | Monthly Avg Income: $87.50 | Earnings Payout Ratio: 112% (0.89× cover)

## 14. Stock Options Intrinsic Value & Breakeven Calculator (`stock-options-intrinsic-value-calculator`)
- Title: Stock Options Intrinsic Value & Breakeven Calculator
- Category: finance
- Formula: Call Intrinsic = max(0, S − K)   |   Put Intrinsic = max(0, K − S)
- Inputs:
  - optionType (Option Type): type=select, default=call, options=[call ("Call Option"), put ("Put Option")]
  - stockPrice (Underlying Stock Price (S)): default=158, min=0.01, max=1000000000, step=0.5, unit=none
  - strikePrice (Strike Price (K)): default=150, min=0.01, max=1000000000, step=0.5, unit=none
  - optionPremium (Option Market Premium (per share)): default=11.4, min=0, max=1000000, step=0.05, unit=none
  - contracts (Number of Contracts (100 sh/contract)): default=2, min=1, max=100000, step=1, unit=none
- Outputs at Defaults:
  - Primary: Intrinsic Value Per Share = 8 $ / share
  - Secondary: Extrinsic (Time) Value: $3.40 / sh | Expiration Breakeven: $161.40 | Moneyness Status: In the Money (ITM) | Total Contract Cost: $2,280.00
- References:
  - Black–Scholes Model — Wikipedia (Wikipedia): https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_model
  - Options | Investor.gov (U.S. Securities and Exchange Commission (SEC)): https://www.investor.gov/introduction-investing/investing-basics/glossary/options
- Current FAQs:
  - Q1: How is Stock Options Intrinsic Value & Breakeven calculated?
    A1: The Stock Options Intrinsic Value & Breakeven Calculator applies the formula Call Intrinsic = max(0, S − K)   |   Put Intrinsic = max(0, K − S). It uses Option Type, Underlying Stock Price (S), Strike Price (K), Option Market Premium (per share), and Number of Contracts (100 sh/contract) as inputs to calculate Intrinsic Value Per Share. Alongside Intrinsic Value Per Share, the Stock Options Intrinsic Value & Breakeven Calculator also reports Extrinsic (Time) Value, Expiration Breakeven and Moneyness Status.
  - Q2: What result does this calculator give with the default inputs?
    A2: With the default inputs (Option Type = Call Option, Underlying Stock Price (S) = $158, Strike Price (K) = $150, Option Market Premium (per share) = $11.4, Number of Contracts (100 sh/contract) = 2), the Stock Options Intrinsic Value & Breakeven Calculator computes the Intrinsic Value Per Share of 8 $ / share. For those same Stock Options Intrinsic Value & Breakeven defaults, the secondary outputs are Extrinsic (Time) Value: $3.40 / sh; Expiration Breakeven: $161.40.
  - Q3: What happens if Underlying Stock Price (S) is changed to $197.5?
    A3: Changing Underlying Stock Price (S) from $158 to $197.5 while holding the other Stock Options Intrinsic Value & Breakeven inputs at their defaults updates Intrinsic Value Per Share from 8 $ / share to 47.5 $ / share. Verify that Underlying Stock Price (S) is entered in the displayed unit before comparing the updated Intrinsic Value Per Share with external figures.
- Sensitivity (Each numeric input at 1.5x and 0.5x):
  - stockPrice @ 1.5x (237): Primary=87 $ / share | Extrinsic (Time) Value: $-75.60 / sh | Expiration Breakeven: $161.40 | Moneyness Status: In the Money (ITM) | Total Contract Cost: $2,280.00
  - stockPrice @ 0.5x (79): Primary=0 $ / share | Extrinsic (Time) Value: $11.40 / sh | Expiration Breakeven: $161.40 | Moneyness Status: Out of the Money (OTM) | Total Contract Cost: $2,280.00
  - strikePrice @ 1.5x (225): Primary=0 $ / share | Extrinsic (Time) Value: $11.40 / sh | Expiration Breakeven: $236.40 | Moneyness Status: Out of the Money (OTM) | Total Contract Cost: $2,280.00
  - strikePrice @ 0.5x (75): Primary=83 $ / share | Extrinsic (Time) Value: $-71.60 / sh | Expiration Breakeven: $86.40 | Moneyness Status: In the Money (ITM) | Total Contract Cost: $2,280.00
  - optionPremium @ 1.5x (17.1): Primary=8 $ / share | Extrinsic (Time) Value: $9.10 / sh | Expiration Breakeven: $167.10 | Moneyness Status: In the Money (ITM) | Total Contract Cost: $3,420.00
  - optionPremium @ 0.5x (5.7): Primary=8 $ / share | Extrinsic (Time) Value: $-2.30 / sh | Expiration Breakeven: $155.70 | Moneyness Status: In the Money (ITM) | Total Contract Cost: $1,140.00
  - contracts @ 1.5x (3): Primary=8 $ / share | Extrinsic (Time) Value: $3.40 / sh | Expiration Breakeven: $161.40 | Moneyness Status: In the Money (ITM) | Total Contract Cost: $3,420.00
  - contracts @ 0.5x (1): Primary=8 $ / share | Extrinsic (Time) Value: $3.40 / sh | Expiration Breakeven: $161.40 | Moneyness Status: In the Money (ITM) | Total Contract Cost: $1,140.00

## 15. Covered Call Yield & Max Return Calculator (`covered-call-yield-calculator`)
- Title: Covered Call Yield & Max Return Calculator
- Category: finance
- Formula: Static Return = Premium / (Stock − Premium)   |   If-Called = (K − Stock + Premium) / (Stock − Premium)
- Inputs:
  - stockPrice (Stock Purchase Price): default=96, min=0.01, max=1000000000, step=0.5, unit=none
  - strikePrice (Call Strike Price): default=100, min=0.01, max=1000000000, step=0.5, unit=none
  - callPremium (Call Premium Received): default=2.8, min=0, max=1000000, step=0.05, unit=none
  - daysToExpiry (Days to Expiration (DTE)): default=30, min=1, max=1095, step=1, unit=days
  - contracts (Contracts (100 shares each)): default=1, min=1, max=10000, step=1, unit=none
- Outputs at Defaults:
  - Primary: Annualized Static Return = 36.55 % annualized
  - Secondary: Static Return (Unassigned): 3% ($280.00) | Max Return (If Called): 7.3% ($680.00) | Breakeven Price: $93.20 | Downside Buffer: 2.92%
- References:
  - Yield to Maturity — Wikipedia (Wikipedia): https://en.wikipedia.org/wiki/Yield_to_maturity
  - Bonds — FAQs | Investor.gov (U.S. Securities and Exchange Commission (SEC)): https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds
- Current FAQs:
  - Q1: How is Covered Call Yield & Max Return calculated?
    A1: The Covered Call Yield & Max Return Calculator applies the formula Static Return = Premium / (Stock − Premium)   |   If-Called = (K − Stock + Premium) / (Stock − Premium). It uses Stock Purchase Price, Call Strike Price, Call Premium Received, Days to Expiration (DTE), and Contracts (100 shares each) as inputs to calculate Annualized Static Return. Alongside Annualized Static Return, the Covered Call Yield & Max Return Calculator also reports Static Return (Unassigned), Max Return (If Called) and Breakeven Price.
  - Q2: What result does this calculator give with the default inputs?
    A2: With the default inputs (Stock Purchase Price = $96, Call Strike Price = $100, Call Premium Received = $2.8, Days to Expiration (DTE) = 30 days, Contracts (100 shares each) = 1), the Covered Call Yield & Max Return Calculator computes the Annualized Static Return of 36.55% annualized. For those same Covered Call Yield & Max Return defaults, the secondary outputs are Static Return (Unassigned): 3% ($280.00); Max Return (If Called): 7.3% ($680.00).
  - Q3: What are the valid input limits for this calculator?
    A3: The Covered Call Yield & Max Return Calculator validates Stock Purchase Price (0.01 to 1000000000), Call Strike Price (0.01 to 1000000000), Call Premium Received (0 to 1000000), Days to Expiration (DTE) (1 days to 1095 days), Contracts (100 shares each) (1 to 10000) before computing Annualized Static Return. Supplying values outside the accepted bounds or mixing incompatible units causes the Covered Call Yield & Max Return Calculator to display a validation notice instead of Annualized Static Return. Figures computed by the Covered Call Yield & Max Return Calculator follow the displayed formula directly and do not include unmodeled external fees, transaction costs, or local tax rules.
- Sensitivity (Each numeric input at 1.5x and 0.5x):
  - stockPrice @ 1.5x (144): Primary=24.13 % annualized | Static Return (Unassigned): 1.98% ($280.00) | Max Return (If Called): -29.18% ($-4,120.00) | Breakeven Price: $141.20 | Downside Buffer: 1.94%
  - stockPrice @ 0.5x (48): Primary=75.37 % annualized | Static Return (Unassigned): 6.19% ($280.00) | Max Return (If Called): 121.24% ($5,480.00) | Breakeven Price: $45.20 | Downside Buffer: 5.83%
  - strikePrice @ 1.5x (150): Primary=36.55 % annualized | Static Return (Unassigned): 3% ($280.00) | Max Return (If Called): 60.94% ($5,680.00) | Breakeven Price: $93.20 | Downside Buffer: 2.92%
  - strikePrice @ 0.5x (50): Primary=36.55 % annualized | Static Return (Unassigned): 3% ($280.00) | Max Return (If Called): -46.35% ($-4,320.00) | Breakeven Price: $93.20 | Downside Buffer: 2.92%
  - callPremium @ 1.5x (4.2): Primary=55.66 % annualized | Static Return (Unassigned): 4.58% ($420.00) | Max Return (If Called): 8.93% ($820.00) | Breakeven Price: $91.80 | Downside Buffer: 4.38%
  - callPremium @ 0.5x (1.4): Primary=18.01 % annualized | Static Return (Unassigned): 1.48% ($140.00) | Max Return (If Called): 5.71% ($540.00) | Breakeven Price: $94.60 | Downside Buffer: 1.46%
  - daysToExpiry @ 1.5x (45): Primary=24.37 % annualized | Static Return (Unassigned): 3% ($280.00) | Max Return (If Called): 7.3% ($680.00) | Breakeven Price: $93.20 | Downside Buffer: 2.92%
  - daysToExpiry @ 0.5x (15): Primary=73.1 % annualized | Static Return (Unassigned): 3% ($280.00) | Max Return (If Called): 7.3% ($680.00) | Breakeven Price: $93.20 | Downside Buffer: 2.92%
  - contracts @ 1.5x (1.5): Primary=36.55 % annualized | Static Return (Unassigned): 3% ($420.00) | Max Return (If Called): 7.3% ($1,020.00) | Breakeven Price: $93.20 | Downside Buffer: 2.92%
  - contracts @ 0.5x (raw 0.5; below UI min 1): Primary=36.55 % annualized | Static Return (Unassigned): 3% ($140.00) | Max Return (If Called): 7.3% ($340.00) | Breakeven Price: $93.20 | Downside Buffer: 2.92% (at UI min=1: matches defaults)

## 16. Margin Call Price & Leverage Calculator (`margin-call-calculator`)
- Title: Margin Call Price & Leverage Calculator
- Category: finance
- Formula: Long Margin Call Price = Debt Per Share / (1 − Maintenance Margin)
- Inputs:
  - sharePrice (Current / Purchase Share Price): default=100, min=0.01, max=1000000000, step=1, unit=none
  - shares (Number of Shares): default=200, min=1, max=1000000000, step=10, unit=none
  - initialMarginPct (Initial Equity Margin): default=50, min=10, max=99, step=1, unit=%
  - maintenanceMarginPct (Broker Maintenance Margin): default=30, min=5, max=95, step=1, unit=%
- Outputs at Defaults:
  - Primary: Margin Call Trigger Price = 71.43 $ / share
  - Secondary: Borrowed Margin Loan: $10,000.00 | Initial Equity Put Up: $10,000.00 | Drop Before Margin Call: 28.57% | Leverage Ratio: 2×
- References:
  - Margin | Investor.gov (U.S. Securities and Exchange Commission (SEC)): https://www.investor.gov/introduction-investing/investing-basics/glossary/margin
  - Yield & Return Basics | Investor.gov (U.S. Securities and Exchange Commission (SEC)): https://www.investor.gov/introduction-investing/investing-basics/glossary/yield
- Current FAQs:
  - Q1: How is Margin Call Price & Leverage calculated?
    A1: The Margin Call Price & Leverage Calculator applies the formula Long Margin Call Price = Debt Per Share / (1 − Maintenance Margin). It uses Current / Purchase Share Price, Number of Shares, Initial Equity Margin, and Broker Maintenance Margin as inputs to calculate Margin Call Trigger Price. Alongside Margin Call Trigger Price, the Margin Call Price & Leverage Calculator also reports Borrowed Margin Loan, Initial Equity Put Up and Drop Before Margin Call.
  - Q2: What result does this calculator give with the default inputs?
    A2: With the default inputs (Current / Purchase Share Price = $100, Number of Shares = 200, Initial Equity Margin = 50%, Broker Maintenance Margin = 30%), the Margin Call Price & Leverage Calculator computes a Margin Call Trigger Price of 71.43 $ / share. For those same Margin Call Price & Leverage defaults, the secondary outputs are Borrowed Margin Loan: $10,000.00; Initial Equity Put Up: $10,000.00.
  - Q3: What are the valid input limits for this calculator?
    A3: The Margin Call Price & Leverage Calculator validates Current / Purchase Share Price (0.01 to 1000000000), Number of Shares (1 to 1000000000), Initial Equity Margin (10% to 99%), Broker Maintenance Margin (5% to 95%) before computing Margin Call Trigger Price. Supplying values outside the accepted bounds or mixing incompatible units causes the Margin Call Price & Leverage Calculator to display a validation notice instead of Margin Call Trigger Price. Figures computed by the Margin Call Price & Leverage Calculator follow the displayed formula directly and do not include unmodeled external fees, transaction costs, or local tax rules.
- Sensitivity (Each numeric input at 1.5x and 0.5x):
  - sharePrice @ 1.5x (150): Primary=107.14 $ / share | Borrowed Margin Loan: $15,000.00 | Initial Equity Put Up: $15,000.00 | Drop Before Margin Call: 28.57% | Leverage Ratio: 2×
  - sharePrice @ 0.5x (50): Primary=35.71 $ / share | Borrowed Margin Loan: $5,000.00 | Initial Equity Put Up: $5,000.00 | Drop Before Margin Call: 28.57% | Leverage Ratio: 2×
  - shares @ 1.5x (300): Primary=71.43 $ / share | Borrowed Margin Loan: $15,000.00 | Initial Equity Put Up: $15,000.00 | Drop Before Margin Call: 28.57% | Leverage Ratio: 2×
  - shares @ 0.5x (100): Primary=71.43 $ / share | Borrowed Margin Loan: $5,000.00 | Initial Equity Put Up: $5,000.00 | Drop Before Margin Call: 28.57% | Leverage Ratio: 2×
  - initialMarginPct @ 1.5x (75): Primary=35.71 $ / share | Borrowed Margin Loan: $5,000.00 | Initial Equity Put Up: $15,000.00 | Drop Before Margin Call: 64.29% | Leverage Ratio: 1.33×
  - initialMarginPct @ 0.5x (25): Primary=107.14 $ / share | Borrowed Margin Loan: $15,000.00 | Initial Equity Put Up: $5,000.00 | Drop Before Margin Call: -7.14% | Leverage Ratio: 4×
  - maintenanceMarginPct @ 1.5x (45): Primary=90.91 $ / share | Borrowed Margin Loan: $10,000.00 | Initial Equity Put Up: $10,000.00 | Drop Before Margin Call: 9.09% | Leverage Ratio: 2×
  - maintenanceMarginPct @ 0.5x (15): Primary=58.82 $ / share | Borrowed Margin Loan: $10,000.00 | Initial Equity Put Up: $10,000.00 | Drop Before Margin Call: 41.18% | Leverage Ratio: 2×

## 17. Portfolio Sharpe Ratio Calculator (`sharpe-ratio-calculator`)
- Title: Portfolio Sharpe Ratio Calculator
- Category: finance
- Formula: Sharpe = (Rp − Rf) / σp
- Inputs:
  - portfolioReturnPct (Portfolio Annual Return (Rp)): default=11.2, min=-100, max=500, step=0.1, unit=%
  - riskFreeRatePct (Risk-Free Rate (Rf)): default=4.1, min=-10, max=50, step=0.1, unit=%
  - stdDevPct (Portfolio Std Deviation (σp)): default=14.5, min=0.01, max=300, step=0.1, unit=%
- Outputs at Defaults:
  - Primary: Annualized Sharpe Ratio = 0.49 ratio
  - Secondary: Excess Return (Rp − Rf): 7.1% | Unit Return / Risk: 0.49% per 1% σ | Qualitative Grade: Sub-Optimal (<1.0)
- References:
  - Sharpe Ratio — Wikipedia (Wikipedia): https://en.wikipedia.org/wiki/Sharpe_ratio
  - Asset Allocation | Investor.gov (U.S. Securities and Exchange Commission (SEC)): https://www.investor.gov/introduction-investing/investing-basics/glossary/asset-allocation
- Current FAQs:
  - Q1: How is Portfolio Sharpe Ratio calculated?
    A1: The Portfolio Sharpe Ratio Calculator applies the formula Sharpe = (Rp − Rf) / σp. It uses Portfolio Annual Return (Rp), Risk-Free Rate (Rf), and Portfolio Std Deviation (σp) as inputs to calculate Annualized Sharpe Ratio. Alongside Annualized Sharpe Ratio, the Portfolio Sharpe Ratio Calculator also reports Excess Return (Rp − Rf), Unit Return / Risk and Qualitative Grade.
  - Q2: What result does this calculator give with the default inputs?
    A2: With the default inputs (Portfolio Annual Return (Rp) = 11.2%, Risk-Free Rate (Rf) = 4.1%, Portfolio Std Deviation (σp) = 14.5%), the Portfolio Sharpe Ratio Calculator computes the Annualized Sharpe Ratio of 0.49 ratio. For those same Portfolio Sharpe Ratio defaults, the secondary outputs are Excess Return (Rp − Rf): 7.1%; Unit Return / Risk: 0.49% per 1% σ.
  - Q3: What happens if Portfolio Annual Return (Rp) is changed to 14%?
    A3: Changing Portfolio Annual Return (Rp) from 11.2% to 14% while holding the other Portfolio Sharpe Ratio inputs at their defaults updates Annualized Sharpe Ratio from 0.49 ratio to 0.683 ratio. Verify that Portfolio Annual Return (Rp) is entered in the displayed unit before comparing the updated Annualized Sharpe Ratio with external figures.
- Sensitivity (Each numeric input at 1.5x and 0.5x):
  - portfolioReturnPct @ 1.5x (16.8): Primary=0.876 ratio | Excess Return (Rp − Rf): 12.7% | Unit Return / Risk: 0.88% per 1% σ | Qualitative Grade: Sub-Optimal (<1.0)
  - portfolioReturnPct @ 0.5x (5.6): Primary=0.103 ratio | Excess Return (Rp − Rf): 1.5% | Unit Return / Risk: 0.1% per 1% σ | Qualitative Grade: Sub-Optimal (<1.0)
  - riskFreeRatePct @ 1.5x (6.15): Primary=0.348 ratio | Excess Return (Rp − Rf): 5.05% | Unit Return / Risk: 0.35% per 1% σ | Qualitative Grade: Sub-Optimal (<1.0)
  - riskFreeRatePct @ 0.5x (2.05): Primary=0.631 ratio | Excess Return (Rp − Rf): 9.15% | Unit Return / Risk: 0.63% per 1% σ | Qualitative Grade: Sub-Optimal (<1.0)
  - stdDevPct @ 1.5x (21.75): Primary=0.326 ratio | Excess Return (Rp − Rf): 7.1% | Unit Return / Risk: 0.33% per 1% σ | Qualitative Grade: Sub-Optimal (<1.0)
  - stdDevPct @ 0.5x (7.25): Primary=0.979 ratio | Excess Return (Rp − Rf): 7.1% | Unit Return / Risk: 0.98% per 1% σ | Qualitative Grade: Sub-Optimal (<1.0)

## 18. Portfolio Sortino Ratio Calculator (`sortino-ratio-calculator`)
- Title: Portfolio Sortino Ratio Calculator
- Category: finance
- Formula: Sortino = (Rp − MAR) / σ_downside
- Inputs:
  - portfolioReturnPct (Portfolio Annual Return): default=12, min=-100, max=500, step=0.1, unit=%
  - marPct (Minimum Acceptable Return (MAR)): default=4, min=-20, max=100, step=0.1, unit=%
  - downsideDevPct (Downside Deviation (σd)): default=8.5, min=0.01, max=300, step=0.1, unit=%
- Outputs at Defaults:
  - Primary: Annualized Sortino Ratio = 0.941 ratio
  - Secondary: Excess Return Over MAR: 8% | Downside Risk Rating: Elevated Downside Risk
- References:
  - Sharpe Ratio — Wikipedia (Wikipedia): https://en.wikipedia.org/wiki/Sharpe_ratio
  - Asset Allocation | Investor.gov (U.S. Securities and Exchange Commission (SEC)): https://www.investor.gov/introduction-investing/investing-basics/glossary/asset-allocation
- Current FAQs:
  - Q1: How is Portfolio Sortino Ratio calculated?
    A1: The Portfolio Sortino Ratio Calculator applies the formula Sortino = (Rp − MAR) / σ_downside. It uses Portfolio Annual Return, Minimum Acceptable Return (MAR), and Downside Deviation (σd) as inputs to calculate Annualized Sortino Ratio. Alongside Annualized Sortino Ratio, the Portfolio Sortino Ratio Calculator also reports Excess Return Over MAR and Downside Risk Rating.
  - Q2: What result does this calculator give with the default inputs?
    A2: With the default inputs (Portfolio Annual Return = 12%, Minimum Acceptable Return (MAR) = 4%, Downside Deviation (σd) = 8.5%), the Portfolio Sortino Ratio Calculator computes the Annualized Sortino Ratio of 0.941 ratio. For those same Portfolio Sortino Ratio defaults, the secondary outputs are Excess Return Over MAR: 8%; Downside Risk Rating: Elevated Downside Risk.
  - Q3: What are the valid input limits for this calculator?
    A3: The Portfolio Sortino Ratio Calculator validates Portfolio Annual Return (-100% to 500%), Minimum Acceptable Return (MAR) (-20% to 100%), Downside Deviation (σd) (0.01% to 300%) before computing Annualized Sortino Ratio. Supplying values outside the accepted bounds or mixing incompatible units causes the Portfolio Sortino Ratio Calculator to display a validation notice instead of Annualized Sortino Ratio. Figures computed by the Portfolio Sortino Ratio Calculator follow the displayed formula directly and do not include unmodeled external fees, transaction costs, or local tax rules.
- Sensitivity (Each numeric input at 1.5x and 0.5x):
  - portfolioReturnPct @ 1.5x (18): Primary=1.647 ratio | Excess Return Over MAR: 14% | Downside Risk Rating: Healthy
  - portfolioReturnPct @ 0.5x (6): Primary=0.235 ratio | Excess Return Over MAR: 2% | Downside Risk Rating: Elevated Downside Risk
  - marPct @ 1.5x (6): Primary=0.706 ratio | Excess Return Over MAR: 6% | Downside Risk Rating: Elevated Downside Risk
  - marPct @ 0.5x (2): Primary=1.176 ratio | Excess Return Over MAR: 10% | Downside Risk Rating: Healthy
  - downsideDevPct @ 1.5x (12.75): Primary=0.627 ratio | Excess Return Over MAR: 8% | Downside Risk Rating: Elevated Downside Risk
  - downsideDevPct @ 0.5x (4.25): Primary=1.882 ratio | Excess Return Over MAR: 8% | Downside Risk Rating: Healthy

## 19. CAPM Expected Return Calculator (`capm-expected-return-calculator`)
- Title: CAPM Expected Return Calculator
- Category: finance
- Formula: E(Ri) = Rf + βi × (E(Rm) − Rf)
- Inputs:
  - riskFreePct (Risk-Free Rate (Rf)): default=4.2, min=-5, max=50, step=0.1, unit=%
  - beta (Asset Beta (β)): default=1.25, min=-5, max=10, step=0.05, unit=none
  - marketReturnPct (Expected Market Return E(Rm)): default=9.5, min=-50, max=100, step=0.1, unit=%
- Outputs at Defaults:
  - Primary: CAPM Expected Return E(Ri) = 10.82 %
  - Secondary: Equity Market Risk Premium: 5.3% | Asset Beta Risk Premium: 6.63% | Beta Posture: Aggressive (>1.0)
- References:
  - Sharpe Ratio — Wikipedia (Wikipedia): https://en.wikipedia.org/wiki/Sharpe_ratio
  - Asset Allocation | Investor.gov (U.S. Securities and Exchange Commission (SEC)): https://www.investor.gov/introduction-investing/investing-basics/glossary/asset-allocation
- Current FAQs:
  - Q1: How is CAPM Expected Return calculated?
    A1: The CAPM Expected Return Calculator applies the formula E(Ri) = Rf + βi × (E(Rm) − Rf). It uses Risk-Free Rate (Rf), Asset Beta (β), and Expected Market Return E(Rm) as inputs to calculate CAPM Expected Return E(Ri). Alongside CAPM Expected Return E(Ri), the CAPM Expected Return Calculator also reports Equity Market Risk Premium, Asset Beta Risk Premium and Beta Posture.
  - Q2: What result does this calculator give with the default inputs?
    A2: With the default inputs (Risk-Free Rate (Rf) = 4.2%, Asset Beta (β) = 1.25, Expected Market Return E(Rm) = 9.5%), the CAPM Expected Return Calculator computes a CAPM Expected Return E(Ri) of 10.82%. For those same CAPM Expected Return defaults, the secondary outputs are Equity Market Risk Premium: 5.3%; Asset Beta Risk Premium: 6.63%.
  - Q3: What are the valid input limits for this calculator?
    A3: The CAPM Expected Return Calculator validates Risk-Free Rate (Rf) (-5% to 50%), Asset Beta (β) (-5 to 10), Expected Market Return E(Rm) (-50% to 100%) before computing CAPM Expected Return E(Ri). Supplying values outside the accepted bounds or mixing incompatible units causes the CAPM Expected Return Calculator to display a validation notice instead of CAPM Expected Return E(Ri). Figures computed by the CAPM Expected Return Calculator follow the displayed formula directly and do not include unmodeled external fees, transaction costs, or local tax rules.
- Sensitivity (Each numeric input at 1.5x and 0.5x):
  - riskFreePct @ 1.5x (6.3): Primary=10.3 % | Equity Market Risk Premium: 3.2% | Asset Beta Risk Premium: 4% | Beta Posture: Aggressive (>1.0)
  - riskFreePct @ 0.5x (2.1): Primary=11.35 % | Equity Market Risk Premium: 7.4% | Asset Beta Risk Premium: 9.25% | Beta Posture: Aggressive (>1.0)
  - beta @ 1.5x (1.875): Primary=14.14 % | Equity Market Risk Premium: 5.3% | Asset Beta Risk Premium: 9.94% | Beta Posture: Aggressive (>1.0)
  - beta @ 0.5x (0.625): Primary=7.51 % | Equity Market Risk Premium: 5.3% | Asset Beta Risk Premium: 3.31% | Beta Posture: Defensive (<1.0)
  - marketReturnPct @ 1.5x (14.25): Primary=16.76 % | Equity Market Risk Premium: 10.05% | Asset Beta Risk Premium: 12.56% | Beta Posture: Aggressive (>1.0)
  - marketReturnPct @ 0.5x (4.75): Primary=4.89 % | Equity Market Risk Premium: 0.55% | Asset Beta Risk Premium: 0.69% | Beta Posture: Aggressive (>1.0)

## 20. Weighted Portfolio Beta Calculator (`portfolio-beta-calculator`)
- Title: Weighted Portfolio Beta Calculator
- Category: finance
- Formula: β_portfolio = Σ (w_i × β_i)
- Inputs:
  - v1 (Holding 1 Value (e.g., US Broad Equity)): default=50000, min=0, max=1000000000000, step=1000, unit=none
  - b1 (Holding 1 Beta): default=1, min=-5, max=10, step=0.05, unit=none
  - v2 (Holding 2 Value (e.g., Growth Tech)): default=30000, min=0, max=1000000000000, step=1000, unit=none
  - b2 (Holding 2 Beta): default=1.45, min=-5, max=10, step=0.05, unit=none
  - v3 (Holding 3 Value (e.g., Investment Grade Bonds)): default=20000, min=0, max=1000000000000, step=1000, unit=none
  - b3 (Holding 3 Beta): default=0.15, min=-5, max=10, step=0.05, unit=none
  - v4 (Holding 4 Value (Optional)): default=0, min=0, max=1000000000000, step=1000, unit=none
  - b4 (Holding 4 Beta): default=0.8, min=-5, max=10, step=0.05, unit=none
- Outputs at Defaults:
  - Primary: Weighted Portfolio Beta = 0.965 β
  - Secondary: Total Portfolio Value: $100,000.00 | Est. Impact of +10% Market Move: +9.65% | Beta Risk Profile: Near-Market Risk
- References:
  - Sharpe Ratio — Wikipedia (Wikipedia): https://en.wikipedia.org/wiki/Sharpe_ratio
  - Asset Allocation | Investor.gov (U.S. Securities and Exchange Commission (SEC)): https://www.investor.gov/introduction-investing/investing-basics/glossary/asset-allocation
- Current FAQs:
  - Q1: How is Weighted Portfolio Beta calculated?
    A1: The Weighted Portfolio Beta Calculator applies the formula β_portfolio = Σ (w_i × β_i). It uses Holding 1 Value (e.g., US Broad Equity), Holding 1 Beta, Holding 2 Value (e.g., Growth Tech), Holding 2 Beta, Holding 3 Value (e.g., Investment Grade Bonds), Holding 3 Beta, Holding 4 Value (Optional), and Holding 4 Beta as inputs to calculate Weighted Portfolio Beta. Alongside Weighted Portfolio Beta, the Weighted Portfolio Beta Calculator also reports Total Portfolio Value, Est. Impact of +10% Market Move and Beta Risk Profile.
  - Q2: What result does this calculator give with the default inputs?
    A2: With the default inputs (Holding 1 Value (e.g., US Broad Equity) = $50,000, Holding 1 Beta = 1, Holding 2 Value (e.g., Growth Tech) = $30,000, Holding 2 Beta = 1.45, Holding 3 Value (e.g., Investment Grade Bonds) = $20,000, Holding 3 Beta = 0.15, Holding 4 Value (Optional) = $0, Holding 4 Beta = 0.8), the Weighted Portfolio Beta Calculator computes a Weighted Portfolio Beta of 0.965 β. For those same Weighted Portfolio Beta defaults, the secondary outputs are Total Portfolio Value: $100,000.00; Est. Impact of +10% Market Move: +9.65%.
  - Q3: What happens if Holding 1 Value (e.g., US Broad Equity) is changed to $63,000?
    A3: Changing Holding 1 Value (e.g., US Broad Equity) from $50,000 to $63,000 while holding the other Weighted Portfolio Beta inputs at their defaults updates Weighted Portfolio Beta from 0.965 β to 0.969 β. Verify that Holding 1 Value (e.g., US Broad Equity) is entered in the displayed unit before comparing the updated Weighted Portfolio Beta with external figures.
- Sensitivity (Each numeric input at 1.5x and 0.5x):
  - v1 @ 1.5x (75000): Primary=0.972 β | Total Portfolio Value: $125,000.00 | Est. Impact of +10% Market Move: +9.72% | Beta Risk Profile: Near-Market Risk
  - v1 @ 0.5x (25000): Primary=0.953 β | Total Portfolio Value: $75,000.00 | Est. Impact of +10% Market Move: +9.53% | Beta Risk Profile: Near-Market Risk
  - b1 @ 1.5x (1.5): Primary=1.215 β | Total Portfolio Value: $100,000.00 | Est. Impact of +10% Market Move: +12.15% | Beta Risk Profile: High Systematic Sensitivity
  - b1 @ 0.5x (0.5): Primary=0.715 β | Total Portfolio Value: $100,000.00 | Est. Impact of +10% Market Move: +7.15% | Beta Risk Profile: Defensive
  - v2 @ 1.5x (45000): Primary=1.028 β | Total Portfolio Value: $115,000.00 | Est. Impact of +10% Market Move: +10.28% | Beta Risk Profile: Near-Market Risk
  - v2 @ 0.5x (15000): Primary=0.879 β | Total Portfolio Value: $85,000.00 | Est. Impact of +10% Market Move: +8.79% | Beta Risk Profile: Near-Market Risk
  - b2 @ 1.5x (2.175): Primary=1.182 β | Total Portfolio Value: $100,000.00 | Est. Impact of +10% Market Move: +11.82% | Beta Risk Profile: High Systematic Sensitivity
  - b2 @ 0.5x (0.725): Primary=0.748 β | Total Portfolio Value: $100,000.00 | Est. Impact of +10% Market Move: +7.48% | Beta Risk Profile: Defensive
  - v3 @ 1.5x (30000): Primary=0.891 β | Total Portfolio Value: $110,000.00 | Est. Impact of +10% Market Move: +8.91% | Beta Risk Profile: Near-Market Risk
  - v3 @ 0.5x (10000): Primary=1.056 β | Total Portfolio Value: $90,000.00 | Est. Impact of +10% Market Move: +10.56% | Beta Risk Profile: Near-Market Risk
  - b3 @ 1.5x (0.225): Primary=0.98 β | Total Portfolio Value: $100,000.00 | Est. Impact of +10% Market Move: +9.8% | Beta Risk Profile: Near-Market Risk
  - b3 @ 0.5x (0.075): Primary=0.95 β | Total Portfolio Value: $100,000.00 | Est. Impact of +10% Market Move: +9.5% | Beta Risk Profile: Near-Market Risk
  - v4 @ 1.5x (0): Primary=0.965 β | Total Portfolio Value: $100,000.00 | Est. Impact of +10% Market Move: +9.65% | Beta Risk Profile: Near-Market Risk
  - v4 @ 0.5x (0): Primary=0.965 β | Total Portfolio Value: $100,000.00 | Est. Impact of +10% Market Move: +9.65% | Beta Risk Profile: Near-Market Risk
  - b4 @ 1.5x (1.2): Primary=0.965 β | Total Portfolio Value: $100,000.00 | Est. Impact of +10% Market Move: +9.65% | Beta Risk Profile: Near-Market Risk
  - b4 @ 0.5x (0.4): Primary=0.965 β | Total Portfolio Value: $100,000.00 | Est. Impact of +10% Market Move: +9.65% | Beta Risk Profile: Near-Market Risk
