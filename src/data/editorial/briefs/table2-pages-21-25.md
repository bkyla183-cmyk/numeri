=== 21. stock-split-cost-basis-calculator ===
Title: Stock Split Adjusted Shares & Cost Basis Calculator
Category: finance
Formula: New Shares = Old Shares × (New / Old)   |   New Cost = Old Cost × (Old / New)
Inputs (label | default | min | max | step | unit | options):
  - Current Shares Held | 120 | 0.0001 | 10000000000 | 1 | none | none
  - Current Cost Basis / Share | 480 | 0 | 1000000000 | 1 | none | none
  - Split Ratio Numerator (New Shares) | 10 | 1 | 1000 | 1 | none | none
  - Split Ratio Denominator (Per Old Shares) | 1 | 1 | 1000 | 1 | none | none
  - Pre-Split Market Price | 620 | 0 | 1000000000 | 1 | none | none
Outputs at defaults:
  - Post-10:1 Split Shares = 1200 shares
  - New Cost Basis / Share = 48.00 USD
  - Adjusted Market Price = 62.00 USD
  - Unchanged Position Value = 74,400.00 USD
  - Total Cost Basis = 57,600.00 USD
References:
  - Capital Gains & Equity Returns | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/capital-gains
  - Yield & Return Basics | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/yield
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Current Shares Held @ 1.5x (180): Post-10:1 Split Shares = 1800 shares | New Cost Basis / Share = 48.00 USD ; Adjusted Market Price = 62.00 USD
  - Current Shares Held @ 0.5x (60): Post-10:1 Split Shares = 600 shares | New Cost Basis / Share = 48.00 USD ; Adjusted Market Price = 62.00 USD
  - Current Cost Basis / Share @ 1.5x (720): Post-10:1 Split Shares = 1200 shares | New Cost Basis / Share = 72.00 USD ; Adjusted Market Price = 62.00 USD
  - Current Cost Basis / Share @ 0.5x (240): Post-10:1 Split Shares = 1200 shares | New Cost Basis / Share = 24.00 USD ; Adjusted Market Price = 62.00 USD
  - Split Ratio Numerator (New Shares) @ 1.5x (15): Post-15:1 Split Shares = 1800 shares | New Cost Basis / Share = 32.00 USD ; Adjusted Market Price = 41.33 USD
  - Split Ratio Numerator (New Shares) @ 0.5x (5): Post-5:1 Split Shares = 600 shares | New Cost Basis / Share = 96.00 USD ; Adjusted Market Price = 124.00 USD
  - Split Ratio Denominator (Per Old Shares) @ 1.5x (2): Post-10:2 Split Shares = 600 shares | New Cost Basis / Share = 96.00 USD ; Adjusted Market Price = 124.00 USD
  - Split Ratio Denominator (Per Old Shares) @ 0.5x (1): Post-10:1 Split Shares = 1200 shares | New Cost Basis / Share = 48.00 USD ; Adjusted Market Price = 62.00 USD
  - Pre-Split Market Price @ 1.5x (930): Post-10:1 Split Shares = 1200 shares | New Cost Basis / Share = 48.00 USD ; Adjusted Market Price = 93.00 USD
  - Pre-Split Market Price @ 0.5x (310): Post-10:1 Split Shares = 1200 shares | New Cost Basis / Share = 48.00 USD ; Adjusted Market Price = 31.00 USD

=== 22. average-down-stock-calculator ===
Title: Stock Average Cost Basis (Average Down) Calculator
Category: finance
Formula: Avg Cost = (S1×P1 + S2×P2 + Fees) / (S1 + S2)
Inputs (label | default | min | max | step | unit | options):
  - Existing Shares Held | 100 | 0.0001 | 10000000000 | 1 | none | none
  - Existing Avg Cost / Share | 85 | 0.0001 | 1000000000 | 0.5 | none | none
  - New Shares Purchased | 150 | 0 | 10000000000 | 1 | none | none
  - New Purchase Price / Share | 55 | 0.0001 | 1000000000 | 0.5 | none | none
  - Total Commissions / Fees | 0 | 0 | 1000000 | 1 | none | none
Outputs at defaults:
  - New Average Cost Basis = 67 USD / share
  - Total Shares Held = 250
  - Total Invested Capital = 16,750.00 USD
  - Gain Required to Breakeven = +21.82%
  - Unrealized P&L @ New Price = USD-3,000.00
