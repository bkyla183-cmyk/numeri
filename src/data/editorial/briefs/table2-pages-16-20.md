=== 16. margin-call-calculator ===
Title: Margin Call Price & Leverage Calculator
Category: finance
Formula: Long Margin Call Price = Debt Per Share / (1 − Maintenance Margin)
Inputs (label | default | min | max | step | unit | options):
  - Current / Purchase Share Price | 100 | 0.01 | 1000000000 | 1 | none | none
  - Number of Shares | 200 | 1 | 1000000000 | 10 | none | none
  - Initial Equity Margin | 50 | 10 | 99 | 1 | % | none
  - Broker Maintenance Margin | 30 | 5 | 95 | 1 | % | none
Outputs at defaults:
  - Margin Call Trigger Price = 71.43 USD / share
  - Borrowed Margin Loan = 10,000.00 USD
  - Initial Equity Put Up = 10,000.00 USD
  - Drop Before Margin Call = 28.57%
  - Leverage Ratio = 2×
References:
  - Margin | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/margin
  - Yield & Return Basics | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/yield
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Current / Purchase Share Price @ 1.5x (150): Margin Call Trigger Price = 107.14 USD / share | Borrowed Margin Loan = 15,000.00 USD ; Initial Equity Put Up = 15,000.00 USD
  - Current / Purchase Share Price @ 0.5x (50): Margin Call Trigger Price = 35.71 USD / share | Borrowed Margin Loan = 5,000.00 USD ; Initial Equity Put Up = 5,000.00 USD
  - Number of Shares @ 1.5x (300): Margin Call Trigger Price = 71.43 USD / share | Borrowed Margin Loan = 15,000.00 USD ; Initial Equity Put Up = 15,000.00 USD
  - Number of Shares @ 0.5x (100): Margin Call Trigger Price = 71.43 USD / share | Borrowed Margin Loan = 5,000.00 USD ; Initial Equity Put Up = 5,000.00 USD
  - Initial Equity Margin @ 1.5x (75): Margin Call Trigger Price = 35.71 USD / share | Borrowed Margin Loan = 5,000.00 USD ; Initial Equity Put Up = 15,000.00 USD
  - Initial Equity Margin @ 0.5x (25): Margin Call Trigger Price = 107.14 USD / share | Borrowed Margin Loan = 15,000.00 USD ; Initial Equity Put Up = 5,000.00 USD
  - Broker Maintenance Margin @ 1.5x (45): Margin Call Trigger Price = 90.91 USD / share | Borrowed Margin Loan = 10,000.00 USD ; Initial Equity Put Up = 10,000.00 USD
  - Broker Maintenance Margin @ 0.5x (15): Margin Call Trigger Price = 58.82 USD / share | Borrowed Margin Loan = 10,000.00 USD ; Initial Equity Put Up = 10,000.00 USD

=== 17. sharpe-ratio-calculator ===
Title: Portfolio Sharpe Ratio Calculator
Category: finance
Formula: Sharpe = (Rp − Rf) / σp
Inputs (label | default | min | max | step | unit | options):
  - Portfolio Annual Return (Rp) | 11.2 | -100 | 500 | 0.1 | % | none
  - Risk-Free Rate (Rf) | 4.1 | -10 | 50 | 0.1 | % | none
  - Portfolio Std Deviation (σp) | 14.5 | 0.01 | 300 | 0.1 | % | none
Outputs at defaults:
  - Annualized Sharpe Ratio = 0.49 ratio
  - Excess Return (Rp − Rf) = 7.1%
  - Unit Return / Risk = 0.49% per 1% σ
  - Qualitative Grade = Sub-Optimal (<1.0)
References:
  - Sharpe Ratio — Wikipedia: https://en.wikipedia.org/wiki/Sharpe_ratio
  - Asset Allocation | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/asset-allocation
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Portfolio Annual Return (Rp) @ 1.5x (16.8): Annualized Sharpe Ratio = 0.876 ratio | Excess Return (Rp − Rf) = 12.7% ; Unit Return / Risk = 0.88% per 1% σ
  - Portfolio Annual Return (Rp) @ 0.5x (5.6): Annualized Sharpe Ratio = 0.103 ratio | Excess Return (Rp − Rf) = 1.5% ; Unit Return / Risk = 0.1% per 1% σ
  - Risk-Free Rate (Rf) @ 1.5x (6.15): Annualized Sharpe Ratio = 0.348 ratio | Excess Return (Rp − Rf) = 5.05% ; Unit Return / Risk = 0.35% per 1% σ
  - Risk-Free Rate (Rf) @ 0.5x (2.05): Annualized Sharpe Ratio = 0.631 ratio | Excess Return (Rp − Rf) = 9.15% ; Unit Return / Risk = 0.63% per 1% σ
  - Portfolio Std Deviation (σp) @ 1.5x (21.75): Annualized Sharpe Ratio = 0.326 ratio | Excess Return (Rp − Rf) = 7.1% ; Unit Return / Risk = 0.33% per 1% σ
  - Portfolio Std Deviation (σp) @ 0.5x (7.25): Annualized Sharpe Ratio = 0.979 ratio | Excess Return (Rp − Rf) = 7.1% ; Unit Return / Risk = 0.98% per 1% σ

