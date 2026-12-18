import type { FAQItem } from "../calculatorFaqs.ts";

export const batch4FaqsPart1: Record<string, FAQItem[]> = {
  "annuity-payout-calculator": [
    {
      "question": "How is the payment calculated?",
      "answer": "PMT = P × r / (1 − (1 + r)^−n). A $500,000 balance earning 5.5% a year, paid monthly for 20 years (r = 0.055/12, n = 240), gives $3,439.44 a month, or $41,273.24 a year. The total paid is $825,464.77, of which $325,464.77 is interest."
    },
    {
      "question": "Does it matter whether payments start at the beginning or the end of each period?",
      "answer": "A little. A payment at the start of each month is smaller because the money starts working one month earlier. For the defaults the payment is about $3,423.74 instead of $3,439.44."
    },
    {
      "question": "Why doesn't doubling the term halve the payment?",
      "answer": "Because the balance keeps earning interest while it is paid out. $500,000 at 5.5% pays $5,426.31 a month over 10 years, $3,439.44 over 20 years and $2,838.95 over 30 years. Going from 20 to 30 years cuts the payment by 17% but raises the total paid from $825,465 to $1,022,020. This models a fixed-term payout at an assumed return, not a commercial lifetime annuity, which is priced with life expectancy, fees and contractual terms."
    }
  ],
  "rule-of-72-calculator": [
    {
      "question": "How accurate is the Rule of 72?",
      "answer": "It is closest near 8%: at 8% the exact doubling time is 9.01 years against 9.00 from the rule. At other rates the gap grows: 4% gives 17.67 years exactly vs 18.00, 12% gives 6.12 vs 6.00, 20% gives 3.80 vs 3.60 and 1% gives 69.66 vs 72.00. For very low rates the Rule of 70 or 69.3 fits better. The calculator shows the exact time, the rule's estimate and the difference."
    },
    {
      "question": "Why does the starting investment not change the time to double?",
      "answer": "Doubling time depends only on the growth rate, not on the amount. At 8% an investment of $5,000, $10,000 or $15,000 doubles in 9.01 years; only the target value changes ($20,000 for $10,000). The rate matters a lot: at 4% the same doubling takes 17.67 years and at 12% it takes 6.12."
    },
    {
      "question": "When should I use the Rule of 114 or 144?",
      "answer": "Use 114 to estimate tripling and 144 to estimate quadrupling. At 8% the rule of 114 gives 14.25 years (exact 14.27) and the rule of 144 gives 18.00 years (exact 18.01). Continuous compounding at 8% doubles money in 8.66 years. These rules assume a constant return with no taxes or fees: after 3% inflation, an 8% nominal return is about a 4.85% real return, which doubles buying power in roughly 14.6 years."
    }
  ],
  "apy-to-apr-calculator": [
    {
      "question": "Why does a 6% APR become a 6.17% APY?",
      "answer": "APR is the nominal yearly rate; APY includes compounding. At 6% the APY is 6.0000% with annual compounding, 6.0900% semiannual, 6.1364% quarterly, 6.1678% monthly, 6.1831% daily and 6.1837% continuous; annual compounding (n = 1) is not a menu option here but equals the nominal rate exactly. Monthly compounding captures almost all of the effect. On $10,000 for one year, monthly compounding earns $616.78 instead of $600."
    },
    {
      "question": "A savings account advertises 6% APY. What is its nominal rate?",
      "answer": "Use the APY to APR mode. With monthly compounding a 6% APY equals a nominal rate of 5.8411% (and 5.8274% with daily compounding). The account earns the same either way; only the way the rate is quoted differs."
    },
    {
      "question": "Is the APR on my credit card or loan the same as the APR here?",
      "answer": "For credit cards the APR is the nominal rate, so compounding makes the yearly cost higher: a 22.4% APR charged daily works out to about 25.1% a year, or 24.85% if compounded monthly. Mortgage and installment-loan APRs are different: in the US they include certain fees and points, so they are not just a nominal rate."
    }
  ],
  "dividend-yield-payout-calculator": [
    {
      "question": "What should I enter for the dividend?",
      "answer": "Enter the dividend per payment, then choose how often it is paid. $1.05 paid quarterly is $4.20 a year, which is a 3.5% yield on a $120 share, or $1,050 a year ($87.50 a month) on 250 shares. The most common mistake is entering the annual dividend while leaving quarterly selected: $4.20 would be multiplied by four to $16.80 and show a 14% yield."
    },
    {
      "question": "Does a higher dividend yield mean a better investment?",
      "answer": "Not necessarily. Yield is the annual dividend divided by the price, so if the price falls to $60 the same $4.20 dividend shows a 7% yield, even though nothing improved. A rapidly rising yield often means the market doubts the dividend will last. Look at the payout ratio and the stability of earnings as well."
    },
    {
      "question": "What is the payout ratio and when is it too high?",
      "answer": "It is the annual dividend per share divided by earnings per share: $4.20 / $7.50 = 56%, which means earnings cover the dividend 1.79 times. At earnings of $11.25 the ratio is 37%; at $3.75 it is 112%, meaning more is paid out than earned, which usually cannot continue without cash reserves or debt. Normal levels vary by sector, and REITs are usually judged on funds from operations rather than EPS."
    }
  ],
  "stock-options-intrinsic-value-calculator": [
    {
      "question": "What are intrinsic value and time value?",
      "answer": "Intrinsic value is what the option is worth if exercised now: for a call, the stock price minus the strike, or zero. With the stock at $158 and a $150 strike the intrinsic value is $8. Time (extrinsic) value is the premium minus intrinsic value: $11.40 − $8 = $3.40. For 2 contracts (200 shares) the cost is $2,280, and the breakeven at expiration is the strike plus the premium, $161.40. For a put the breakeven is the strike minus the premium."
    },
    {
      "question": "Why can the result show a negative time value?",
      "answer": "Time value is premium minus intrinsic value, so it turns negative if you enter a premium below the intrinsic value. For example, raising the stock price to $237 while keeping the $11.40 premium gives −$75.60. Exchange-traded options normally trade at or above intrinsic value, so a negative figure means the premium is stale or does not belong to that stock price. Update the stock price and the premium from the same quote."
    },
    {
      "question": "If the intrinsic value is $8, why would I lose money?",
      "answer": "Intrinsic value is not profit, because you paid $11.40. If the stock stays at $158 at expiration the option is worth $8, a loss of $3.40 per share, or $680 on 2 contracts. The stock must close above $161.40 to profit. The most a buyer can lose is the premium paid ($2,280); commissions and bid-ask spreads are not included."
    }
  ],
  "covered-call-yield-calculator": [
    {
      "question": "How are the returns calculated?",
      "answer": "The net cost is the stock price minus the premium: $96 − $2.80 = $93.20 per share. If the shares are not called, the return is $2.80 / $93.20 = 3.00% ($280 on one contract). If they are called away at $100, the return is ($100 − $96 + $2.80) / $93.20 = 7.30% ($680), which is the maximum. The annualized figure of 36.55% is a simple annualization (3.004% × 365/30) and assumes you can repeat the trade at the same premium every 30 days, so use it to compare setups, not as a forecast. With the same premium, a 15-day option shows 73.1% and a 45-day option 24.4%."
    },
    {
      "question": "What do the breakeven price and downside buffer mean?",
      "answer": "Your breakeven is the purchase price minus the premium, $93.20, and the buffer is the premium divided by the price, 2.92%. If the stock ends below $93.20 the position loses money; at $90 and not called, the result is ($90 − $96 + $2.80) × 100 = −$320. The premium cushions a small drop but does not remove downside risk."
    },
    {
      "question": "Why can the maximum return be negative, and what is capped?",
      "answer": "If the strike is below your purchase price you lock in a loss when called: a $50 strike on shares bought at $96 gives −46.35%. Your upside is capped at the strike plus the premium: even if the stock ends at $104 and is called at $100, you still receive $680 in total. Early assignment can happen, especially before an ex-dividend date. Dividends, commissions and taxes are not included."
    }
  ],
  "margin-call-calculator": [
    {
      "question": "How is the margin call price calculated?",
      "answer": "You buy 200 shares at $100 ($20,000) with 50% of your own money ($10,000) and a $10,000 margin loan, so the loan is $50 a share. A call is triggered when your equity falls to the broker's maintenance percentage of the position's value: price = $50 / (1 − 0.30) = $71.43, a 28.57% drop. At $71.43 the position is worth $14,286, your equity is $4,286 and that is exactly 30%. The calculator ignores margin interest, which grows the loan and brings the call closer."
    },
    {
      "question": "What happens to the trigger price if I borrow less or more?",
      "answer": "Borrowing less gives much more room. With 75% of your own money the loan is $5,000 and the trigger falls to $35.71, a 64.3% drop. With 25% of your own money the loan is $15,000 and the trigger is $107.14, above your purchase price, which means the position would already be under the maintenance requirement. Brokers do not allow that, and US Regulation T generally requires at least 50% initial equity for stock purchases."
    },
    {
      "question": "Is the maintenance margin the same at every broker?",
      "answer": "No. FINRA sets a minimum of 25% for long stock positions, but brokers often require 30% or more and can raise it for volatile or concentrated stocks, sometimes without advance notice. With the other defaults, a 45% requirement moves the trigger to $90.91 and 15% moves it to $58.82. Check your broker's current requirement, and remember that a broker can sell your shares without contacting you first."
    }
  ],
  "sharpe-ratio-calculator": [
    {
      "question": "What does a Sharpe ratio of 0.49 mean?",
      "answer": "The Sharpe ratio is the return above the risk-free rate per unit of volatility: (11.2% − 4.1%) / 14.5% = 0.49. The portfolio earned about 0.49 percentage points of excess return for each point of volatility. Many practitioners treat 1.0 as decent and 2.0 as strong, but these are rules of thumb: compare the ratio with similar portfolios measured over the same period."
    },
    {
      "question": "Is it better to raise return or cut risk?",
      "answer": "Both change the ratio, in different ways. Raising the return from 11.2% to 16.8% lifts it to 0.88; cutting volatility from 14.5% to 7.25% lifts it to 0.98. The risk-free rate matters too: at 6.15% instead of 4.1% the ratio falls to 0.35, and at 2.05% it rises to 0.63, so Sharpe ratios from different rate environments are not directly comparable."
    },
    {
      "question": "What can make a Sharpe ratio misleading?",
      "answer": "Mixing periods (a monthly return with an annual volatility), using a very short history, and strategies with skewed returns, such as selling options, can all flatter the number. Volatility also counts upside moves as risk. Use matching periods, a risk-free rate for the same horizon (usually Treasury bills) and a long enough sample."
    }
  ],
  "sortino-ratio-calculator": [
    {
      "question": "How is the Sortino ratio different from the Sharpe ratio?",
      "answer": "The Sortino ratio divides the return above your minimum acceptable return (MAR) by the downside deviation, which counts only returns below the MAR. Here (12% − 4%) / 8.5% = 0.94. Upside swings are not penalized, so it suits strategies with uneven returns."
    },
    {
      "question": "What should I enter as the downside deviation?",
      "answer": "Compute it from your returns: for each period take the shortfall below the MAR (zero if the period beat it), square it, average the squares and take the square root. Entering the ordinary standard deviation understates the ratio for a portfolio whose volatility is mostly upside. With the other defaults, a downside deviation of 4.25% gives 1.88 and 12.75% gives 0.63."
    },
    {
      "question": "How does the MAR change the result?",
      "answer": "A higher bar lowers the ratio: with a 2% MAR it is 1.18, with 4% it is 0.94 and with 6% it is 0.71. Common choices are 0%, the risk-free rate, inflation or the return you need for your goal. Only compare Sortino ratios that use the same MAR and period. The page labels results above 1.0 as healthy, which is a rule of thumb."
    }
  ],
  "capm-expected-return-calculator": [
    {
      "question": "How is the CAPM expected return calculated?",
      "answer": "E(R) = Rf + β × (E(Rm) − Rf) = 4.2% + 1.25 × (9.5% − 4.2%) = 4.2% + 6.625% = 10.825%, shown rounded. The market risk premium is 5.3% and beta scales it: a beta of 1.875 gives 14.14% and a beta of 0.625 gives 7.51%."
    },
    {
      "question": "Which input changes the answer most?",
      "answer": "The market return assumption. Raising E(Rm) from 9.5% to 14.25% lifts the result to 16.76%, while lowering it to 4.75% drops it to 4.89%. For a beta above 1, a higher risk-free rate lowers the result: at 6.3% it is 10.30% and at 2.1% it is 11.35%."
    },
    {
      "question": "Is the CAPM result a forecast?",
      "answer": "No. It is the return the model says investors should require for the risk taken, often used as a cost of equity. Beta is estimated from past returns against an index and changes with the period and index you choose, and the market premium is an assumption. Use a risk-free rate whose maturity matches your horizon, for example a 10-year Treasury yield."
    }
  ],
  "portfolio-beta-calculator": [
    {
      "question": "How is the portfolio beta calculated?",
      "answer": "Each holding's beta is weighted by its share of the portfolio: 50% × 1.00 + 30% × 1.45 + 20% × 0.15 = 0.965. A market move of +10% would then suggest about +9.65% for this portfolio and −10% about −9.65%, based on past sensitivity. Holding 4 is optional: leave its value at 0 to ignore it."
    },
    {
      "question": "Which holding drives the beta the most?",
      "answer": "The one with the biggest weight × beta. The growth holding is 30% of the money but contributes 0.435 of the 0.965, while the 20% in bonds contributes only 0.03. Raising the growth holding to $45,000 lifts the beta to 1.03, and raising the bonds to $30,000 lowers it to 0.89."
    },
    {
      "question": "Where do I find betas, and how reliable are they?",
      "answer": "Betas come from fund fact sheets and data providers, each measured against a specific index over a stated period (often 3 to 5 years of monthly returns). They change over time and do not capture risks unrelated to the market. Use the same index for all holdings, and treat cash as about 0."
    }
  ],
  "stock-split-cost-basis-calculator": [
    {
      "question": "Calculate Stock Split Adjusted Shares & Cost Basis: what formula and default inputs drive the primary output?",
      "answer": "The Stock Split Adjusted Shares & Cost Basis Calculator evaluates New Shares = Old Shares × (New / Old) | New Cost = Old Cost × (Old / New). With default inputs (Current Shares Held = 120, Current Cost Basis / Share = $480, Split Ratio Numerator (New Shares) = 10), the engine returns 1200 shares (Post-10:1 Split Shares). Alongside that headline metric, it reports New Cost Basis / Share: $48.00 and Adjusted Market Price: $62.00."
    },
    {
      "question": "If Current Shares Held changes from 120 to 150, how does Stock Split Adjusted Shares & Cost Basis shift?",
      "answer": "Holding other Stock Split Adjusted Shares & Cost Basis fields at their baseline values and changing Current Shares Held from 120 to 150 shifts the primary output from 1200 shares to 1500 shares. Testing Current Shares Held alongside Current Cost Basis / Share shows how sensitive post-10:1 split shares is across realistic scenarios."
    },
    {
      "question": "Before relying on Stock Split Adjusted Shares & Cost Basis figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Current Shares Held (0.0001 to 1B+) and Current Cost Basis / Share (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Compound Interest Reference — SEC Investor.gov (U.S. Securities and Exchange Commission, https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest)."
    }
  ],
  "average-down-stock-calculator": [
    {
      "question": "Inside the Stock Average Cost Basis (Average Down) Calculator, how is New Average Cost Basis evaluated from baseline values?",
      "answer": "The Stock Average Cost Basis (Average Down) Calculator evaluates Avg Cost = (S1×P1 + S2×P2 + Fees) / (S1 + S2). With default inputs (Existing Shares Held = 100, Existing Avg Cost / Share = $85, New Shares Purchased = 150), the engine returns 67 $ / share (New Average Cost Basis). Alongside that headline metric, it reports Total Shares Held: 250 and Total Invested Capital: $16,750.00."
    },
    {
      "question": "Changing Existing Shares Held to 125: what happens to Stock Average Cost Basis (Average Down) Calculator?",
      "answer": "Holding other Stock Average Cost Basis (Average Down) fields at their baseline values and changing Existing Shares Held from 100 to 125 shifts the primary output from 67 $ / share to 68.64 $ / share. Testing Existing Shares Held alongside Existing Avg Cost / Share shows how sensitive new average cost basis is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Stock Average Cost Basis (Average Down) Calculator?",
      "answer": "Valid numeric bounds include Existing Shares Held (0.0001 to 1B+) and Existing Avg Cost / Share (0.0001 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Compound Interest Reference — SEC Investor.gov (U.S. Securities and Exchange Commission, https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest)."
    }
  ],
  "crypto-staking-apy-calculator": [
    {
      "question": "Calculate Crypto Staking APY & Compounding Rewards: what formula and default inputs drive the primary output?",
      "answer": "The Crypto Staking APY & Compounding Rewards Calculator evaluates Tokens_final = Tokens_0 × (1 + APR/n)^(n×t). With default inputs (Staked Token Amount = 10, Current Token Price = $2500, Gross Validator APR = 4.5 %), the engine returns 11.3683 tokens (Projected Tokens (3 yrs)). Alongside that headline metric, it reports Net Effective APY: 4.37% and Staking Rewards Earned: 1.3683 tokens."
    },
    {
      "question": "Changing Staked Token Amount to 12.5: what happens to Crypto Staking APY & Compounding Rewards Calculator?",
      "answer": "Holding other Crypto Staking APY & Compounding Rewards fields at their baseline values and changing Staked Token Amount from 10 to 12.5 shifts the primary output from 11.3683 tokens to 14.2104 tokens. Testing Staked Token Amount alongside Current Token Price shows how sensitive projected tokens (3 yrs) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Crypto Staking APY & Compounding Rewards Calculator?",
      "answer": "Valid numeric bounds include Staked Token Amount (0 to 1B+) and Current Token Price (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Compound Interest Glossary — SEC Investor.gov (U.S. Securities and Exchange Commission, https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest)."
    }
  ],
  "social-security-breakeven-calculator": [
    {
      "question": "Calculate Social Security Claiming Age & Breakeven Calculator (2026): what formula and default inputs drive the primary output?",
      "answer": "The Social Security Claiming Age & Breakeven Calculator (2026) evaluates Benefit(age) = PIA × AdjustmentFactor(age vs FRA 67). With default inputs (Full Retirement Age (67) Benefit (PIA) = $2600, Earlier Claiming Age = 62 yrs, Later Claiming Age = 70 yrs), the engine returns 78.4 years old (Breakeven Age (62 vs 70)). Alongside that headline metric, it reports Monthly @ Age 62: $1,820.00 and Monthly @ Age 70: $3,224.00."
    },
    {
      "question": "Compare Social Security Claiming Age & Breakeven Calculator (2026) output at 62 yrs versus 63 yrs for Earlier Claiming Age.",
      "answer": "Holding other Social Security Claiming Age & Breakeven Calculator (2026) fields at their baseline values and changing Earlier Claiming Age from 62 yrs to 63 yrs shifts the primary output from 78.4 years old to 78.8 years old. Testing Earlier Claiming Age alongside Full Retirement Age (67) Benefit (PIA) shows how sensitive breakeven age (62 vs 70) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Social Security Claiming Age & Breakeven Calculator (2026)?",
      "answer": "Valid numeric bounds include Full Retirement Age (67) Benefit (PIA) (100 to 10000) and Earlier Claiming Age (62 to 69); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Retirement Topics: Contributions — IRS (Internal Revenue Service, https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-contributions)."
    }
  ],
  "hsa-triple-tax-savings-calculator": [
    {
      "question": "What value does HSA Triple-Tax-Advantage Calculator (2026 Limits) return for the baseline scenario?",
      "answer": "The HSA Triple-Tax-Advantage Calculator (2026 Limits) evaluates Tax Savings + Compounded Tax-Free Growth. With default inputs (HDHP Coverage Tier (2026 IRS) = individual, Total Annual HSA Contribution = $4400, Current Age (55+ adds $1,000 catch-up) = 35 yrs), the engine returns 278295.77 $ (Projected Tax-Free HSA Balance). Alongside that headline metric, it reports 2026 IRS Contribution Cap Applied: $4,400.00 (Max $4,400.00) and Total Direct Tax Savings (Fed+FICA): $32,615.00."
    },
    {
      "question": "Compare HSA Triple-Tax-Advantage Calculator (2026 Limits) output at $4400 versus $3300 for Total Annual HSA Contribution.",
      "answer": "Holding other HSA Triple-Tax-Advantage Calculator (2026 Limits) fields at their baseline values and changing Total Annual HSA Contribution from $4400 to $3300 shifts the primary output from 278295.77 $ to 208721.82 $. Testing Total Annual HSA Contribution alongside HDHP Coverage Tier (2026 IRS) shows how sensitive projected tax-free hsa balance is across realistic scenarios."
    },
    {
      "question": "Where do the HSA Triple-Tax-Advantage Calculator (2026 Limits) conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Total Annual HSA Contribution (0 to 15000) and Current Age (55+ adds $1,000 catch-up) (18 to 85); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Publication 969, Health Savings Accounts and Other Tax-Favored Health Plans (Internal Revenue Service (IRS), https://www.irs.gov/publications/p969)."
    }
  ],
  "529-college-savings-calculator": [
    {
      "question": "Under default settings, what Projected 529 Balance at Enrollment does 529 Education Savings Plan yield?",
      "answer": "The 529 Education Savings Plan Calculator evaluates FV = P(1+r)^n + PMT × ((1+r)^n − 1) / r. With default inputs (Current 529 Balance = $10000, Monthly Contribution = $350, Years Until College = 14 yrs), the engine returns 120298.64 $ (Projected 529 Balance at Enrollment). Alongside that headline metric, it reports Est. 4-Year Future Tuition Total: $235,312.05 and Projected Funding Coverage: 51.1%."
    },
    {
      "question": "If Current 529 Balance changes from $10000 to $12500, how does 529 Education Savings Plan shift?",
      "answer": "Holding other 529 Education Savings Plan fields at their baseline values and changing Current 529 Balance from $10000 to $12500 shifts the primary output from 120298.64 $ to 126494.21 $. Testing Current 529 Balance alongside Monthly Contribution shows how sensitive projected 529 balance at enrollment is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the 529 Education Savings Plan Calculator?",
      "answer": "Valid numeric bounds include Current 529 Balance (0 to 1B+) and Monthly Contribution (0 to 10000000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Retirement Topics: Contributions — IRS (Internal Revenue Service, https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-contributions)."
    }
  ],
  "coast-fire-calculator": [
    {
      "question": "Explain the Coast FIRE Target & Financial Independence Age equation and its worked default output.",
      "answer": "The Coast FIRE Target & Financial Independence Age Calculator evaluates Coast FIRE Number = (Annual Spend / SWR) / (1 + r_real)^Years. With default inputs (Current Age = 30 yrs, Traditional Retirement Age = 65 yrs, Current Invested Portfolio = $180000), the engine returns 249469.4 $ (Coast FIRE Number @ Age 30). Alongside that headline metric, it reports Full FI Target (Today’s $): $1,625,000.00 and Status vs Coast Target: $69,469.40 remaining."
    },
    {
      "question": "Compare Coast FIRE Target & Financial Independence Age output at 30 yrs versus 37.5 yrs for Current Age.",
      "answer": "Holding other Coast FIRE Target & Financial Independence Age fields at their baseline values and changing Current Age from 30 yrs to 37.5 yrs shifts the primary output from 249469.4 $ to 372744.05 $. Testing Current Age alongside Traditional Retirement Age shows how sensitive coast fire number @ age 30 is across realistic scenarios."
    },
    {
      "question": "Before relying on Coast FIRE Target & Financial Independence Age figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Current Age (18 to 80) and Traditional Retirement Age (30 to 90); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Retirement Topics: Contributions — IRS (Internal Revenue Service, https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-contributions)."
    }
  ],
  "4-percent-rule-safe-withdrawal-calculator": [
    {
      "question": "Inside the 4% Rule & Safe Withdrawal Rate (SWR) Calculator, how is Year 1 Inflation-Adjusted Withdrawal evaluated from baseline values?",
      "answer": "The 4% Rule & Safe Withdrawal Rate (SWR) Calculator evaluates Year 1 Withdrawal = Portfolio × SWR | Required Nest Egg = Annual Spend / SWR. With default inputs (Retirement Portfolio Balance = $1250000, Initial Withdrawal Rate = 4 %, Nominal Portfolio Return = 7 %), the engine returns 50000 $ / year (Year 1 Inflation-Adjusted Withdrawal). Alongside that headline metric, it reports Year 1 Monthly Income: $4,166.67 / mo and Ending Balance (Year 30): $3,387,888.29."
    },
    {
      "question": "If Retirement Portfolio Balance changes from $1250000 to $1562500, how does 4% Rule & Safe Withdrawal Rate (SWR) shift?",
      "answer": "Holding other 4% Rule & Safe Withdrawal Rate (SWR) fields at their baseline values and changing Retirement Portfolio Balance from $1250000 to $1562500 shifts the primary output from 50000 $ / year to 62500 $ / year. Testing Retirement Portfolio Balance alongside Initial Withdrawal Rate shows how sensitive year 1 inflation-adjusted withdrawal is across realistic scenarios."
    },
    {
      "question": "Where do the 4% Rule & Safe Withdrawal Rate (SWR) conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Retirement Portfolio Balance (0 to 1B+) and Initial Withdrawal Rate (1 to 12); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Compound Interest Reference — SEC Investor.gov (U.S. Securities and Exchange Commission, https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest)."
    }
  ],
  "biweekly-mortgage-savings-calculator": [
    {
      "question": "Inside the Biweekly Mortgage Payment & Interest Savings Calculator, how is Total Mortgage Interest Saved evaluated from baseline values?",
      "answer": "The Biweekly Mortgage Payment & Interest Savings Calculator evaluates 26 Half-Payments/yr = 13 Full Monthly Payments/yr. With default inputs (Mortgage Principal Balance = $400000, Mortgage Interest Rate = 6.25 %, Remaining Loan Term = 30 years), the engine returns 108114.27 $ (Total Mortgage Interest Saved). Alongside that headline metric, it reports Time Shaved Off Mortgage: 5.65 years and Biweekly Payment (26/yr): $1,231.43."
    },
    {
      "question": "Sensitivity check for Biweekly Mortgage Payment & Interest Savings: moving Mortgage Principal Balance from $400000 to $500000.",
      "answer": "Holding other Biweekly Mortgage Payment & Interest Savings fields at their baseline values and changing Mortgage Principal Balance from $400000 to $500000 shifts the primary output from 108114.27 $ to 135142.84 $. Testing Mortgage Principal Balance alongside Mortgage Interest Rate shows how sensitive total mortgage interest saved is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Biweekly Mortgage Payment & Interest Savings?",
      "answer": "Valid numeric bounds include Mortgage Principal Balance (1000 to 1B+) and Mortgage Interest Rate (0.01 to 30); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Owning a Home & Mortgage Tools — CFPB (Consumer Financial Protection Bureau, https://www.consumerfinance.gov/consumer-tools/mortgages/)."
    }
  ],
  "pmi-removal-ltv-calculator": [
    {
      "question": "Using Mortgage PMI Cost & 80% LTV Cancellation defaults, what result does the governing formula produce?",
      "answer": "The Mortgage PMI Cost & 80% LTV Cancellation Calculator evaluates Target Balance = Current Home Value × 0.80. With default inputs (Current Appraised / Purchase Value = $450000, Current Mortgage Balance = $405000, Mortgage Interest Rate = 6.5 %), the engine returns 219.38 $ / month (Current Monthly PMI Cost). Alongside that headline metric, it reports Current LTV Ratio: 90% and 80% LTV Target Balance: $360,000.00."
    },
    {
      "question": "Changing Current Mortgage Balance to $506250: what happens to Mortgage PMI Cost & 80% LTV Cancellation Calculator?",
      "answer": "Holding other Mortgage PMI Cost & 80% LTV Cancellation fields at their baseline values and changing Current Mortgage Balance from $405000 to $506250 shifts the primary output from 219.38 $ / month to 274.22 $ / month. Testing Current Mortgage Balance alongside Current Appraised / Purchase Value shows how sensitive current monthly pmi cost is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Mortgage PMI Cost & 80% LTV Cancellation?",
      "answer": "Valid numeric bounds include Current Appraised / Purchase Value (10000 to 1B+) and Current Mortgage Balance (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Owning a Home & Mortgage Tools — CFPB (Consumer Financial Protection Bureau, https://www.consumerfinance.gov/consumer-tools/mortgages/)."
    }
  ],
  "fha-mortgage-mip-calculator": [
    {
      "question": "Explain the FHA Mortgage Payment & MIP equation and its worked default output.",
      "answer": "The FHA Mortgage Payment & MIP Calculator evaluates Financed Base = Base Loan × 1.0175 (1.75% UFMIP). With default inputs (Home Purchase Price = $380000, Down Payment = 3.5 %, FHA Note Rate = 6 %), the engine returns 2405.1 $ / month (Monthly FHA P&I + MIP). Alongside that headline metric, it reports Upfront FHA MIP (1.75%): $6,417.25 and Total Financed Loan: $373,117.25."
    },
    {
      "question": "Changing Home Purchase Price to $475000: what happens to FHA Mortgage Payment & MIP Calculator?",
      "answer": "Holding other FHA Mortgage Payment & MIP fields at their baseline values and changing Home Purchase Price from $380000 to $475000 shifts the primary output from 2405.1 $ / month to 3006.37 $ / month. Testing Home Purchase Price alongside Down Payment shows how sensitive monthly fha p&i + mip is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the FHA Mortgage Payment & MIP Calculator?",
      "answer": "Valid numeric bounds include Home Purchase Price (10000 to 1B+) and Down Payment (3.5 to 50); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Owning a Home & Mortgage Tools — CFPB (Consumer Financial Protection Bureau, https://www.consumerfinance.gov/consumer-tools/mortgages/)."
    }
  ],
  "va-loan-funding-fee-calculator": [
    {
      "question": "What value does VA Mortgage Payment & Funding Fee Calculator (2026) return for the baseline scenario?",
      "answer": "The VA Mortgage Payment & Funding Fee Calculator (2026) evaluates Financed Loan = Base Loan × (1 + FundingFeeRate). With default inputs (Home Purchase Price = $450000, Down Payment = 0 %, VA Loan Entitlement Usage = first), the engine returns 2682.54 $ / month (Monthly VA Principal & Interest). Alongside that headline metric, it reports Applied Funding Fee Rate: 2.15% and VA Funding Fee Amount: $9,675.00."
    },
    {
      "question": "Compare VA Mortgage Payment & Funding Fee Calculator (2026) output at $450000 versus $562500 for Home Purchase Price.",
      "answer": "Holding other VA Mortgage Payment & Funding Fee Calculator (2026) fields at their baseline values and changing Home Purchase Price from $450000 to $562500 shifts the primary output from 2682.54 $ / month to 3353.17 $ / month. Testing Home Purchase Price alongside Down Payment shows how sensitive monthly va principal & interest is across realistic scenarios."
    },
    {
      "question": "Where do the VA Mortgage Payment & Funding Fee Calculator (2026) conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Home Purchase Price (10000 to 1B+) and Down Payment (0 to 50); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Amortization Formula — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Amortization_calculator)."
    }
  ],
  "cap-rate-real-estate-calculator": [
    {
      "question": "Inside the Real Estate Cap Rate, NOI & GRM Calculator, how is Property Capitalization Rate evaluated from baseline values?",
      "answer": "The Real Estate Cap Rate, NOI & GRM Calculator evaluates Cap Rate = NOI / Property Value | NOI = EGI − Operating Expenses. With default inputs (Property Purchase Price / Value = $650000, Gross Scheduled Annual Rent = $66000, Vacancy & Credit Loss = 5 %), the engine returns 6.8 % (Property Capitalization Rate). Alongside that headline metric, it reports Net Operating Income (NOI): $44,200.00 / yr and Effective Gross Income (EGI): $62,700.00."
    },
    {
      "question": "Changing Property Purchase Price / Value to $812500: what happens to Real Estate Cap Rate, NOI & GRM Calculator?",
      "answer": "Holding other Real Estate Cap Rate, NOI & GRM fields at their baseline values and changing Property Purchase Price / Value from $650000 to $812500 shifts the primary output from 6.8 % to 5.44 %. Testing Property Purchase Price / Value alongside Gross Scheduled Annual Rent shows how sensitive property capitalization rate is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Real Estate Cap Rate, NOI & GRM Calculator?",
      "answer": "Valid numeric bounds include Property Purchase Price / Value (1000 to 1B+) and Gross Scheduled Annual Rent (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Compound Interest Reference — SEC Investor.gov (U.S. Securities and Exchange Commission, https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest)."
    }
  ],
  "cash-on-cash-return-calculator": [
    {
      "question": "Using Real Estate Cash-on-Cash Return defaults, what result does the governing formula produce?",
      "answer": "The Real Estate Cash-on-Cash Return Calculator evaluates CoC Return = Annual Pre-Tax Cash Flow / Total Cash Invested. With default inputs (Total Cash Invested (Down + Closing + Rehab) = $95000, Annual Net Operating Income (NOI) = $26400, Annual Mortgage Debt Service (P&I) = $18600), the engine returns 8.21 % (Annual Cash-on-Cash Return). Alongside that headline metric, it reports Annual Pre-Tax Cash Flow: $7,800.00 and Monthly Cash Flow: $650.00."
    },
    {
      "question": "Changing Total Cash Invested (Down + Closing + Rehab) to $118750: what happens to Real Estate Cash-on-Cash Return Calculator?",
      "answer": "Holding other Real Estate Cash-on-Cash Return fields at their baseline values and changing Total Cash Invested (Down + Closing + Rehab) from $95000 to $118750 shifts the primary output from 8.21 % to 6.57 %. Testing Total Cash Invested (Down + Closing + Rehab) alongside Annual Net Operating Income (NOI) shows how sensitive annual cash-on-cash return is across realistic scenarios."
    },
    {
      "question": "Where do the Real Estate Cash-on-Cash Return conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Total Cash Invested (Down + Closing + Rehab) (1 to 1B+) and Annual Net Operating Income (NOI) (-1000000000 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Compound Interest Reference — SEC Investor.gov (U.S. Securities and Exchange Commission, https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest)."
    }
  ],
  "brrrr-real-estate-calculator": [
    {
      "question": "Under default settings, what Net Capital Left in Deal does BRRRR Real Estate Refinance yield?",
      "answer": "The BRRRR Real Estate Refinance Calculator evaluates Cash Left = All-In Cost − (ARV × Refi LTV − Refi Closing Costs). With default inputs (Purchase Price = $185000, Rehab & Holding Budget = $45000, Acquisition Closing Costs = $5500), the engine returns 7500 $ (Net Capital Left in Deal). Alongside that headline metric, it reports Total All-In Project Cost: $235,500.00 and New Refinance Loan Amount: $232,500.00."
    },
    {
      "question": "Sensitivity check for BRRRR Real Estate Refinance: moving Purchase Price from $185000 to $231250.",
      "answer": "Holding other BRRRR Real Estate Refinance fields at their baseline values and changing Purchase Price from $185000 to $231250 shifts the primary output from 7500 $ to 53750 $. Testing Purchase Price alongside Rehab & Holding Budget shows how sensitive net capital left in deal is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind BRRRR Real Estate Refinance Calculator?",
      "answer": "Valid numeric bounds include Purchase Price (1000 to 1B+) and Rehab & Holding Budget (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Compound Interest Reference — SEC Investor.gov (U.S. Securities and Exchange Commission, https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest)."
    }
  ],
  "1031-exchange-equity-calculator": [
    {
      "question": "Explain the IRS Section 1031 Exchange Equity & Boot equation and its worked default output.",
      "answer": "The IRS Section 1031 Exchange Equity & Boot Calculator evaluates Full Deferral: Replacement Price >= Relinquished Net Sale & All Equity Reinvested. With default inputs (Relinquished Property Sale Price = $850000, Broker Commissions & Exchange Fees = $48000, Existing Mortgage Payoff = $320000), the engine returns 482000 $ (Minimum Equity to Reinvest). Alongside that headline metric, it reports Net Relinquished Sale (Reinvest Target): $802,000.00 and Estimated Cash Boot: $0.00."
    },
    {
      "question": "Changing Relinquished Property Sale Price to $1062500: what happens to IRS Section 1031 Exchange Equity & Boot Calculator?",
      "answer": "Holding other IRS Section 1031 Exchange Equity & Boot fields at their baseline values and changing Relinquished Property Sale Price from $850000 to $1062500 shifts the primary output from 482000 $ to 694500 $. Testing Relinquished Property Sale Price alongside Broker Commissions & Exchange Fees shows how sensitive minimum equity to reinvest is across realistic scenarios."
    },
    {
      "question": "Where do the IRS Section 1031 Exchange Equity & Boot conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Relinquished Property Sale Price (1000 to 1B+) and Broker Commissions & Exchange Fees (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Compound Interest Reference — SEC Investor.gov (U.S. Securities and Exchange Commission, https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest)."
    }
  ],
  "house-hacking-cash-flow-calculator": [
    {
      "question": "Explain the House Hacking Multi-Unit Net Living Cost equation and its worked default output.",
      "answer": "The House Hacking Multi-Unit Net Living Cost Calculator evaluates Net Housing Cost = PITI + Maintenance − Roommate/Unit Rent. With default inputs (Total Monthly Mortgage (PITI + HOA) = $3150, Monthly CapEx & Maintenance Reserve = $300, Gross Monthly Rents from Other Units/Rooms = $2450), the engine returns 1122.5 $ / month (Net Out-of-Pocket Housing Cost). Alongside that headline metric, it reports Effective Rental Offset: $2,327.50 / mo and Monthly Savings vs Renting: $727.50 / mo."
    },
    {
      "question": "If Total Monthly Mortgage (PITI + HOA) changes from $3150 to $3937.5, how does House Hacking Multi-Unit Net Living Cost shift?",
      "answer": "Holding other House Hacking Multi-Unit Net Living Cost fields at their baseline values and changing Total Monthly Mortgage (PITI + HOA) from $3150 to $3937.5 shifts the primary output from 1122.5 $ / month to 1910 $ / month. Testing Total Monthly Mortgage (PITI + HOA) alongside Monthly CapEx & Maintenance Reserve shows how sensitive net out-of-pocket housing cost is across realistic scenarios."
    },
    {
      "question": "Before relying on House Hacking Multi-Unit Net Living Cost figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Total Monthly Mortgage (PITI + HOA) (0 to 100000000) and Monthly CapEx & Maintenance Reserve (0 to 10000000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Owning a Home & Mortgage Tools — CFPB (Consumer Financial Protection Bureau, https://www.consumerfinance.gov/consumer-tools/mortgages/)."
    }
  ],
  "closing-costs-estimator-calculator": [
    {
      "question": "What value does Home Buyer & Seller Closing Costs Estimator Calculator return for the baseline scenario?",
      "answer": "The Home Buyer & Seller Closing Costs Estimator Calculator evaluates Buyer Cash = Down Payment + Loan/Title/Prepaid Costs | Seller Net = Price − Payoff − Commission − Closing. With default inputs (Transaction Role = buyer, Property Contract Price = $450000, Down Payment % = 20 %), the engine returns 104400 $ (Estimated Buyer Cash to Close). Alongside that headline metric, it reports Down Payment: $90,000.00 and Closing & Prepaid Costs: $14,400.00."
    },
    {
      "question": "If Property Contract Price changes from $450000 to $562500, how does Home Buyer & Seller Closing Costs Estimator shift?",
      "answer": "Holding other Home Buyer & Seller Closing Costs Estimator fields at their baseline values and changing Property Contract Price from $450000 to $562500 shifts the primary output from 104400 $ to 130500 $. Testing Property Contract Price alongside Transaction Role shows how sensitive estimated buyer cash to close is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Home Buyer & Seller Closing Costs Estimator Calculator?",
      "answer": "Valid numeric bounds include Property Contract Price (1000 to 1B+) and Down Payment % (0 to 100); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Compound Interest Reference — SEC Investor.gov (U.S. Securities and Exchange Commission, https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest)."
    }
  ],
  "reverse-mortgage-hecm-calculator": [
    {
      "question": "What value does HECM Reverse Mortgage Principal Limit Calculator return for the baseline scenario?",
      "answer": "The HECM Reverse Mortgage Principal Limit Calculator evaluates Net Proceeds = min(Value, FHA Limit) × PLF − Existing Mortgage − Closing Costs. With default inputs (Appraised Home Value = $550000, Youngest Borrower Age (Min 62) = 72 yrs, Existing Mortgage to Pay Off = $85000), the engine returns 157750 $ (Estimated Net HECM Proceeds / Line). Alongside that headline metric, it reports Principal Limit Factor (Est. PLF): 47.5% and Gross Principal Limit: $261,250.00."
    },
    {
      "question": "Compare HECM Reverse Mortgage Principal Limit output at $550000 versus $687500 for Appraised Home Value.",
      "answer": "Holding other HECM Reverse Mortgage Principal Limit fields at their baseline values and changing Appraised Home Value from $550000 to $687500 shifts the primary output from 157750 $ to 223062.5 $. Testing Appraised Home Value alongside Youngest Borrower Age (Min 62) shows how sensitive estimated net hecm proceeds / line is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind HECM Reverse Mortgage Principal Limit Calculator?",
      "answer": "Valid numeric bounds include Appraised Home Value (50000 to 1B+) and Youngest Borrower Age (Min 62) (62 to 99); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Owning a Home & Mortgage Tools — CFPB (Consumer Financial Protection Bureau, https://www.consumerfinance.gov/consumer-tools/mortgages/)."
    }
  ],
  "student-loan-ibr-save-calculator": [
    {
      "question": "Calculate Student Loan Income-Driven Repayment (IDR): what formula and default inputs drive the primary output?",
      "answer": "The Student Loan Income-Driven Repayment (IDR) Calculator evaluates Monthly Payment = max(0, (AGI − 1.5 × Federal Poverty Line) × IDR% / 12). With default inputs (Household Adjusted Gross Income (AGI) = $68000, Household Family Size = 1, IDR Discretionary Income % (10% or 15%) = 10 %), the engine returns 371.04 $ / month (Estimated IDR Monthly Payment). Alongside that headline metric, it reports 150% Poverty Exclusion: $23,475.00 and Discretionary Income: $44,525.00."
    },
    {
      "question": "Changing Household Adjusted Gross Income (AGI) to $85000: what happens to Student Loan Income-Driven Repayment (IDR) Calculator?",
      "answer": "Holding other Student Loan Income-Driven Repayment (IDR) fields at their baseline values and changing Household Adjusted Gross Income (AGI) from $68000 to $85000 shifts the primary output from 371.04 $ / month to 512.71 $ / month. Testing Household Adjusted Gross Income (AGI) alongside Household Family Size shows how sensitive estimated idr monthly payment is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Student Loan Income-Driven Repayment (IDR) Calculator?",
      "answer": "Valid numeric bounds include Household Adjusted Gross Income (AGI) (0 to 1B+) and Household Family Size (1 to 15); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Student Loans — CFPB (Consumer Financial Protection Bureau, https://www.consumerfinance.gov/consumer-tools/student-loans/)."
    }
  ],
  "credit-utilization-ratio-calculator": [
    {
      "question": "Using Credit Utilization Ratio & Paydown Target defaults, what result does the governing formula produce?",
      "answer": "The Credit Utilization Ratio & Paydown Target Calculator evaluates Utilization % = Total Revolving Balances / Total Credit Limits. With default inputs (Current Total Credit Card Balances = $6800, Combined Revolving Credit Limits = $20000, Target Utilization % (Recommended ≤10% or <30%) = 9.5 %), the engine returns 34 % (Current Credit Utilization). Alongside that headline metric, it reports Score Impact Tier: Elevated (Score Drag) and Paydown to Hit 9.5%: $4,900.00."
    },
    {
      "question": "Compare Credit Utilization Ratio & Paydown Target output at $6800 versus $8500 for Current Total Credit Card Balances.",
      "answer": "Holding other Credit Utilization Ratio & Paydown Target fields at their baseline values and changing Current Total Credit Card Balances from $6800 to $8500 shifts the primary output from 34 % to 42.5 %. Testing Current Total Credit Card Balances alongside Combined Revolving Credit Limits shows how sensitive current credit utilization is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Credit Utilization Ratio & Paydown Target Calculator?",
      "answer": "Valid numeric bounds include Current Total Credit Card Balances (0 to 1B+) and Combined Revolving Credit Limits (1 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Compound Interest Reference — SEC Investor.gov (U.S. Securities and Exchange Commission, https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest)."
    }
  ],
  "minimum-payment-trap-calculator": [
    {
      "question": "What value does Credit Card Minimum Payment Trap Calculator return for the baseline scenario?",
      "answer": "The Credit Card Minimum Payment Trap Calculator evaluates Min Payment = max(Floor $, Balance × Min% + Monthly Interest). With default inputs (Credit Card Balance = $5500, Purchase APR = 22.99 %, Minimum Payment % of Balance = 2 %), the engine returns 100 years (Payoff Time (1200 months)). Alongside that headline metric, it reports Total Interest Paid: $79,614.77 and Total Out-of-Pocket Paid: $85,114.77."
    },
    {
      "question": "Sensitivity check for Credit Card Minimum Payment Trap: moving Credit Card Balance from $5500 to $4125.",
      "answer": "Holding other Credit Card Minimum Payment Trap fields at their baseline values and changing Credit Card Balance from $5500 to $4125 shifts the primary output from 100 years to 98.8 years. Testing Credit Card Balance alongside Purchase APR shows how sensitive payoff time (1200 months) is across realistic scenarios."
    },
    {
      "question": "Where do the Credit Card Minimum Payment Trap conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Credit Card Balance (10 to 100000000) and Purchase APR (0 to 60); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Credit Cards — CFPB (Consumer Financial Protection Bureau, https://www.consumerfinance.gov/consumer-tools/credit-cards/)."
    }
  ],
  "personal-loan-origination-apr-calculator": [
    {
      "question": "Inside the Personal Loan Origination Fee & True APR Calculator, how is True Regulation Z APR evaluated from baseline values?",
      "answer": "The Personal Loan Origination Fee & True APR Calculator evaluates Net Proceeds = Principal × (1 − Origination%) solved vs Monthly Payment. With default inputs (Gross Loan Face Amount = $25000, Stated Note Interest Rate = 10.5 %, Upfront Origination Fee = 4.5 %), the engine returns 12.96 % APR (True Regulation Z APR). Alongside that headline metric, it reports Upfront Origination Fee: $1,125.00 and Net Cash Received: $23,875.00."
    },
    {
      "question": "If Stated Note Interest Rate changes from 10.5 % to 13.13 %, how does Personal Loan Origination Fee & True APR shift?",
      "answer": "Holding other Personal Loan Origination Fee & True APR fields at their baseline values and changing Stated Note Interest Rate from 10.5 % to 13.13 % shifts the primary output from 12.96 % APR to 15.65 % APR. Testing Stated Note Interest Rate alongside Gross Loan Face Amount shows how sensitive true regulation z apr is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Personal Loan Origination Fee & True APR?",
      "answer": "Valid numeric bounds include Gross Loan Face Amount (500 to 100000000) and Stated Note Interest Rate (0 to 50); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Credit Cards — CFPB (Consumer Financial Protection Bureau, https://www.consumerfinance.gov/consumer-tools/credit-cards/)."
    }
  ],
  "payday-loan-apr-calculator": [
    {
      "question": "What value does Short-Term Fee / Payday Loan True APR Calculator return for the baseline scenario?",
      "answer": "The Short-Term Fee / Payday Loan True APR Calculator evaluates Nominal APR = (Finance Charge / Loan Amount) × (365 / Days). With default inputs (Amount Borrowed = $500, Flat Fee / Finance Charge = $75, Repayment Term = 14 days), the engine returns 391.07 % APR (Annualized Nominal APR). Alongside that headline metric, it reports Period Cost %: 15% and Total Repayment Due: $575.00."
    },
    {
      "question": "Compare Short-Term Fee / Payday Loan True APR output at $500 versus $625 for Amount Borrowed.",
      "answer": "Holding other Short-Term Fee / Payday Loan True APR fields at their baseline values and changing Amount Borrowed from $500 to $625 shifts the primary output from 391.07 % APR to 312.86 % APR. Testing Amount Borrowed alongside Flat Fee / Finance Charge shows how sensitive annualized nominal apr is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Short-Term Fee / Payday Loan True APR Calculator?",
      "answer": "Valid numeric bounds include Amount Borrowed (10 to 10000000) and Flat Fee / Finance Charge (0 to 10000000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Credit Cards — CFPB (Consumer Financial Protection Bureau, https://www.consumerfinance.gov/consumer-tools/credit-cards/)."
    }
  ],
  "car-depreciation-resale-calculator": [
    {
      "question": "Inside the Vehicle 5-Year Depreciation & Resale Value Calculator, how is Estimated Resale Value (Year 5) evaluated from baseline values?",
      "answer": "The Vehicle 5-Year Depreciation & Resale Value Calculator evaluates Value(t) = MSRP × (1 − Year1%) × (1 − Annual%)^(t − 1). With default inputs (Vehicle Purchase Price = $42000, First-Year Depreciation Drop = 20 %, Annual Drop (Years 2+) = 14 %), the engine returns 18379.47 $ (Estimated Resale Value (Year 5)). Alongside that headline metric, it reports Cumulative Value Lost: $23,620.53 (56.2%) and Monthly Depreciation Cost: $393.68 / mo."
    },
    {
      "question": "Compare Vehicle 5-Year Depreciation & Resale Value output at $42000 versus $52500 for Vehicle Purchase Price.",
      "answer": "Holding other Vehicle 5-Year Depreciation & Resale Value fields at their baseline values and changing Vehicle Purchase Price from $42000 to $52500 shifts the primary output from 18379.47 $ to 22974.34 $. Testing Vehicle Purchase Price alongside First-Year Depreciation Drop shows how sensitive estimated resale value (year 5) is across realistic scenarios."
    },
    {
      "question": "Where do the Vehicle 5-Year Depreciation & Resale Value conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Vehicle Purchase Price (500 to 100000000) and First-Year Depreciation Drop (0 to 60); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Compound Interest Reference — SEC Investor.gov (U.S. Securities and Exchange Commission, https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest)."
    }
  ],
  "auto-lease-money-factor-calculator": [
    {
      "question": "Inside the Auto Lease Money Factor & Payment Calculator, how is Monthly Lease Payment (Incl. Tax) evaluated from baseline values?",
      "answer": "The Auto Lease Money Factor & Payment Calculator evaluates Monthly Lease = Depreciation + Rent Charge; APR ≈ Money Factor × 2400. With default inputs (Vehicle MSRP = $45000, Negotiated Cap Cost (After Down/Rebates) = $41500, Residual Value % of MSRP = 58 %), the engine returns 638.55 $ / month (Monthly Lease Payment (Incl. Tax)). Alongside that headline metric, it reports Pre-Tax Base Lease Payment: $596.78 and Equivalent Finance APR: 6%."
    },
    {
      "question": "Changing Vehicle MSRP to $56250: what happens to Auto Lease Money Factor & Payment Calculator?",
      "answer": "Holding other Auto Lease Money Factor & Payment fields at their baseline values and changing Vehicle MSRP from $45000 to $56250 shifts the primary output from 638.55 $ / month to 462.07 $ / month. Testing Vehicle MSRP alongside Negotiated Cap Cost (After Down/Rebates) shows how sensitive monthly lease payment (incl. tax) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Auto Lease Money Factor & Payment Calculator?",
      "answer": "Valid numeric bounds include Vehicle MSRP (1000 to 100000000) and Negotiated Cap Cost (After Down/Rebates) (500 to 100000000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Auto Loans — CFPB (Consumer Financial Protection Bureau, https://www.consumerfinance.gov/consumer-tools/auto-loans/)."
    }
  ],
  "ev-vs-gas-car-cost-calculator": [
    {
      "question": "Using EV vs Gas Car Fuel & Ownership Cost defaults, what result does the governing formula produce?",
      "answer": "The EV vs Gas Car Fuel & Ownership Cost Calculator evaluates EV Annual Fuel = (Miles / mi_per_kWh) × $/kWh | Gas = (Miles / MPG) × $/gal. With default inputs (Annual Miles Driven = 13500 mi, EV Efficiency = 3.6 mi/kWh, Home Electricity Rate = $0.16 /kWh), the engine returns 5678.57 $ (5-Year Fuel Cost Savings (EV vs Gas)). Alongside that headline metric, it reports EV Annual Electricity Cost: $600.00/yr (4.4¢/mi) and Gas Car Annual Fuel Cost: $1,735.71/yr (12.9¢/mi)."
    },
    {
      "question": "Changing Annual Miles Driven to 16875 mi: what happens to EV vs Gas Car Fuel & Ownership Cost Calculator?",
      "answer": "Holding other EV vs Gas Car Fuel & Ownership Cost fields at their baseline values and changing Annual Miles Driven from 13500 mi to 16875 mi shifts the primary output from 5678.57 $ to 7098.21 $. Testing Annual Miles Driven alongside EV Efficiency shows how sensitive 5-year fuel cost savings (ev vs gas) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind EV vs Gas Car Fuel & Ownership Cost Calculator?",
      "answer": "Valid numeric bounds include Annual Miles Driven (100 to 200000) and EV Efficiency (0.5 to 10); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Compound Interest Reference — SEC Investor.gov (U.S. Securities and Exchange Commission, https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest)."
    }
  ],
  "isa-uk-savings-growth-calculator": [
    {
      "question": "Using UK ISA Tax-Free Savings Growth Calculator (2026/27) defaults, what result does the governing formula produce?",
      "answer": "The UK ISA Tax-Free Savings Growth Calculator (2026/27) evaluates 2026/27 UK Adult ISA Allowance = £20,000/yr Tax-Free Growth. With default inputs (Existing ISA Balance = £25000, Annual ISA Contribution (Cap £20,000) = £15000, Investment Horizon = 15 years), the engine returns 427028.57 £ (Projected Tax-Free UK ISA Pot). Alongside that headline metric, it reports Total Contributions Made: £250,000.00 and Tax-Shield Advantage vs GIA: £44,956.79."
    },
    {
      "question": "Sensitivity check for UK ISA Tax-Free Savings Growth Calculator (2026/27): moving Existing ISA Balance from £25000 to £31250.",
      "answer": "Holding other UK ISA Tax-Free Savings Growth Calculator (2026/27) fields at their baseline values and changing Existing ISA Balance from £25000 to £31250 shifts the primary output from 427028.57 £ to 443102.57 £. Testing Existing ISA Balance alongside Annual ISA Contribution (Cap £20,000) shows how sensitive projected tax-free uk isa pot is across realistic scenarios."
    },
    {
      "question": "Before relying on UK ISA Tax-Free Savings Growth Calculator (2026/27) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Existing ISA Balance (0 to 1B+) and Annual ISA Contribution (Cap £20,000) (0 to 20000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: HM Revenue & Customs (HMRC) Tax Rates, Allowances & Guidance (2026–27) (GOV.UK / HMRC, https://www.gov.uk/government/organisations/hm-revenue-customs)."
    }
  ],
  "lifetime-isa-lisa-bonus-calculator": [
    {
      "question": "Inside the UK Lifetime ISA (LISA) 25% Bonus Calculator (2026/27), how is Projected UK LISA Balance evaluated from baseline values?",
      "answer": "The UK Lifetime ISA (LISA) 25% Bonus Calculator (2026/27) evaluates Govt Bonus = 25% of Contribution up to £1,000/yr (£4,000 cap). With default inputs (Current LISA Balance = £5000, Annual LISA Deposit (Max £4,000) = £4000, Years Until Home Purchase / Age 60 = 5 years), the engine returns 33584.46 £ (Projected UK LISA Balance). Alongside that headline metric, it reports Annual 25% Govt Bonus: £1,000.00/yr and Cumulative Free Govt Bonus: £5,000.00."
    },
    {
      "question": "Compare UK Lifetime ISA (LISA) 25% Bonus Calculator (2026/27) output at £5000 versus £6250 for Current LISA Balance.",
      "answer": "Holding other UK Lifetime ISA (LISA) 25% Bonus Calculator (2026/27) fields at their baseline values and changing Current LISA Balance from £5000 to £6250 shifts the primary output from 33584.46 £ to 35142.19 £. Testing Current LISA Balance alongside Annual LISA Deposit (Max £4,000) shows how sensitive projected uk lisa balance is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the UK Lifetime ISA (LISA) 25% Bonus Calculator (2026/27)?",
      "answer": "Valid numeric bounds include Current LISA Balance (0 to 100000000) and Annual LISA Deposit (Max £4,000) (0 to 4000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Lifetime ISA (HM Revenue & Customs (GOV.UK), https://www.gov.uk/lifetime-isa)."
    }
  ],
  "fhsa-canada-first-home-calculator": [
    {
      "question": "Using Canada FHSA Tax Savings & First Home Calculator (2026) defaults, what result does the governing formula produce?",
      "answer": "The Canada FHSA Tax Savings & First Home Calculator (2026) evaluates Max $8,000/yr & $40,000 Lifetime Contribution + Tax Refund. With default inputs (Current FHSA Balance = C$8000, Annual Contribution (Max $8,000) = C$8000, Years to Home Purchase (Max 15 yrs) = 5 years), the engine returns 48225.56 C$ (Projected Tax-Free Home Down Payment). Alongside that headline metric, it reports Cumulative Tax Refund Generated: C$10,080.00 and Total Lifetime Contributed (vs $40k Cap): C$40,000.00."
    },
    {
      "question": "If Current FHSA Balance changes from C$8000 to C$10000, how does Canada FHSA Tax Savings & First Home Calculator (2026) shift?",
      "answer": "Holding other Canada FHSA Tax Savings & First Home Calculator (2026) fields at their baseline values and changing Current FHSA Balance from C$8000 to C$10000 shifts the primary output from 48225.56 C$ to 48573.12 C$. Testing Current FHSA Balance alongside Annual Contribution (Max $8,000) shows how sensitive projected tax-free home down payment is across realistic scenarios."
    },
    {
      "question": "Before relying on Canada FHSA Tax Savings & First Home Calculator (2026) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Current FHSA Balance (0 to 200000) and Annual Contribution (Max $8,000) (0 to 8000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Verify current statutory thresholds directly with your national tax or revenue authority before filing."
    }
  ],
  "resp-canada-cesg-grant-calculator": [
    {
      "question": "What value does Canada RESP & 20% CESG Grant Education Calculator return for the baseline scenario?",
      "answer": "The Canada RESP & 20% CESG Grant Education Calculator evaluates CESG = 20% of first $2,500/yr ($500/yr up to $7,200 lifetime). With default inputs (Current RESP Balance = C$4000, Annual Family Contribution = C$2500, Years Until Post-Secondary = 14 years), the engine returns 75871.53 C$ (Projected RESP Education Fund). Alongside that headline metric, it reports Total CESG Grants Received (Cap $7,200): C$7,000.00 and Family Contributions (Cap $50,000): C$39,000.00."
    },
    {
      "question": "Compare Canada RESP & 20% CESG Grant Education output at C$4000 versus C$5000 for Current RESP Balance.",
      "answer": "Holding other Canada RESP & 20% CESG Grant Education fields at their baseline values and changing Current RESP Balance from C$4000 to C$5000 shifts the primary output from 75871.53 C$ to 78132.43 C$. Testing Current RESP Balance alongside Annual Family Contribution shows how sensitive projected resp education fund is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Canada RESP & 20% CESG Grant Education?",
      "answer": "Valid numeric bounds include Current RESP Balance (0 to 100000) and Annual Family Contribution (0 to 50000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Canada Revenue Agency (CRA) Tax Rates, RRSP/TFSA/FHSA Limits (2026) (Government of Canada / CRA, https://www.canada.ca/en/revenue-agency.html)."
    }
  ],
  "australian-fhss-super-calculator": [
    {
      "question": "What value does Australia First Home Super Saver (FHSS) Calculator return for the baseline scenario?",
      "answer": "The Australia First Home Super Saver (FHSS) Calculator evaluates Max $15,000/yr ($50,000 total) taxed at 15% vs Marginal Tax Rate. With default inputs (Annual Concessional Super Sacrifice (Max A$15k) = A$15000, Contribution Years = 3 years, Personal Marginal Tax + 2% Medicare Levy = 32 %), the engine returns 43064.29 A$ (Net Estimated FHSS Deposit Released). Alongside that headline metric, it reports Tax Advantage vs Outside Super: +A$12,464.29 and Gross Pre-Tax Contributions (Max $50k): A$45,000.00."
    },
    {
      "question": "Changing Annual Concessional Super Sacrifice (Max A$15k) to A$11250: what happens to Australia First Home Super Saver (FHSS) Calculator?",
      "answer": "Holding other Australia First Home Super Saver (FHSS) fields at their baseline values and changing Annual Concessional Super Sacrifice (Max A$15k) from A$15000 to A$11250 shifts the primary output from 43064.29 A$ to 32298.22 A$. Testing Annual Concessional Super Sacrifice (Max A$15k) alongside Contribution Years shows how sensitive net estimated fhss deposit released is across realistic scenarios."
    },
    {
      "question": "Before relying on Australia First Home Super Saver (FHSS) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Annual Concessional Super Sacrifice (Max A$15k) (0 to 15000) and Contribution Years (1 to 10); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Australian Taxation Office (ATO) Tax & Super Thresholds (FY 2026–27) (Australian Taxation Office, https://www.ato.gov.au/)."
    }
  ],
  "kiwisaver-retirement-projection-calculator": [
    {
      "question": "What value does New Zealand KiwiSaver Projection Calculator (2026) return for the baseline scenario?",
      "answer": "The New Zealand KiwiSaver Projection Calculator (2026) evaluates Annual Inflow = Employee + Employer (net ESCT) + Annual Govt Credit. With default inputs (Current KiwiSaver Balance = NZ$35000, Gross Annual Salary = NZ$85000, Your Contribution Rate (3%–10%) = 4 %), the engine returns 446271.67 NZ$ (Projected KiwiSaver Balance @ 65). Alongside that headline metric, it reports Annual Combined Inflow: NZ$6,115.10/yr and Employer Net Match (After ESCT): NZ$2,454.38/yr."
    },
    {
      "question": "Sensitivity check for New Zealand KiwiSaver Projection Calculator (2026): moving Current KiwiSaver Balance from NZ$35000 to NZ$43750.",
      "answer": "Holding other New Zealand KiwiSaver Projection Calculator (2026) fields at their baseline values and changing Current KiwiSaver Balance from NZ$35000 to NZ$43750 shifts the primary output from 446271.67 NZ$ to 479638.85 NZ$. Testing Current KiwiSaver Balance alongside Gross Annual Salary shows how sensitive projected kiwisaver balance @ 65 is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for New Zealand KiwiSaver Projection Calculator (2026)?",
      "answer": "Valid numeric bounds include Current KiwiSaver Balance (0 to 1B+) and Gross Annual Salary (0 to 100000000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: KiwiSaver Overview and Contributions (Inland Revenue New Zealand (IRD), https://www.ird.govt.nz/kiwisaver)."
    }
  ],
  "bond-duration-convexity-calculator": [
    {
      "question": "Using Bond Duration & Interest Rate Sensitivity defaults, what result does the governing formula produce?",
      "answer": "The Bond Duration & Interest Rate Sensitivity Calculator evaluates Modified Duration = Macaulay / (1 + y/m) | ΔP/P ≈ −D_mod × Δy. With default inputs (Bond Par Value = $1000, Annual Coupon Rate = 5 %, Current Yield to Maturity (YTM) = 6 %), the engine returns 7.665 years (Modified Duration). Alongside that headline metric, it reports Macaulay Duration: 7.895 yrs and Current Fair Bond Price: $925.61."
    },
    {
      "question": "Sensitivity check for Bond Duration & Interest Rate Sensitivity: moving Annual Coupon Rate from 5 % to 6.25 %.",
      "answer": "Holding other Bond Duration & Interest Rate Sensitivity fields at their baseline values and changing Annual Coupon Rate from 5 % to 6.25 % shifts the primary output from 7.665 years to 7.387 years. Testing Annual Coupon Rate alongside Bond Par Value shows how sensitive modified duration is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Bond Duration & Interest Rate Sensitivity?",
      "answer": "Valid numeric bounds include Bond Par Value (10 to 1B+) and Annual Coupon Rate (0 to 30); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Yield to Maturity — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Yield_to_maturity)."
    }
  ],
  "treasury-bill-discount-yield-calculator": [
    {
      "question": "Inside the US Treasury Bill Discount & Investment Yield Calculator, how is Bond Equivalent Investment Yield (BEY) evaluated from baseline values?",
      "answer": "The US Treasury Bill Discount & Investment Yield Calculator evaluates Discount Yield = ((Par − P)/Par) × (360/d) | BEY = ((Par − P)/P) × (365/d). With default inputs (T-Bill Par (Maturity) Value = $10000, Purchase Price = $9780, Days to Maturity (e.g., 28, 91, 182, 364) = 182 days), the engine returns 4.511 % (Bond Equivalent Investment Yield (BEY)). Alongside that headline metric, it reports Bank Discount Yield (360-day): 4.352% and Effective Annualized Yield (APY): 4.562%."
    },
    {
      "question": "Compare US Treasury Bill Discount & Investment Yield output at $10000 versus $12500 for T-Bill Par (Maturity) Value.",
      "answer": "Holding other US Treasury Bill Discount & Investment Yield fields at their baseline values and changing T-Bill Par (Maturity) Value from $10000 to $12500 shifts the primary output from 4.511 % to 55.777 %. Testing T-Bill Par (Maturity) Value alongside Purchase Price shows how sensitive bond equivalent investment yield (bey) is across realistic scenarios."
    },
    {
      "question": "Before relying on US Treasury Bill Discount & Investment Yield figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include T-Bill Par (Maturity) Value (100 to 1B+) and Purchase Price (1 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Yield to Maturity — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Yield_to_maturity)."
    }
  ],
  "wacc-cost-of-capital-calculator": [
    {
      "question": "Explain the WACC (Weighted Average Cost of Capital) equation and its worked default output.",
      "answer": "The WACC (Weighted Average Cost of Capital) Calculator evaluates WACC = (E/V)×Re + (D/V)×Rd×(1 − Tax). With default inputs (Market Value of Equity (E) = $8000000, Market Value of Debt (D) = $2000000, Cost of Equity (Re) = 10.5 %), the engine returns 9.35 % (Weighted Average Cost of Capital (WACC)). Alongside that headline metric, it reports Equity Weight (E / V): 80% and Debt Weight (D / V): 20%."
    },
    {
      "question": "If Market Value of Equity (E) changes from $8000000 to $10000000, how does WACC (Weighted Average Cost of Capital) shift?",
      "answer": "Holding other WACC (Weighted Average Cost of Capital) fields at their baseline values and changing Market Value of Equity (E) from $8000000 to $10000000 shifts the primary output from 9.35 % to 9.54 %. Testing Market Value of Equity (E) alongside Market Value of Debt (D) shows how sensitive weighted average cost of capital (wacc) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for WACC (Weighted Average Cost of Capital)?",
      "answer": "Valid numeric bounds include Market Value of Equity (E) (0 to 1B+) and Market Value of Debt (D) (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Weighted Average Cost of Capital — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Weighted_average_cost_of_capital)."
    }
  ],
  "ebitda-margin-valuation-calculator": [
    {
      "question": "Under default settings, what Annual EBITDA does EBITDA Margin & Enterprise Valuation yield?",
      "answer": "The EBITDA Margin & Enterprise Valuation Calculator evaluates EBITDA = Operating Income (EBIT) + D&A | EV = EBITDA × Multiple. With default inputs (Annual Revenue = $5000000, Operating Income (EBIT) = $850000, Depreciation & Amortization (D&A) = $250000), the engine returns 1100000 $ (Annual EBITDA). Alongside that headline metric, it reports EBITDA Margin %: 22% and Implied Enterprise Value (8.5×): $9,350,000.00."
    },
    {
      "question": "If Operating Income (EBIT) changes from $850000 to $1062500, how does EBITDA Margin & Enterprise Valuation shift?",
      "answer": "Holding other EBITDA Margin & Enterprise Valuation fields at their baseline values and changing Operating Income (EBIT) from $850000 to $1062500 shifts the primary output from 1100000 $ to 1312500 $. Testing Operating Income (EBIT) alongside Annual Revenue shows how sensitive annual ebitda is across realistic scenarios."
    },
    {
      "question": "Before relying on EBITDA Margin & Enterprise Valuation figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Annual Revenue (1 to 1B+) and Operating Income (EBIT) (-10000000000000 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: EBITDA — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/EBITDA)."
    }
  ],
  "free-cash-flow-fcf-calculator": [
    {
      "question": "Inside the Free Cash Flow (FCF) & FCFF Calculator, how is Unlevered / Levered FCF (CFO − CapEx) evaluated from baseline values?",
      "answer": "The Free Cash Flow (FCF) & FCFF Calculator evaluates FCF = Operating Cash Flow − CapEx | FCFF = EBIT(1−T) + D&A − CapEx − ΔNWC. With default inputs (Cash Flow from Operations (CFO) = $1450000, Capital Expenditures (CapEx) = $380000, Annual Revenue (for FCF Margin) = $8000000), the engine returns 1070000 $ (Unlevered / Levered FCF (CFO − CapEx)). Alongside that headline metric, it reports FCF Margin (% of Revenue): 13.38% and Free Cash Flow to Equity (FCFE): $970,000.00."
    },
    {
      "question": "Compare Free Cash Flow (FCF) & FCFF output at $1450000 versus $1812500 for Cash Flow from Operations (CFO).",
      "answer": "Holding other Free Cash Flow (FCF) & FCFF fields at their baseline values and changing Cash Flow from Operations (CFO) from $1450000 to $1812500 shifts the primary output from 1070000 $ to 1432500 $. Testing Cash Flow from Operations (CFO) alongside Capital Expenditures (CapEx) shows how sensitive unlevered / levered fcf (cfo − capex) is across realistic scenarios."
    },
    {
      "question": "Where do the Free Cash Flow (FCF) & FCFF conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Cash Flow from Operations (CFO) (-10000000000000 to 1B+) and Capital Expenditures (CapEx) (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: EBITDA — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/EBITDA)."
    }
  ],
  "dcf-intrinsic-value-calculator": [
    {
      "question": "Inside the Discounted Cash Flow (DCF) Intrinsic Value Calculator, how is Intrinsic Equity Value Per Share evaluated from baseline values?",
      "answer": "The Discounted Cash Flow (DCF) Intrinsic Value Calculator evaluates EV = Σ FCF_t/(1+r)^t + TV/(1+r)^N, TV = FCF_N(1+g)/(r−g). With default inputs (Current Annual Free Cash Flow (FCF₀) = $5000000, 5-Year Annual FCF Growth Rate = 10 %, Discount Rate (WACC) = 9.5 %), the engine returns 104.25 $ / share (Intrinsic Equity Value Per Share). Alongside that headline metric, it reports Total Implied Equity Value: $104,245,737.93 and Enterprise Value (PV Stage + TV): $100,245,737.93."
    },
    {
      "question": "Compare Discounted Cash Flow (DCF) Intrinsic Value output at $5000000 versus $6250000 for Current Annual Free Cash Flow (FCF₀).",
      "answer": "Holding other Discounted Cash Flow (DCF) Intrinsic Value fields at their baseline values and changing Current Annual Free Cash Flow (FCF₀) from $5000000 to $6250000 shifts the primary output from 104.25 $ / share to 129.31 $ / share. Testing Current Annual Free Cash Flow (FCF₀) alongside 5-Year Annual FCF Growth Rate shows how sensitive intrinsic equity value per share is across realistic scenarios."
    },
    {
      "question": "Where do the Discounted Cash Flow (DCF) Intrinsic Value conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Current Annual Free Cash Flow (FCF₀) (0 to 1B+) and 5-Year Annual FCF Growth Rate (-20 to 100); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: EBITDA — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/EBITDA)."
    }
  ],
  "working-capital-ratio-calculator": [
    {
      "question": "Under default settings, what Current Liquidity Ratio does Working Capital, Current & Quick Ratio yield?",
      "answer": "The Working Capital, Current & Quick Ratio Calculator evaluates NWC = Current Assets − Current Liabilities | Quick = (CA − Inventory) / CL. With default inputs (Cash & Marketable Securities = $320000, Accounts Receivable = $280000, Inventory & Prepaids = $250000), the engine returns 2.13 × (Current Liquidity Ratio). Alongside that headline metric, it reports Net Working Capital (NWC): $450,000.00 and Quick (Acid-Test) Ratio: 1.5×."
    },
    {
      "question": "Compare Working Capital, Current & Quick Ratio output at $320000 versus $400000 for Cash & Marketable Securities.",
      "answer": "Holding other Working Capital, Current & Quick Ratio fields at their baseline values and changing Cash & Marketable Securities from $320000 to $400000 shifts the primary output from 2.13 × to 2.33 ×. Testing Cash & Marketable Securities alongside Accounts Receivable shows how sensitive current liquidity ratio is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Working Capital, Current & Quick Ratio?",
      "answer": "Valid numeric bounds include Cash & Marketable Securities (0 to 1B+) and Accounts Receivable (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "cash-conversion-cycle-calculator": [
    {
      "question": "Inside the Cash Conversion Cycle (CCC = DIO + DSO − DPO) Calculator, how is Net Cash Conversion Cycle evaluated from baseline values?",
      "answer": "The Cash Conversion Cycle (CCC = DIO + DSO − DPO) Calculator evaluates CCC = DIO + DSO − DPO. With default inputs (Days Inventory Outstanding (DIO) = 55 days, Days Sales Outstanding (DSO) = 42 days, Days Payable Outstanding (DPO) = 38 days), the engine returns 59 days (Net Cash Conversion Cycle). Alongside that headline metric, it reports Operating Cycle (DIO + DSO): 97 days and Working Capital Profile: Cash-Tied Working Capital."
    },
    {
      "question": "Compare Cash Conversion Cycle (CCC = DIO + DSO − DPO) output at 55 days versus 68.75 days for Days Inventory Outstanding (DIO).",
      "answer": "Holding other Cash Conversion Cycle (CCC = DIO + DSO − DPO) fields at their baseline values and changing Days Inventory Outstanding (DIO) from 55 days to 68.75 days shifts the primary output from 59 days to 72.8 days. Testing Days Inventory Outstanding (DIO) alongside Days Sales Outstanding (DSO) shows how sensitive net cash conversion cycle is across realistic scenarios."
    },
    {
      "question": "Where do the Cash Conversion Cycle (CCC = DIO + DSO − DPO) conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Days Inventory Outstanding (DIO) (0 to 1000) and Days Sales Outstanding (DSO) (0 to 1000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "inventory-turnover-days-calculator": [
    {
      "question": "Calculate Inventory Turnover Ratio & Days Sales of Inventory: what formula and default inputs drive the primary output?",
      "answer": "The Inventory Turnover Ratio & Days Sales of Inventory Calculator evaluates Turnover = COGS / Avg Inventory | DSI = 365 / Turnover. With default inputs (Annual Cost of Goods Sold (COGS) = $1800000, Beginning Inventory = $260000, Ending Inventory = $340000), the engine returns 6 turns / yr (Annual Inventory Turnover). Alongside that headline metric, it reports Days Sales of Inventory (DSI): 60.8 days and Average Inventory Value: $300,000.00."
    },
    {
      "question": "Compare Inventory Turnover Ratio & Days Sales of Inventory output at $1800000 versus $2250000 for Annual Cost of Goods Sold (COGS).",
      "answer": "Holding other Inventory Turnover Ratio & Days Sales of Inventory fields at their baseline values and changing Annual Cost of Goods Sold (COGS) from $1800000 to $2250000 shifts the primary output from 6 turns / yr to 7.5 turns / yr. Testing Annual Cost of Goods Sold (COGS) alongside Beginning Inventory shows how sensitive annual inventory turnover is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Inventory Turnover Ratio & Days Sales of Inventory Calculator?",
      "answer": "Valid numeric bounds include Annual Cost of Goods Sold (COGS) (0 to 1B+) and Beginning Inventory (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "eoq-economic-order-quantity-calculator": [
    {
      "question": "Under default settings, what Optimal Order Quantity (EOQ) does Economic Order Quantity (EOQ) & Reorder yield?",
      "answer": "The Economic Order Quantity (EOQ) & Reorder Calculator evaluates EOQ = √(2 × D × S / H). With default inputs (Annual Unit Demand (D) = 12000 units, Fixed Order / Setup Cost (S) = $125, Annual Holding Cost / Unit (H) = $4.5), the engine returns 816 units / order (Optimal Order Quantity (EOQ)). Alongside that headline metric, it reports Orders Placed Per Year: 14.7 and Minimum Annual Order + Holding Cost: $3,674.23."
    },
    {
      "question": "If Annual Unit Demand (D) changes from 12000 units to 15000 units, how does Economic Order Quantity (EOQ) & Reorder shift?",
      "answer": "Holding other Economic Order Quantity (EOQ) & Reorder fields at their baseline values and changing Annual Unit Demand (D) from 12000 units to 15000 units shifts the primary output from 816 units / order to 913 units / order. Testing Annual Unit Demand (D) alongside Fixed Order / Setup Cost (S) shows how sensitive optimal order quantity (eoq) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Economic Order Quantity (EOQ) & Reorder Calculator?",
      "answer": "Valid numeric bounds include Annual Unit Demand (D) (1 to 1B+) and Fixed Order / Setup Cost (S) (0 to 100000000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "safety-stock-reorder-calculator": [
    {
      "question": "Explain the Supply Chain Safety Stock & Service Level equation and its worked default output.",
      "answer": "The Supply Chain Safety Stock & Service Level Calculator evaluates SS = Z × √(L × σ_D² + D̄² × σ_L²). With default inputs (Average Daily Demand (D̄) = 85 units/day, Daily Demand Std Dev (σ_D) = 18 units/day, Average Lead Time (L) = 12 days), the engine returns 365 units (Recommended Safety Stock (95% Service)). Alongside that headline metric, it reports Reorder Point (ROP): 1385 units and Expected Lead-Time Demand: 1020 units."
    },
    {
      "question": "Changing Average Daily Demand (D̄) to 106.25 units/day: what happens to Supply Chain Safety Stock & Service Level Calculator?",
      "answer": "Holding other Supply Chain Safety Stock & Service Level fields at their baseline values and changing Average Daily Demand (D̄) from 85 units/day to 106.25 units/day shifts the primary output from 365 units to 449 units. Testing Average Daily Demand (D̄) alongside Daily Demand Std Dev (σ_D) shows how sensitive recommended safety stock (95% service) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Supply Chain Safety Stock & Service Level Calculator?",
      "answer": "Valid numeric bounds include Average Daily Demand (D̄) (0 to 100000000) and Daily Demand Std Dev (σ_D) (0 to 10000000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "cpm-cpc-roas-ad-calculator": [
    {
      "question": "Inside the ROAS, CPA, CPC & CPM Digital Ad Calculator, how is Return on Ad Spend (432%) evaluated from baseline values?",
      "answer": "The ROAS, CPA, CPC & CPM Digital Ad Calculator evaluates ROAS = Revenue / Spend | CPA = Spend / Conversions. With default inputs (Total Ad Spend = $5000, Total Impressions = 250000, Total Ad Clicks = 4500), the engine returns 4.32 × ROAS (Return on Ad Spend (432%)). Alongside that headline metric, it reports Cost Per Acquisition (CPA): $27.78 and Cost Per Click (CPC): $1.11."
    },
    {
      "question": "Sensitivity check for ROAS, CPA, CPC & CPM Digital Ad: moving Total Ad Spend from $5000 to $6250.",
      "answer": "Holding other ROAS, CPA, CPC & CPM Digital Ad fields at their baseline values and changing Total Ad Spend from $5000 to $6250 shifts the primary output from 4.32 × ROAS to 3.46 × ROAS. Testing Total Ad Spend alongside Total Impressions shows how sensitive return on ad spend (432%) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for ROAS, CPA, CPC & CPM Digital Ad?",
      "answer": "Valid numeric bounds include Total Ad Spend (1 to 1B+) and Total Impressions (1 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Return on Investment — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Return_on_investment)."
    }
  ],
  "saas-mrr-arr-churn-calculator": [
    {
      "question": "Inside the SaaS MRR, ARR, NRR & Monthly Churn Calculator, how is Ending Annual Recurring Revenue (ARR) evaluated from baseline values?",
      "answer": "The SaaS MRR, ARR, NRR & Monthly Churn Calculator evaluates ARR = MRR × 12 | NRR = (Start + Expansion − Churn) / Start. With default inputs (Starting Monthly Recurring Revenue (MRR) = $120000, New Logo MRR Added = $14000, Expansion / Upsell MRR = $5500), the engine returns 1635600 $ ARR (Ending Annual Recurring Revenue (ARR)). Alongside that headline metric, it reports Ending MRR: $136,300.00 and Net New MRR: +$16,300.00."
    },
    {
      "question": "Compare SaaS MRR, ARR, NRR & Monthly Churn output at $120000 versus $150000 for Starting Monthly Recurring Revenue (MRR).",
      "answer": "Holding other SaaS MRR, ARR, NRR & Monthly Churn fields at their baseline values and changing Starting Monthly Recurring Revenue (MRR) from $120000 to $150000 shifts the primary output from 1635600 $ ARR to 1995600 $ ARR. Testing Starting Monthly Recurring Revenue (MRR) alongside New Logo MRR Added shows how sensitive ending annual recurring revenue (arr) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the SaaS MRR, ARR, NRR & Monthly Churn Calculator?",
      "answer": "Valid numeric bounds include Starting Monthly Recurring Revenue (MRR) (1 to 1B+) and New Logo MRR Added (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Return on Investment — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Return_on_investment)."
    }
  ],
  "saas-rule-of-40-calculator": [
    {
      "question": "Using SaaS Rule of 40 & Magic Number defaults, what result does the governing formula produce?",
      "answer": "The SaaS Rule of 40 & Magic Number Calculator evaluates Rule of 40 = YoY ARR Growth % + FCF / EBITDA Margin %. With default inputs (Prior Year ARR = $8000000, Current ARR = $11200000, Free Cash Flow (or EBITDA) Margin % = 6 %), the engine returns 46 % (Rule of 40 Score (Passes ≥40%)). Alongside that headline metric, it reports YoY ARR Growth Rate: 40% and SaaS Magic Number: 1×."
    },
    {
      "question": "Sensitivity check for SaaS Rule of 40 & Magic Number: moving Prior Year ARR from $8000000 to $10000000.",
      "answer": "Holding other SaaS Rule of 40 & Magic Number fields at their baseline values and changing Prior Year ARR from $8000000 to $10000000 shifts the primary output from 46 % to 18 %. Testing Prior Year ARR alongside Current ARR shows how sensitive rule of 40 score (passes ≥40%) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for SaaS Rule of 40 & Magic Number?",
      "answer": "Valid numeric bounds include Prior Year ARR (1 to 1B+) and Current ARR (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Return on Investment — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Return_on_investment)."
    }
  ],
  "startup-burn-rate-runway-calculator": [
    {
      "question": "Inside the Startup Burn Rate & Cash Runway Calculator, how is Remaining Cash Runway evaluated from baseline values?",
      "answer": "The Startup Burn Rate & Cash Runway Calculator evaluates Net Burn = Monthly OpEx − Monthly Gross Profit | Runway = Cash / Net Burn. With default inputs (Cash in Bank = $1800000, Monthly Collected Revenue = $65000, Total Monthly Operating Burn (Gross) = $185000), the engine returns 15 months (Remaining Cash Runway). Alongside that headline metric, it reports Monthly Net Burn: $120,000.00/mo and Gross Burn Rate: $185,000.00/mo."
    },
    {
      "question": "Sensitivity check for Startup Burn Rate & Cash Runway: moving Cash in Bank from $1800000 to $2250000.",
      "answer": "Holding other Startup Burn Rate & Cash Runway fields at their baseline values and changing Cash in Bank from $1800000 to $2250000 shifts the primary output from 15 months to 18.8 months. Testing Cash in Bank alongside Monthly Collected Revenue shows how sensitive remaining cash runway is across realistic scenarios."
    },
    {
      "question": "Before relying on Startup Burn Rate & Cash Runway figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Cash in Bank (0 to 1B+) and Monthly Collected Revenue (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "startup-equity-dilution-calculator": [
    {
      "question": "Calculate Startup Funding Round Valuation & Equity Dilution: what formula and default inputs drive the primary output?",
      "answer": "The Startup Funding Round Valuation & Equity Dilution Calculator evaluates Post-Money = Pre-Money + New Cash | Investor % = New Cash / Post-Money. With default inputs (Pre-Money Valuation = $12000000, New Equity Cash Raised = $3000000, Your Pre-Round Ownership % = 40 %), the engine returns 30 % (Post-Round Ownership Stake). Alongside that headline metric, it reports Post-Money Valuation: $15,000,000.00 and New Investor Equity %: 20%."
    },
    {
      "question": "Compare Startup Funding Round Valuation & Equity Dilution output at $12000000 versus $15000000 for Pre-Money Valuation.",
      "answer": "Holding other Startup Funding Round Valuation & Equity Dilution fields at their baseline values and changing Pre-Money Valuation from $12000000 to $15000000 shifts the primary output from 30 % to 31.33 %. Testing Pre-Money Valuation alongside New Equity Cash Raised shows how sensitive post-round ownership stake is across realistic scenarios."
    },
    {
      "question": "Before relying on Startup Funding Round Valuation & Equity Dilution figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Pre-Money Valuation (1000 to 1B+) and New Equity Cash Raised (1 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "contribution-margin-unit-economics-calculator": [
    {
      "question": "Inside the Contribution Margin & Unit Economics Calculator, how is Contribution Margin Ratio evaluated from baseline values?",
      "answer": "The Contribution Margin & Unit Economics Calculator evaluates CM = Price − Variable Cost | CM Ratio = CM / Price. With default inputs (Unit Selling Price = $95, Variable Product / COGS / Unit = $32, Shipping, Payment & Fulfillment / Unit = $11), the engine returns 54.74 % (Contribution Margin Ratio). Alongside that headline metric, it reports Unit Contribution Margin: $52.00 / unit and Total Variable Cost / Unit: $43.00."
    },
    {
      "question": "Sensitivity check for Contribution Margin & Unit Economics: moving Unit Selling Price from $95 to $118.75.",
      "answer": "Holding other Contribution Margin & Unit Economics fields at their baseline values and changing Unit Selling Price from $95 to $118.75 shifts the primary output from 54.74 % to 63.79 %. Testing Unit Selling Price alongside Variable Product / COGS / Unit shows how sensitive contribution margin ratio is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Contribution Margin & Unit Economics Calculator?",
      "answer": "Valid numeric bounds include Unit Selling Price (0.01 to 1B+) and Variable Product / COGS / Unit (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Break-Even Point — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Break-even_(economics))."
    }
  ],
  "operating-leverage-dol-calculator": [
    {
      "question": "Inside the Degree of Operating Leverage (DOL) Calculator, how is Degree of Operating Leverage (DOL) evaluated from baseline values?",
      "answer": "The Degree of Operating Leverage (DOL) Calculator evaluates DOL = Contribution Margin / Operating Income (EBIT). With default inputs (Total Contribution Margin (Rev − Variable Costs) = $1200000, Total Fixed Operating Costs = $800000, Projected Revenue Change % = 15 %), the engine returns 3 × (Degree of Operating Leverage (DOL)). Alongside that headline metric, it reports Baseline Operating Income (EBIT): $400,000.00 and EBIT Impact of +15% Sales: +45%."
    },
    {
      "question": "If Total Contribution Margin (Rev − Variable Costs) changes from $1200000 to $1500000, how does Degree of Operating Leverage (DOL) shift?",
      "answer": "Holding other Degree of Operating Leverage (DOL) fields at their baseline values and changing Total Contribution Margin (Rev − Variable Costs) from $1200000 to $1500000 shifts the primary output from 3 × to 2.14 ×. Testing Total Contribution Margin (Rev − Variable Costs) alongside Total Fixed Operating Costs shows how sensitive degree of operating leverage (dol) is across realistic scenarios."
    },
    {
      "question": "Before relying on Degree of Operating Leverage (DOL) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Total Contribution Margin (Rev − Variable Costs) (1 to 1B+) and Total Fixed Operating Costs (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "dupont-roe-analysis-calculator": [
    {
      "question": "Under default settings, what DuPont Return on Equity (ROE) does 3-Step DuPont ROE & ROA Decomposition yield?",
      "answer": "The 3-Step DuPont ROE & ROA Decomposition Calculator evaluates ROE = Net Profit Margin × Asset Turnover × Equity Multiplier. With default inputs (Annual Net Income = $450000, Annual Revenue = $4500000, Average Total Assets = $3000000), the engine returns 25 % ROE (DuPont Return on Equity (ROE)). Alongside that headline metric, it reports Net Profit Margin: 10% and Asset Turnover: 1.5×."
    },
    {
      "question": "Sensitivity check for 3-Step DuPont ROE & ROA Decomposition: moving Annual Net Income from $450000 to $562500.",
      "answer": "Holding other 3-Step DuPont ROE & ROA Decomposition fields at their baseline values and changing Annual Net Income from $450000 to $562500 shifts the primary output from 25 % ROE to 31.25 % ROE. Testing Annual Net Income alongside Annual Revenue shows how sensitive dupont return on equity (roe) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for 3-Step DuPont ROE & ROA Decomposition?",
      "answer": "Valid numeric bounds include Annual Net Income (-10000000000000 to 1B+) and Annual Revenue (1 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Return on Investment — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Return_on_investment)."
    }
  ],
  "altman-z-score-bankruptcy-calculator": [
    {
      "question": "Inside the Altman Z-Score Corporate Financial Distress Calculator, how is Safe Zone (> 2.99) evaluated from baseline values?",
      "answer": "The Altman Z-Score Corporate Financial Distress Calculator evaluates Z = 1.2X₁ + 1.4X₂ + 3.3X₃ + 0.6X₄ + 1.0X₅. With default inputs (Working Capital = $600000, Retained Earnings = $900000, Operating Income (EBIT) = $450000), the engine returns 4.13 Z-Score (Safe Zone (> 2.99)). Alongside that headline metric, it reports Liquidity Weight (1.2×WC/TA): 0.24 and Profitability Weight (3.3×EBIT/TA): 0.495."
    },
    {
      "question": "Sensitivity check for Altman Z-Score Corporate Financial Distress: moving Working Capital from $600000 to $750000.",
      "answer": "Holding other Altman Z-Score Corporate Financial Distress fields at their baseline values and changing Working Capital from $600000 to $750000 shifts the primary output from 4.13 Z-Score to 4.19 Z-Score. Testing Working Capital alongside Retained Earnings shows how sensitive safe zone (> 2.99) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Altman Z-Score Corporate Financial Distress Calculator?",
      "answer": "Valid numeric bounds include Working Capital (-10000000000000 to 1B+) and Retained Earnings (-10000000000000 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "pe-peg-valuation-ratio-calculator": [
    {
      "question": "Using P/E, Earnings Yield & PEG Stock Valuation defaults, what result does the governing formula produce?",
      "answer": "The P/E, Earnings Yield & PEG Stock Valuation Calculator evaluates P/E = Price / EPS | PEG = (P/E) / EPS Growth %. With default inputs (Stock Share Price = $180, Trailing or Forward EPS = $7.2, Expected 5-Yr Annual EPS Growth = 18 %), the engine returns 1.39 PEG Ratio (Fairly Valued (1.0–1.5)). Alongside that headline metric, it reports Price-to-Earnings (P/E): 25× and Earnings Yield (E/P): 4%."
    },
    {
      "question": "Changing Stock Share Price to $225: what happens to P/E, Earnings Yield & PEG Stock Valuation Calculator?",
      "answer": "Holding other P/E, Earnings Yield & PEG Stock Valuation fields at their baseline values and changing Stock Share Price from $180 to $225 shifts the primary output from 1.39 PEG Ratio to 1.74 PEG Ratio. Testing Stock Share Price alongside Trailing or Forward EPS shows how sensitive fairly valued (1.0–1.5) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the P/E, Earnings Yield & PEG Stock Valuation Calculator?",
      "answer": "Valid numeric bounds include Stock Share Price (0.01 to 1B+) and Trailing or Forward EPS (0.01 to 1000000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: EBITDA — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/EBITDA)."
    }
  ],
  "price-elasticity-demand-calculator": [
    {
      "question": "Explain the Price Elasticity of Demand (Midpoint Arc) equation and its worked default output.",
      "answer": "The Price Elasticity of Demand (Midpoint Arc) Calculator evaluates PED = [(Q₂ − Q₁)/((Q₁+Q₂)/2)] ÷ [(P₂ − P₁)/((P₁+P₂)/2)]. With default inputs (Initial Price (P₁) = $50, Initial Quantity Demanded (Q₁) = 1000, New Price (P₂) = $60), the engine returns -1.088 PED (Arc Elasticity — Elastic (|PED| > 1)). Alongside that headline metric, it reports Initial Total Revenue: $50,000.00 and New Total Revenue: $49,200.00."
    },
    {
      "question": "Changing Initial Price (P₁) to $62.5: what happens to Price Elasticity of Demand (Midpoint Arc) Calculator?",
      "answer": "Holding other Price Elasticity of Demand (Midpoint Arc) fields at their baseline values and changing Initial Price (P₁) from $50 to $62.5 shifts the primary output from -1.088 PED to 4.846 PED. Testing Initial Price (P₁) alongside Initial Quantity Demanded (Q₁) shows how sensitive arc elasticity — elastic (|ped| > 1) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Price Elasticity of Demand (Midpoint Arc) Calculator?",
      "answer": "Valid numeric bounds include Initial Price (P₁) (0.01 to 1B+) and Initial Quantity Demanded (Q₁) (1 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "paypal-stripe-merchant-fee-calculator": [
    {
      "question": "Inside the Stripe & PayPal Payment Processing Fee Calculator, how is Net Payout Received evaluated from baseline values?",
      "answer": "The Stripe & PayPal Payment Processing Fee Calculator evaluates Fee = Amount × Rate% + Fixed | Gross-Up Ask = (Target + Fixed) / (1 − Rate%). With default inputs (Invoice / Target Payout Amount = $1000, Processor Percentage Fee = 2.9 %, Fixed Per-Transaction Fee = $0.3), the engine returns 970.7 $ (Net Payout Received). Alongside that headline metric, it reports Total Processing Fee: $29.30 and Effective Fee %: 2.93%."
    },
    {
      "question": "Changing Invoice / Target Payout Amount to $1250: what happens to Stripe & PayPal Payment Processing Fee Calculator?",
      "answer": "Holding other Stripe & PayPal Payment Processing Fee fields at their baseline values and changing Invoice / Target Payout Amount from $1000 to $1250 shifts the primary output from 970.7 $ to 1213.45 $. Testing Invoice / Target Payout Amount alongside Processor Percentage Fee shows how sensitive net payout received is across realistic scenarios."
    },
    {
      "question": "Where do the Stripe & PayPal Payment Processing Fee conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Invoice / Target Payout Amount (1 to 1B+) and Processor Percentage Fee (0 to 20); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "amazon-fba-profit-fee-calculator": [
    {
      "question": "Calculate Amazon FBA & E-Commerce Net Profit: what formula and default inputs drive the primary output?",
      "answer": "The Amazon FBA & E-Commerce Net Profit Calculator evaluates Net Profit = Sale Price − Landed COGS − Referral% − Fulfillment − Ad/Return Cost. With default inputs (Product Retail Price = $39.99, Landed Manufacturing + Freight Cost = $9.5, Marketplace Referral Fee % = 15 %), the engine returns 14.59 $ / unit (Net Unit Profit After All Fees). Alongside that headline metric, it reports Net Profit Margin: 36.49% and ROI on Landed Inventory Cost: 153.6%."
    },
    {
      "question": "Sensitivity check for Amazon FBA & E-Commerce Net Profit: moving Product Retail Price from $39.99 to $49.99.",
      "answer": "Holding other Amazon FBA & E-Commerce Net Profit fields at their baseline values and changing Product Retail Price from $39.99 to $49.99 shifts the primary output from 14.59 $ / unit to 23.09 $ / unit. Testing Product Retail Price alongside Landed Manufacturing + Freight Cost shows how sensitive net unit profit after all fees is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Amazon FBA & E-Commerce Net Profit Calculator?",
      "answer": "Valid numeric bounds include Product Retail Price (0.5 to 1000000) and Landed Manufacturing + Freight Cost (0 to 1000000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "wholesale-retail-keystone-pricing-calculator": [
    {
      "question": "Under default settings, what Suggested Retail Price (MSRP) does Wholesale, Distributor & Retail Keystone Pricing yield?",
      "answer": "The Wholesale, Distributor & Retail Keystone Pricing Calculator evaluates Price = Cost / (1 − Target Margin%). With default inputs (Unit Manufacturing / Landed Cost = $18, Your Wholesale Gross Margin = 40 %, Retailer Margin (Keystone = 50%) = 50 %), the engine returns 60 $ MSRP (Suggested Retail Price (MSRP)). Alongside that headline metric, it reports Wholesale Trade Price: $30.00 and Your Wholesale Profit / Unit: $12.00."
    },
    {
      "question": "Changing Unit Manufacturing / Landed Cost to $22.5: what happens to Wholesale, Distributor & Retail Keystone Pricing Calculator?",
      "answer": "Holding other Wholesale, Distributor & Retail Keystone Pricing fields at their baseline values and changing Unit Manufacturing / Landed Cost from $18 to $22.5 shifts the primary output from 60 $ MSRP to 75 $ MSRP. Testing Unit Manufacturing / Landed Cost alongside Your Wholesale Gross Margin shows how sensitive suggested retail price (msrp) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Wholesale, Distributor & Retail Keystone Pricing Calculator?",
      "answer": "Valid numeric bounds include Unit Manufacturing / Landed Cost (0.01 to 100000000) and Your Wholesale Gross Margin (1 to 95); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Profit Margin — Wikipedia (Wikipedia, https://en.wikipedia.org/wiki/Profit_margin)."
    }
  ],
  "gst-hst-canada-australia-nz-calculator": [
    {
      "question": "What value does GST / HST Tax Calculator (Canada, Australia, NZ & Singapore) return for the baseline scenario?",
      "answer": "The GST / HST Tax Calculator (Canada, Australia, NZ & Singapore) evaluates Add Tax: Total = Net × (1+r) | Extract Tax: Net = Gross / (1+r). With default inputs (Country / Tax Rate Preset (2026) = 13, Tax Mode = add, Invoice Amount = $1000), the engine returns 1130 $ (Tax-Inclusive Gross Total). Alongside that headline metric, it reports GST/HST Component (13%): $130.00 and Net Pre-Tax Base: $1,000.00."
    },
    {
      "question": "Compare GST / HST Tax Calculator (Canada, Australia, NZ & Singapore) output at $1000 versus $1250 for Invoice Amount.",
      "answer": "Holding other GST / HST Tax Calculator (Canada, Australia, NZ & Singapore) fields at their baseline values and changing Invoice Amount from $1000 to $1250 shifts the primary output from 1130 $ to 1412.5 $. Testing Invoice Amount alongside Tax Mode shows how sensitive tax-inclusive gross total is across realistic scenarios."
    },
    {
      "question": "Where do the GST / HST Tax Calculator (Canada, Australia, NZ & Singapore) conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Invoice Amount (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Current GST Rates (Singapore) (Inland Revenue Authority of Singapore (IRAS), https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/basics-of-gst/current-gst-rates)."
    }
  ],
  "uk-corporation-tax-marginal-relief-calculator": [
    {
      "question": "Explain the UK Corporation Tax & Marginal Relief Calculator (2026/27) equation and its worked default output.",
      "answer": "The UK Corporation Tax & Marginal Relief Calculator (2026/27) evaluates 19% ≤ £50k | Marginal Relief £50k–£250k (3/200) | 25% > £250k. With default inputs (Augmented / Taxable Company Profit = £120000, Total Associated Companies (Incl. Yours) = 1, Accounting Period Length (Months) = 12 mo), the engine returns 28050 £ (UK Corporation Tax Due (2026/27)). Alongside that headline metric, it reports Effective Corporation Tax Rate: 23.38% and Marginal Relief Deducted: £1,950.00."
    },
    {
      "question": "If Augmented / Taxable Company Profit changes from £120000 to £150000, how does UK Corporation Tax & Marginal Relief Calculator (2026/27) shift?",
      "answer": "Holding other UK Corporation Tax & Marginal Relief Calculator (2026/27) fields at their baseline values and changing Augmented / Taxable Company Profit from £120000 to £150000 shifts the primary output from 28050 £ to 36000 £. Testing Augmented / Taxable Company Profit alongside Total Associated Companies (Incl. Yours) shows how sensitive uk corporation tax due (2026/27) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for UK Corporation Tax & Marginal Relief Calculator (2026/27)?",
      "answer": "Valid numeric bounds include Augmented / Taxable Company Profit (0 to 1B+) and Total Associated Companies (Incl. Yours) (1 to 50); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Corporation Tax Rates and Reliefs (HM Revenue & Customs (GOV.UK), https://www.gov.uk/corporation-tax-rates)."
    }
  ],
  "uk-dividend-vs-salary-tax-calculator": [
    {
      "question": "Explain the UK Director Salary vs Dividend Tax Calculator (2026/27) equation and its worked default output.",
      "answer": "The UK Director Salary vs Dividend Tax Calculator (2026/27) evaluates 2026/27 UK Dividend Rates: 10.75% Basic / 35.75% Higher / 39.35% Additional (incl. +2% April 2026 increase). With default inputs (Pre-Tax Company Profit (Before Salary) = £90000, Director Gross Annual Salary = £12570, Extract Remaining After-Tax Profit as Dividends = yes), the engine returns 60612.25 £ (Director Net Personal Take-Home (2026/27)). Alongside that headline metric, it reports Employer NI (15% > £5,000): £1,135.50 and Corporation Tax: £16,468.04."
    },
    {
      "question": "Compare UK Director Salary vs Dividend Tax Calculator (2026/27) output at £90000 versus £112500 for Pre-Tax Company Profit (Before Salary).",
      "answer": "Holding other UK Director Salary vs Dividend Tax Calculator (2026/27) fields at their baseline values and changing Pre-Tax Company Profit (Before Salary) from £90000 to £112500 shifts the primary output from 60612.25 £ to 71237.59 £. Testing Pre-Tax Company Profit (Before Salary) alongside Director Gross Annual Salary shows how sensitive director net personal take-home (2026/27) is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind UK Director Salary vs Dividend Tax Calculator (2026/27)?",
      "answer": "Valid numeric bounds include Pre-Tax Company Profit (Before Salary) (0 to 1B+) and Director Gross Annual Salary (0 to 500000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Tax on Dividends (HM Revenue & Customs (GOV.UK), https://www.gov.uk/tax-on-dividends)."
    }
  ],
  "uk-vat-flat-rate-scheme-calculator": [
    {
      "question": "What value does UK VAT Flat Rate vs Standard Scheme Calculator return for the baseline scenario?",
      "answer": "The UK VAT Flat Rate vs Standard Scheme Calculator evaluates FRS VAT = Gross VAT-Inclusive Turnover × Sector Flat Rate%. With default inputs (Annual Ex-VAT Taxable Sales = £95000, Annual Ex-VAT Purchases & Expenses = £18000, HMRC Sector Flat Rate % (16.5% Limited Cost Trader) = 14.5 %), the engine returns 16530 £ (Annual VAT Due Under Flat Rate Scheme). Alongside that headline metric, it reports Standard 20% VAT Accounting Due: £15,400.00 and Net Advantage of Flat Rate Scheme: £-1,130.00/yr."
    },
    {
      "question": "Sensitivity check for UK VAT Flat Rate vs Standard Scheme: moving Annual Ex-VAT Taxable Sales from £95000 to £118750.",
      "answer": "Holding other UK VAT Flat Rate vs Standard Scheme fields at their baseline values and changing Annual Ex-VAT Taxable Sales from £95000 to £118750 shifts the primary output from 16530 £ to 20662.5 £. Testing Annual Ex-VAT Taxable Sales alongside Annual Ex-VAT Purchases & Expenses shows how sensitive annual vat due under flat rate scheme is across realistic scenarios."
    },
    {
      "question": "Where do the UK VAT Flat Rate vs Standard Scheme conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Annual Ex-VAT Taxable Sales (0 to 150000) and Annual Ex-VAT Purchases & Expenses (0 to 150000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: VAT Flat Rate Scheme (HM Revenue & Customs (GOV.UK), https://www.gov.uk/vat-flat-rate-scheme)."
    }
  ],
  "us-quarterly-estimated-tax-calculator": [
    {
      "question": "Explain the US IRS Form 1040-ES Quarterly Estimated Tax Calculator (2026) equation and its worked default output.",
      "answer": "The US IRS Form 1040-ES Quarterly Estimated Tax Calculator (2026) evaluates Quarterly Installment = (Expected Tax − Withholding) / 4; Safe Harbor = min(90% Current, 100%/110% Prior). With default inputs (Projected 2026 Total Federal Tax (Income + SE) = $26000, Expected W-2 Federal Withholding = $6000, Prior Year (2025) Total Tax Liability = $22000), the engine returns 4000 $ / quarter (Minimum Quarterly Safe Harbor Payment). Alongside that headline metric, it reports Full 100% Pay-As-You-Go Quarter: $5,000.00 and Annual Safe Harbor Target (IRS): $22,000.00."
    },
    {
      "question": "Sensitivity check for US IRS Form 1040-ES Quarterly Estimated Tax Calculator (2026): moving Projected 2026 Total Federal Tax (Income + SE) from $26000 to $19500.",
      "answer": "Holding other US IRS Form 1040-ES Quarterly Estimated Tax Calculator (2026) fields at their baseline values and changing Projected 2026 Total Federal Tax (Income + SE) from $26000 to $19500 shifts the primary output from 4000 $ / quarter to 2887.5 $ / quarter. Testing Projected 2026 Total Federal Tax (Income + SE) alongside Expected W-2 Federal Withholding shows how sensitive minimum quarterly safe harbor payment is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the US IRS Form 1040-ES Quarterly Estimated Tax Calculator (2026)?",
      "answer": "Valid numeric bounds include Projected 2026 Total Federal Tax (Income + SE) (0 to 1B+) and Expected W-2 Federal Withholding (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Estimated Taxes (Internal Revenue Service (IRS), https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes)."
    }
  ],
  "us-effective-vs-marginal-tax-rate-calculator": [
    {
      "question": "What value does US 2026 Federal Effective vs Marginal Tax Rate Calculator return for the baseline scenario?",
      "answer": "The US 2026 Federal Effective vs Marginal Tax Rate Calculator evaluates 2026 IRS Rev. Proc. 2025-32 OBBBA Brackets & Standard Deductions. With default inputs (Gross Annual Income = $135000, 2026 Filing Status = single, 401(k) / HSA Pre-Tax Deductions = $8000), the engine returns 14.23 % effective (Effective Federal Rate (Top Bracket: 24%)). Alongside that headline metric, it reports 2026 Federal Income Tax: $19,214.00 and 2026 Taxable Income: $110,900.00."
    },
    {
      "question": "Sensitivity check for US 2026 Federal Effective vs Marginal Tax Rate: moving Gross Annual Income from $135000 to $168750.",
      "answer": "Holding other US 2026 Federal Effective vs Marginal Tax Rate fields at their baseline values and changing Gross Annual Income from $135000 to $168750 shifts the primary output from 14.23 % effective to 16.19 % effective. Testing Gross Annual Income alongside 2026 Filing Status shows how sensitive effective federal rate (top bracket: 24%) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for US 2026 Federal Effective vs Marginal Tax Rate?",
      "answer": "Valid numeric bounds include Gross Annual Income (0 to 1B+) and 401(k) / HSA Pre-Tax Deductions (0 to 200000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates and Brackets (Internal Revenue Service (IRS), https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "us-s-corp-reasonable-salary-tax-calculator": [
    {
      "question": "What value does S-Corp vs Sole Proprietor Self-Employment Tax Savings Calculator (2026) return for the baseline scenario?",
      "answer": "The S-Corp vs Sole Proprietor Self-Employment Tax Savings Calculator (2026) evaluates 2026 SS Wage Base = $184,500 (12.4%) + 2.9% Medicare on 92.35% SE vs W-2 Salary. With default inputs (Net Business Profit (Schedule C / Before Owner Salary) = $180000, IRS Reasonable W-2 S-Corp Salary = $80000, Added S-Corp Payroll & Tax Return Cost = $2500), the engine returns 10693.19 $ / year (Net Annual FICA Tax Savings (S-Corp)). Alongside that headline metric, it reports Sole Proprietor Self-Employment Tax: $25,433.19 and S-Corp Combined W-2 Payroll FICA: $12,240.00."
    },
    {
      "question": "Compare S-Corp vs Sole Proprietor Self-Employment Tax Savings Calculator (2026) output at $180000 versus $225000 for Net Business Profit (Schedule C / Before Owner Salary).",
      "answer": "Holding other S-Corp vs Sole Proprietor Self-Employment Tax Savings Calculator (2026) fields at their baseline values and changing Net Business Profit (Schedule C / Before Owner Salary) from $180000 to $225000 shifts the primary output from 10693.19 $ / year to 14163.84 $ / year. Testing Net Business Profit (Schedule C / Before Owner Salary) alongside IRS Reasonable W-2 S-Corp Salary shows how sensitive net annual fica tax savings (s-corp) is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for S-Corp vs Sole Proprietor Self-Employment Tax Savings Calculator (2026)?",
      "answer": "Valid numeric bounds include Net Business Profit (Schedule C / Before Owner Salary) (0 to 1B+) and IRS Reasonable W-2 S-Corp Salary (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: S Corporation Compensation and Medical Insurance Issues (Internal Revenue Service (IRS), https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-compensation-and-medical-insurance-issues)."
    }
  ],
  "section-179-bonus-depreciation-calculator": [
    {
      "question": "Explain the IRS Section 179 & Bonus Depreciation Calculator (2026) equation and its worked default output.",
      "answer": "The IRS Section 179 & Bonus Depreciation Calculator (2026) evaluates OBBBA Restored 100% Bonus Depreciation & $2.5M+ Section 179 Deduction (2026). With default inputs (Qualified Equipment / Asset Cost = $180000, Qualified Business Use % (Min >50%) = 100 %, Bonus Depreciation Rate (100% in 2026 under OBBBA) = 100 %), the engine returns 180000 $ deduction (Year 1 Total Depreciation Write-Off). Alongside that headline metric, it reports Estimated Year 1 Tax Cash Savings: $54,000.00 and Net Effective After-Tax Asset Cost: $126,000.00."
    },
    {
      "question": "Changing Qualified Equipment / Asset Cost to $225000: what happens to IRS Section 179 & Bonus Depreciation Calculator (2026)?",
      "answer": "Holding other IRS Section 179 & Bonus Depreciation Calculator (2026) fields at their baseline values and changing Qualified Equipment / Asset Cost from $180000 to $225000 shifts the primary output from 180000 $ deduction to 225000 $ deduction. Testing Qualified Equipment / Asset Cost alongside Qualified Business Use % (Min >50%) shows how sensitive year 1 total depreciation write-off is across realistic scenarios."
    },
    {
      "question": "Before relying on IRS Section 179 & Bonus Depreciation Calculator (2026) figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Qualified Equipment / Asset Cost (100 to 1B+) and Qualified Business Use % (Min >50%) (51 to 100); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates and Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "straight-line-ddb-depreciation-calculator": [
    {
      "question": "Using Straight-Line vs Double Declining Balance Depreciation defaults, what result does the governing formula produce?",
      "answer": "The Straight-Line vs Double Declining Balance Depreciation Calculator evaluates SL = (Cost − Salvage)/Life | DDB Year 1 = Cost × (2 / Life). With default inputs (Asset Acquisition Cost = $60000, Estimated Salvage Value = $6000, Useful Life = 5 years), the engine returns 10800 $ / year (Annual Straight-Line Depreciation). Alongside that headline metric, it reports Double Declining Year 1: $24,000.00 and Double Declining Year 2: $14,400.00."
    },
    {
      "question": "Changing Asset Acquisition Cost to $75000: what happens to Straight-Line vs Double Declining Balance Depreciation Calculator?",
      "answer": "Holding other Straight-Line vs Double Declining Balance Depreciation fields at their baseline values and changing Asset Acquisition Cost from $60000 to $75000 shifts the primary output from 10800 $ / year to 13800 $ / year. Testing Asset Acquisition Cost alongside Estimated Salvage Value shows how sensitive annual straight-line depreciation is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Straight-Line vs Double Declining Balance Depreciation Calculator?",
      "answer": "Valid numeric bounds include Asset Acquisition Cost (1 to 1B+) and Estimated Salvage Value (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "commission-tiered-payout-calculator": [
    {
      "question": "Using Tiered Sales Commission & Accelerator Payout defaults, what result does the governing formula produce?",
      "answer": "The Tiered Sales Commission & Accelerator Payout Calculator evaluates Commission = Base Tier + Accelerator Above 100% Quota. With default inputs (Monthly / Quarterly Sales Quota = $100000, Closed Revenue Achieved = $130000, Base Commission Rate (Up to Quota) = 8 %), the engine returns 11600 $ (Total Commission Earned (130% Attainment)). Alongside that headline metric, it reports Total Period Compensation: $16,600.00 and Base Tier Commission: $8,000.00."
    },
    {
      "question": "Sensitivity check for Tiered Sales Commission & Accelerator Payout: moving Monthly / Quarterly Sales Quota from $100000 to $125000.",
      "answer": "Holding other Tiered Sales Commission & Accelerator Payout fields at their baseline values and changing Monthly / Quarterly Sales Quota from $100000 to $125000 shifts the primary output from 11600 $ to 10600 $. Testing Monthly / Quarterly Sales Quota alongside Closed Revenue Achieved shows how sensitive total commission earned (130% attainment) is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Tiered Sales Commission & Accelerator Payout Calculator?",
      "answer": "Valid numeric bounds include Monthly / Quarterly Sales Quota (1 to 1B+) and Closed Revenue Achieved (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "pto-vacation-accrual-calculator": [
    {
      "question": "What value does Employee PTO Accrual & Unused Balance Cash Value Calculator return for the baseline scenario?",
      "answer": "The Employee PTO Accrual & Unused Balance Cash Value Calculator evaluates Accrual/Paycheck = Annual PTO Hours / Pay Periods. With default inputs (Annual Paid Time Off Allowance = 18 days, Standard Workday Hours = 8 hrs, Pay Frequency = 26), the engine returns 5.54 hrs / paycheck (PTO Earned Per Paycheck). Alongside that headline metric, it reports Total Annual PTO Bank: 144 hrs (18 days) and Accrual Rate per Hour Worked: 0.0692 hrs."
    },
    {
      "question": "Changing Annual Paid Time Off Allowance to 22.5 days: what happens to Employee PTO Accrual & Unused Balance Cash Value Calculator?",
      "answer": "Holding other Employee PTO Accrual & Unused Balance Cash Value fields at their baseline values and changing Annual Paid Time Off Allowance from 18 days to 22.5 days shifts the primary output from 5.54 hrs / paycheck to 6.92 hrs / paycheck. Testing Annual Paid Time Off Allowance alongside Standard Workday Hours shows how sensitive pto earned per paycheck is across realistic scenarios."
    },
    {
      "question": "Input constraints and verification source behind Employee PTO Accrual & Unused Balance Cash Value Calculator?",
      "answer": "Valid numeric bounds include Annual Paid Time Off Allowance (0 to 120) and Standard Workday Hours (1 to 16); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "shift-differential-night-pay-calculator": [
    {
      "question": "Using Shift Differential & Weekend Premium Pay defaults, what result does the governing formula produce?",
      "answer": "The Shift Differential & Weekend Premium Pay Calculator evaluates Shift Rate = Base × (1 + Premium%) + Flat Add-On. With default inputs (Base Hourly Wage = $28, Standard Base Hours / Week = 16 hrs, Night / Weekend Differential Hours / Week = 24 hrs), the engine returns 1268.8 $ / week (Total Weekly Gross Shift Pay). Alongside that headline metric, it reports Differential Shift Hourly Rate: $34.20/hr and Blended Effective Hourly Rate: $31.72/hr."
    },
    {
      "question": "Compare Shift Differential & Weekend Premium Pay output at $28 versus $35 for Base Hourly Wage.",
      "answer": "Holding other Shift Differential & Weekend Premium Pay fields at their baseline values and changing Base Hourly Wage from $28 to $35 shifts the primary output from 1268.8 $ / week to 1574 $ / week. Testing Base Hourly Wage alongside Standard Base Hours / Week shows how sensitive total weekly gross shift pay is across realistic scenarios."
    },
    {
      "question": "Before relying on Shift Differential & Weekend Premium Pay figures, which limits and reference standards apply?",
      "answer": "Valid numeric bounds include Base Hourly Wage (1 to 10000) and Standard Base Hours / Week (0 to 120); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "billable-utilization-rate-calculator": [
    {
      "question": "Explain the Consulting Billable Utilization & Realization equation and its worked default output.",
      "answer": "The Consulting Billable Utilization & Realization Calculator evaluates Utilization % = Billable Hours / Available Capacity Hours. With default inputs (Available Work Capacity Hours / Year = 1840 hrs, Logged Billable Client Hours = 1472 hrs, Standard Hourly Billing Rate = $185), the engine returns 80 % (Billable Utilization Rate). Alongside that headline metric, it reports Fee Realization Rate: 94.7% and Effective Realized Hourly Rate: $175.27/hr."
    },
    {
      "question": "If Available Work Capacity Hours / Year changes from 1840 hrs to 2300 hrs, how does Consulting Billable Utilization & Realization shift?",
      "answer": "Holding other Consulting Billable Utilization & Realization fields at their baseline values and changing Available Work Capacity Hours / Year from 1840 hrs to 2300 hrs shifts the primary output from 80 % to 64 %. Testing Available Work Capacity Hours / Year alongside Logged Billable Client Hours shows how sensitive billable utilization rate is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Consulting Billable Utilization & Realization?",
      "answer": "Valid numeric bounds include Available Work Capacity Hours / Year (1 to 5000) and Logged Billable Client Hours (0 to 5000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "contractor-vs-w2-employee-rate-calculator": [
    {
      "question": "What value does 1099 Contractor vs W-2 Employee Equivalent Rate Calculator return for the baseline scenario?",
      "answer": "The 1099 Contractor vs W-2 Employee Equivalent Rate Calculator evaluates 1099 Equivalent = (W2 Salary + Benefits + Employer FICA) / (Billable Hrs × (1 − NonBillable)). With default inputs (Target W-2 Annual Base Salary = $110000, Health Insurance, 401(k) Match & Perks Value = $18000, Paid Vacation + Holiday Days Lost as 1099 = 25 days), the engine returns 74.42 $ / hr (1099) (Required 1099 Hourly Equivalent). Alongside that headline metric, it reports Nominal W-2 Hourly Base (2,080h): $52.88/hr and Equivalent Multiplier: 1.41× W-2 hourly."
    },
    {
      "question": "Changing Target W-2 Annual Base Salary to $137500: what happens to 1099 Contractor vs W-2 Employee Equivalent Rate Calculator?",
      "answer": "Holding other 1099 Contractor vs W-2 Employee Equivalent Rate fields at their baseline values and changing Target W-2 Annual Base Salary from $110000 to $137500 shifts the primary output from 74.42 $ / hr (1099) to 90.17 $ / hr (1099). Testing Target W-2 Annual Base Salary alongside Health Insurance, 401(k) Match & Perks Value shows how sensitive required 1099 hourly equivalent is across realistic scenarios."
    },
    {
      "question": "Where do the 1099 Contractor vs W-2 Employee Equivalent Rate conventions come from, and what limits apply?",
      "answer": "Valid numeric bounds include Target W-2 Annual Base Salary (1000 to 100000000) and Health Insurance, 401(k) Match & Perks Value (0 to 500000); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Primary reference: Federal Income Tax Rates & Brackets — IRS (Internal Revenue Service, https://www.irs.gov/filing/federal-income-tax-rates-and-brackets)."
    }
  ],
  "australia-payg-withholding-bas-calculator": [
    {
      "question": "What value does Australia BAS Net GST & PAYG Installment Calculator (2026-27) return for the baseline scenario?",
      "answer": "The Australia BAS Net GST & PAYG Installment Calculator (2026-27) evaluates Net BAS = (GST Collected − GST Paid Credits) + PAYG Installment + PAYG Withheld. With default inputs (Quarterly GST-Inclusive Sales (G1) = A$88000, Quarterly GST-Inclusive Business Purchases = A$33000, Staff PAYG Withholding (W2) = A$4200), the engine returns 14400 A$ (Net Quarterly ATO BAS Payment). Alongside that headline metric, it reports 1A GST on Sales (÷11): A$8,000.00 and 1B GST Credits on Purchases: A$3,000.00."
    },
    {
      "question": "Changing Quarterly GST-Inclusive Sales (G1) to A$110000: what happens to Australia BAS Net GST & PAYG Installment Calculator (2026-27)?",
      "answer": "Holding other Australia BAS Net GST & PAYG Installment Calculator (2026-27) fields at their baseline values and changing Quarterly GST-Inclusive Sales (G1) from A$88000 to A$110000 shifts the primary output from 14400 A$ to 17700 A$. Testing Quarterly GST-Inclusive Sales (G1) alongside Quarterly GST-Inclusive Business Purchases shows how sensitive net quarterly ato bas payment is across realistic scenarios."
    },
    {
      "question": "Valid input ranges, edge cases, and references for Australia BAS Net GST & PAYG Installment Calculator (2026-27)?",
      "answer": "Valid numeric bounds include Quarterly GST-Inclusive Sales (G1) (0 to 1B+) and Quarterly GST-Inclusive Business Purchases (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Verify current statutory thresholds directly with your national tax or revenue authority before filing."
    }
  ],
  "canada-cpp-ei-payroll-deductions-calculator": [
    {
      "question": "Calculate Canada CPP, CPP2 & EI Payroll Contributions Calculator (2026): what formula and default inputs drive the primary output?",
      "answer": "The Canada CPP, CPP2 & EI Payroll Contributions Calculator (2026) evaluates 2026 CRA: CPP 5.95% ($3.5k–$74.6k) + CPP2 4% ($74.6k–$85k) + EI 1.63% (≤$68.9k). With default inputs (Annual Pensionable / Insurable Employment Salary = C$82000, Payroll Jurisdiction (2026) = fed), the engine returns 5649.52 C$ / year (Total 2026 Employee CPP + EI). Alongside that headline metric, it reports CPP Tier 1 Contribution: C$4,230.45 and CPP2 / QPP2 Second Ceiling Tier: C$296.00."
    },
    {
      "question": "If Annual Pensionable / Insurable Employment Salary changes from C$82000 to C$102500, how does Canada CPP, CPP2 & EI Payroll Contributions Calculator (2026) shift?",
      "answer": "Holding other Canada CPP, CPP2 & EI Payroll Contributions Calculator (2026) fields at their baseline values and changing Annual Pensionable / Insurable Employment Salary from C$82000 to C$102500 shifts the primary output from 5649.52 C$ / year to 5769.52 C$ / year. Testing Annual Pensionable / Insurable Employment Salary alongside Payroll Jurisdiction (2026) shows how sensitive total 2026 employee cpp + ei is across realistic scenarios."
    },
    {
      "question": "Boundary conditions and authoritative reference for the Canada CPP, CPP2 & EI Payroll Contributions Calculator (2026)?",
      "answer": "Valid numeric bounds include Annual Pensionable / Insurable Employment Salary (0 to 1B+); out-of-range or non-finite entries are rejected before evaluation. Figures represent formula-level projections on your entered values rather than personalized tax, legal, or financial advice. Verify current statutory thresholds directly with your national tax or revenue authority before filing."
    }
  ]
};