References:
  - Capital Gains & Equity Returns | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/capital-gains
  - Yield & Return Basics | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/yield
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Existing Shares Held @ 1.5x (150): New Average Cost Basis = 70 USD / share | Total Shares Held = 300 ; Total Invested Capital = 21,000.00 USD
  - Existing Shares Held @ 0.5x (50): New Average Cost Basis = 62.5 USD / share | Total Shares Held = 200 ; Total Invested Capital = 12,500.00 USD
  - Existing Avg Cost / Share @ 1.5x (127.5): New Average Cost Basis = 84 USD / share | Total Shares Held = 250 ; Total Invested Capital = 21,000.00 USD
  - Existing Avg Cost / Share @ 0.5x (42.5): New Average Cost Basis = 50 USD / share | Total Shares Held = 250 ; Total Invested Capital = 12,500.00 USD
  - New Shares Purchased @ 1.5x (225): New Average Cost Basis = 64.23 USD / share | Total Shares Held = 325 ; Total Invested Capital = 20,875.00 USD
  - New Shares Purchased @ 0.5x (75): New Average Cost Basis = 72.14 USD / share | Total Shares Held = 175 ; Total Invested Capital = 12,625.00 USD
  - New Purchase Price / Share @ 1.5x (82.5): New Average Cost Basis = 83.5 USD / share | Total Shares Held = 250 ; Total Invested Capital = 20,875.00 USD
  - New Purchase Price / Share @ 0.5x (27.5): New Average Cost Basis = 50.5 USD / share | Total Shares Held = 250 ; Total Invested Capital = 12,625.00 USD
  - Total Commissions / Fees @ 1.5x (0): New Average Cost Basis = 67 USD / share | Total Shares Held = 250 ; Total Invested Capital = 16,750.00 USD
  - Total Commissions / Fees @ 0.5x (0): New Average Cost Basis = 67 USD / share | Total Shares Held = 250 ; Total Invested Capital = 16,750.00 USD

=== 23. crypto-staking-apy-calculator ===
Title: Crypto Staking APY & Compounding Rewards Calculator
Category: finance
Formula: Tokens_final = Tokens_0 × (1 + APR/n)^(n×t)
Inputs (label | default | min | max | step | unit | options):
  - Staked Token Amount | 10 | 0 | 1000000000000 | 0.5 | none | none
  - Current Token Price | 2500 | 0 | 1000000000 | 10 | none | none
  - Gross Validator APR | 4.5 | 0 | 500 | 0.1 | % | none
  - Validator Commission Fee | 5 | 0 | 99 | 1 | % | none
  - Staking Horizon | 3 | 0.1 | 50 | 0.5 | years | none
  - Restaking Compounding | 365 | none | none | none | none | 365="Daily Auto-Compound (365/yr)", 52="Weekly (52/yr)", 12="Monthly (12/yr)", 0="Simple Interest (No Restake)"
Outputs at defaults:
  - Projected Tokens (3 yrs) = 11.3683 tokens
  - Net Effective APY = 4.37%
  - Staking Rewards Earned = 1.3683 tokens
  - Reward Value @ Current Price = 3,420.72 USD
  - Total Projected Value = 28,420.72 USD