=== 18. sortino-ratio-calculator ===
Title: Portfolio Sortino Ratio Calculator
Category: finance
Formula: Sortino = (Rp − MAR) / σ_downside
Inputs (label | default | min | max | step | unit | options):
  - Portfolio Annual Return | 12 | -100 | 500 | 0.1 | % | none
  - Minimum Acceptable Return (MAR) | 4 | -20 | 100 | 0.1 | % | none
  - Downside Deviation (σd) | 8.5 | 0.01 | 300 | 0.1 | % | none
Outputs at defaults:
  - Annualized Sortino Ratio = 0.941 ratio
  - Excess Return Over MAR = 8%
  - Downside Risk Rating = Elevated Downside Risk
References:
  - Sharpe Ratio — Wikipedia: https://en.wikipedia.org/wiki/Sharpe_ratio
  - Asset Allocation | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/asset-allocation
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Portfolio Annual Return @ 1.5x (18): Annualized Sortino Ratio = 1.647 ratio | Excess Return Over MAR = 14% ; Downside Risk Rating = Healthy
  - Portfolio Annual Return @ 0.5x (6): Annualized Sortino Ratio = 0.235 ratio | Excess Return Over MAR = 2% ; Downside Risk Rating = Elevated Downside Risk
  - Minimum Acceptable Return (MAR) @ 1.5x (6): Annualized Sortino Ratio = 0.706 ratio | Excess Return Over MAR = 6% ; Downside Risk Rating = Elevated Downside Risk
  - Minimum Acceptable Return (MAR) @ 0.5x (2): Annualized Sortino Ratio = 1.176 ratio | Excess Return Over MAR = 10% ; Downside Risk Rating = Healthy
  - Downside Deviation (σd) @ 1.5x (12.75): Annualized Sortino Ratio = 0.627 ratio | Excess Return Over MAR = 8% ; Downside Risk Rating = Elevated Downside Risk
  - Downside Deviation (σd) @ 0.5x (4.25): Annualized Sortino Ratio = 1.882 ratio | Excess Return Over MAR = 8% ; Downside Risk Rating = Healthy

=== 19. capm-expected-return-calculator ===
Title: CAPM Expected Return Calculator
Category: finance
Formula: E(Ri) = Rf + βi × (E(Rm) − Rf)
Inputs (label | default | min | max | step | unit | options):
  - Risk-Free Rate (Rf) | 4.2 | -5 | 50 | 0.1 | % | none
  - Asset Beta (β) | 1.25 | -5 | 10 | 0.05 | none | none
  - Expected Market Return E(Rm) | 9.5 | -50 | 100 | 0.1 | % | none
Outputs at defaults:
  - CAPM Expected Return E(Ri) = 10.82 %
  - Equity Market Risk Premium = 5.3%
  - Asset Beta Risk Premium = 6.63%
  - Beta Posture = Aggressive (>1.0)
References:
  - Sharpe Ratio — Wikipedia: https://en.wikipedia.org/wiki/Sharpe_ratio
  - Asset Allocation | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/asset-allocation
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Risk-Free Rate (Rf) @ 1.5x (6.3): CAPM Expected Return E(Ri) = 10.3 % | Equity Market Risk Premium = 3.2% ; Asset Beta Risk Premium = 4%
  - Risk-Free Rate (Rf) @ 0.5x (2.1): CAPM Expected Return E(Ri) = 11.35 % | Equity Market Risk Premium = 7.4% ; Asset Beta Risk Premium = 9.25%
  - Asset Beta (β) @ 1.5x (1.875): CAPM Expected Return E(Ri) = 14.14 % | Equity Market Risk Premium = 5.3% ; Asset Beta Risk Premium = 9.94%
  - Asset Beta (β) @ 0.5x (0.625): CAPM Expected Return E(Ri) = 7.51 % | Equity Market Risk Premium = 5.3% ; Asset Beta Risk Premium = 3.31%
  - Expected Market Return E(Rm) @ 1.5x (14.25): CAPM Expected Return E(Ri) = 16.76 % | Equity Market Risk Premium = 10.05% ; Asset Beta Risk Premium = 12.56%
  - Expected Market Return E(Rm) @ 0.5x (4.75): CAPM Expected Return E(Ri) = 4.89 % | Equity Market Risk Premium = 0.55% ; Asset Beta Risk Premium = 0.69%