References:
  - Deposit Insurance | FDIC.gov: https://www.fdic.gov/resources/deposit-insurance/
  - Yield & Return Basics | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/yield
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Staked Token Amount @ 1.5x (15): Projected Tokens (3 yrs) = 17.0524 tokens | Net Effective APY = 4.37% ; Staking Rewards Earned = 2.0524 tokens
  - Staked Token Amount @ 0.5x (5): Projected Tokens (3 yrs) = 5.6841 tokens | Net Effective APY = 4.37% ; Staking Rewards Earned = 0.6841 tokens
  - Current Token Price @ 1.5x (3750): Projected Tokens (3 yrs) = 11.3683 tokens | Net Effective APY = 4.37% ; Staking Rewards Earned = 1.3683 tokens
  - Current Token Price @ 0.5x (1250): Projected Tokens (3 yrs) = 11.3683 tokens | Net Effective APY = 4.37% ; Staking Rewards Earned = 1.3683 tokens
  - Gross Validator APR @ 1.5x (6.75): Projected Tokens (3 yrs) = 12.121 tokens | Net Effective APY = 6.62% ; Staking Rewards Earned = 2.121 tokens
  - Gross Validator APR @ 0.5x (2.25): Projected Tokens (3 yrs) = 10.6622 tokens | Net Effective APY = 2.16% ; Staking Rewards Earned = 0.6622 tokens
  - Validator Commission Fee @ 1.5x (8): Projected Tokens (3 yrs) = 11.3223 tokens | Net Effective APY = 4.23% ; Staking Rewards Earned = 1.3223 tokens
  - Validator Commission Fee @ 0.5x (3): Projected Tokens (3 yrs) = 11.399 tokens | Net Effective APY = 4.46% ; Staking Rewards Earned = 1.399 tokens
  - Staking Horizon @ 1.5x (4.5): Projected Tokens (4.5 yrs) = 12.1211 tokens | Net Effective APY = 4.37% ; Staking Rewards Earned = 2.1211 tokens
  - Staking Horizon @ 0.5x (1.5): Projected Tokens (1.5 yrs) = 10.6622 tokens | Net Effective APY = 4.37% ; Staking Rewards Earned = 0.6622 tokens

=== 24. social-security-breakeven-calculator ===
Title: Social Security Claiming Age & Breakeven Calculator (2026)
Category: finance
Formula: Benefit(age) = PIA × AdjustmentFactor(age vs FRA 67)
Inputs (label | default | min | max | step | unit | options):
  - Full Retirement Age (67) Benefit (PIA) | 2600 | 100 | 10000 | 50 | none | none
  - Earlier Claiming Age | 62 | 62 | 69 | 1 | yrs | none
  - Later Claiming Age | 70 | 63 | 70 | 1 | yrs | none
  - Assumed Annual COLA | 2.5 | 0 | 10 | 0.1 | % | none
Outputs at defaults:
  - Breakeven Age (62 vs 70, 2.5% COLA) = 78.4 years old
  - Monthly @ Age 62 = 1,820.00 USD
  - Monthly @ Age 70 = 3,224.00 USD
  - Undiscounted (0% COLA) Breakeven = 80.4 years old
  - Monthly Boost from Waiting = +77.1%
  - Cumulative @ Age 85 (Later) = 845,267.47 USD
References:
  - Retirement Topics: Contributions — IRS: https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-contributions
  - Yield & Return Basics | Investor.gov: https://www.investor.gov/introduction-investing/investing-basics/glossary/yield
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Full Retirement Age (67) Benefit (PIA) @ 1.5x (3900): Breakeven Age (62 vs 70, 2.5% COLA) = 78.4 years old | Monthly @ Age 62 = 2,730.00 USD ; Monthly @ Age 70 = 4,836.00 USD
  - Full Retirement Age (67) Benefit (PIA) @ 0.5x (1300): Breakeven Age (62 vs 70, 2.5% COLA) = 78.4 years old | Monthly @ Age 62 = 910.00 USD ; Monthly @ Age 70 = 1,612.00 USD
  - Earlier Claiming Age @ 1.5x (93): SKIPPED (> max 69)
  - Earlier Claiming Age @ 0.5x (31): SKIPPED (< min 62)
  - Later Claiming Age @ 1.5x (105): SKIPPED (> max 70)
  - Later Claiming Age @ 0.5x (35): SKIPPED (< min 63)
  - Assumed Annual COLA @ 1.5x (3.75): Breakeven Age (62 vs 70, 3.8% COLA) = 77.8 years old | Monthly @ Age 62 = 1,820.00 USD ; Monthly @ Age 70 = 3,224.00 USD
  - Assumed Annual COLA @ 0.5x (1.25): Breakeven Age (62 vs 70, 1.3% COLA) = 79.3 years old | Monthly @ Age 62 = 1,820.00 USD ; Monthly @ Age 70 = 3,224.00 USD

=== 25. hsa-triple-tax-savings-calculator ===
Title: HSA Triple-Tax-Advantage Calculator (2026 Limits)
Category: finance
Formula: Tax Savings + Compounded Tax-Free Growth
Inputs (label | default | min | max | step | unit | options):
  - HDHP Coverage Tier (2026 IRS) | individual | none | none | none | none | individual="Self-Only (4,400 USD max in 2026)", family="Family (8,750 USD max in 2026)"
  - Total Annual HSA Contribution | 4400 | 0 | 15000 | 100 | none | none
  - Current Age (55+ adds 1,000 USD catch-up) | 35 | 18 | 85 | 1 | yrs | none
  - Investment Horizon | 25 | 1 | 60 | 1 | years | none
  - Expected Annual Return | 7 | 0 | 25 | 0.25 | % | none
  - Combined Marginal Income + FICA Tax | 29.65 | 0 | 65 | 0.5 | % | none
Outputs at defaults:
  - Projected Tax-Free HSA Balance = 278295.77 USD
  - 2026 IRS Contribution Cap Applied = 4,400.00 USD (Max 4,400.00 USD)
  - Total Direct Tax Savings (Fed+FICA) = 32,615.00 USD
  - Tax-Free Compounded Earnings = 168,295.77 USD
  - 4% Annual Medical Drawdown = 11,131.83 USD/yr
References:
  - Publication 969, Health Savings Accounts and Other Tax-Favored Health Plans: https://www.irs.gov/publications/p969
Sensitivity (1.5x and 0.5x per numeric input, valid values only; primary + top 2 secondary outputs):
  - Total Annual HSA Contribution @ 1.5x (6600): Projected Tax-Free HSA Balance = 278295.77 USD | 2026 IRS Contribution Cap Applied = 4,400.00 USD (Max 4,400.00 USD) ; Total Direct Tax Savings (Fed+FICA) = 32,615.00 USD
  - Total Annual HSA Contribution @ 0.5x (2200): Projected Tax-Free HSA Balance = 139147.88 USD | 2026 IRS Contribution Cap Applied = 2,200.00 USD (Max 4,400.00 USD) ; Total Direct Tax Savings (Fed+FICA) = 16,307.50 USD
  - Current Age (55+ adds 1,000 USD catch-up) @ 1.5x (53): Projected Tax-Free HSA Balance = 278295.77 USD | 2026 IRS Contribution Cap Applied = 4,400.00 USD (Max 4,400.00 USD) ; Total Direct Tax Savings (Fed+FICA) = 32,615.00 USD
  - Current Age (55+ adds 1,000 USD catch-up) @ 0.5x (18): Projected Tax-Free HSA Balance = 278295.77 USD | 2026 IRS Contribution Cap Applied = 4,400.00 USD (Max 4,400.00 USD) ; Total Direct Tax Savings (Fed+FICA) = 32,615.00 USD
  - Investment Horizon @ 1.5x (38): Projected Tax-Free HSA Balance = 759268.49 USD | 2026 IRS Contribution Cap Applied = 4,400.00 USD (Max 4,400.00 USD) ; Total Direct Tax Savings (Fed+FICA) = 49,574.80 USD
  - Investment Horizon @ 0.5x (13): Projected Tax-Free HSA Balance = 88618.83 USD | 2026 IRS Contribution Cap Applied = 4,400.00 USD (Max 4,400.00 USD) ; Total Direct Tax Savings (Fed+FICA) = 16,959.80 USD
  - Expected Annual Return @ 1.5x (10.5): Projected Tax-Free HSA Balance = 466629.63 USD | 2026 IRS Contribution Cap Applied = 4,400.00 USD (Max 4,400.00 USD) ; Total Direct Tax Savings (Fed+FICA) = 32,615.00 USD
  - Expected Annual Return @ 0.5x (3.5): Projected Tax-Free HSA Balance = 171379.37 USD | 2026 IRS Contribution Cap Applied = 4,400.00 USD (Max 4,400.00 USD) ; Total Direct Tax Savings (Fed+FICA) = 32,615.00 USD
  - Combined Marginal Income + FICA Tax @ 1.5x (44.475): Projected Tax-Free HSA Balance = 278295.77 USD | 2026 IRS Contribution Cap Applied = 4,400.00 USD (Max 4,400.00 USD) ; Total Direct Tax Savings (Fed+FICA) = 48,922.50 USD
  - Combined Marginal Income + FICA Tax @ 0.5x (14.825): Projected Tax-Free HSA Balance = 278295.77 USD | 2026 IRS Contribution Cap Applied = 4,400.00 USD (Max 4,400.00 USD) ; Total Direct Tax Savings (Fed+FICA) = 16,307.50 USD