=== 20. portfolio-beta-calculator ===
Title: Weighted Portfolio Beta Calculator
Category: finance
Formula: β_portfolio = Σ (w_i × β_i)
Inputs (label | default | min | max | step | unit | options):
  - Holding 1 Value (e.g., US Broad Equity) | 50000 | 0 | 1000000000000 | 1000 | none | none
  - Holding 1 Beta | 1 | -5 | 10 | 0.05 | none | none
  - Holding 2 Value (e.g., Growth Tech) | 30000 | 0 | 1000000000000 | 1000 | none | none
  - Holding 2 Beta | 1.45 | -5 | 10 | 0.05 | none | none
  - Holding 3 Value (e.g., Investment Grade Bonds) | 20000 | 0 | 1000000000000 | 1000 | none | none
  - Holding 3 Beta | 0.15 | -5 | 10 | 0.05 | none | none
  - Holding 4 Value (Optional) | 0 | 0 | 1000000000000 | 1000 | none | none
  - Holding 4 Beta | 0.8 | -5 | 10 | 0.05 | none | none
Outputs at defaults:
  - Weighted Portfolio Beta = 0.965 β
  - Total Portfolio Value = 100,000.00 USD
  - Est. Impact of +10% Market Move = +9.65%
  - Beta Risk Profile = Near-Market Risk
References:
  - Sharpe Ratio — Wikipedia: https://en.wikipedia.org/wiki/Sharpe_ratio
  - Asset Allocation | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/asset-allocation
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Holding 1 Value (e.g., US Broad Equity) @ 1.5x (75000): Weighted Portfolio Beta = 0.972 β | Total Portfolio Value = 125,000.00 USD ; Est. Impact of +10% Market Move = +9.72%
  - Holding 1 Value (e.g., US Broad Equity) @ 0.5x (25000): Weighted Portfolio Beta = 0.953 β | Total Portfolio Value = 75,000.00 USD ; Est. Impact of +10% Market Move = +9.53%
  - Holding 1 Beta @ 1.5x (1.5): Weighted Portfolio Beta = 1.215 β | Total Portfolio Value = 100,000.00 USD ; Est. Impact of +10% Market Move = +12.15%
  - Holding 1 Beta @ 0.5x (0.5): Weighted Portfolio Beta = 0.715 β | Total Portfolio Value = 100,000.00 USD ; Est. Impact of +10% Market Move = +7.15%
  - Holding 2 Value (e.g., Growth Tech) @ 1.5x (45000): Weighted Portfolio Beta = 1.028 β | Total Portfolio Value = 115,000.00 USD ; Est. Impact of +10% Market Move = +10.28%
  - Holding 2 Value (e.g., Growth Tech) @ 0.5x (15000): Weighted Portfolio Beta = 0.879 β | Total Portfolio Value = 85,000.00 USD ; Est. Impact of +10% Market Move = +8.79%
  - Holding 2 Beta @ 1.5x (2.175): Weighted Portfolio Beta = 1.182 β | Total Portfolio Value = 100,000.00 USD ; Est. Impact of +10% Market Move = +11.82%
  - Holding 2 Beta @ 0.5x (0.725): Weighted Portfolio Beta = 0.748 β | Total Portfolio Value = 100,000.00 USD ; Est. Impact of +10% Market Move = +7.48%
  - Holding 3 Value (e.g., Investment Grade Bonds) @ 1.5x (30000): Weighted Portfolio Beta = 0.891 β | Total Portfolio Value = 110,000.00 USD ; Est. Impact of +10% Market Move = +8.91%
  - Holding 3 Value (e.g., Investment Grade Bonds) @ 0.5x (10000): Weighted Portfolio Beta = 1.056 β | Total Portfolio Value = 90,000.00 USD ; Est. Impact of +10% Market Move = +10.56%
  - Holding 3 Beta @ 1.5x (0.225): Weighted Portfolio Beta = 0.98 β | Total Portfolio Value = 100,000.00 USD ; Est. Impact of +10% Market Move = +9.8%
  - Holding 3 Beta @ 0.5x (0.075): Weighted Portfolio Beta = 0.95 β | Total Portfolio Value = 100,000.00 USD ; Est. Impact of +10% Market Move = +9.5%
  - Holding 4 Value (Optional) @ 1.5x (0): Weighted Portfolio Beta = 0.965 β | Total Portfolio Value = 100,000.00 USD ; Est. Impact of +10% Market Move = +9.65%
  - Holding 4 Value (Optional) @ 0.5x (0): Weighted Portfolio Beta = 0.965 β | Total Portfolio Value = 100,000.00 USD ; Est. Impact of +10% Market Move = +9.65%
  - Holding 4 Beta @ 1.5x (1.2): Weighted Portfolio Beta = 0.965 β | Total Portfolio Value = 100,000.00 USD ; Est. Impact of +10% Market Move = +9.65%
  - Holding 4 Beta @ 0.5x (0.4): Weighted Portfolio Beta = 0.965 β | Total Portfolio Value = 100,000.00 USD ; Est. Impact of +10% Market Move = +9.65%
