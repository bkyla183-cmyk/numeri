[margin-call-calculator]
Q: How is the margin call price calculated?
A: You buy 200 shares at $100 ($20,000) with 50% of your own money ($10,000) and a $10,000 margin loan, so the loan is $50 a share. A call is triggered when your equity falls to the broker's maintenance percentage of the position's value: price = $50 / (1 − 0.30) = $71.43, a 28.57% drop. At $71.43 the position is worth $14,286, your equity is $4,286 and that is exactly 30%. The calculator ignores margin interest, which grows the loan and brings the call closer.
Q: What happens to the trigger price if I borrow less or more?
A: Borrowing less gives much more room. With 75% of your own money the loan is $5,000 and the trigger falls to $35.71, a 64.3% drop. With 25% of your own money the loan is $15,000 and the trigger is $107.14, above your purchase price, which means the position would already be under the maintenance requirement. Brokers do not allow that, and US Regulation T generally requires at least 50% initial equity for stock purchases.
Q: Is the maintenance margin the same at every broker?
A: No. FINRA sets a minimum of 25% for long stock positions, but brokers often require 30% or more and can raise it for volatile or concentrated stocks, sometimes without advance notice. With the other defaults, a 45% requirement moves the trigger to $90.91 and 15% moves it to $58.82. Check your broker's current requirement, and remember that a broker can sell your shares without contacting you first.

[sharpe-ratio-calculator]
Q: What does a Sharpe ratio of 0.49 mean?
A: The Sharpe ratio is the return above the risk-free rate per unit of volatility: (11.2% − 4.1%) / 14.5% = 0.49. The portfolio earned about 0.49 percentage points of excess return for each point of volatility. Many practitioners treat 1.0 as decent and 2.0 as strong, but these are rules of thumb: compare the ratio with similar portfolios measured over the same period.
Q: Is it better to raise return or cut risk?
A: Both change the ratio, in different ways. Raising the return from 11.2% to 16.8% lifts it to 0.88; cutting volatility from 14.5% to 7.25% lifts it to 0.98. The risk-free rate matters too: at 6.15% instead of 4.1% the ratio falls to 0.35, and at 2.05% it rises to 0.63, so Sharpe ratios from different rate environments are not directly comparable.
Q: What can make a Sharpe ratio misleading?
A: Mixing periods (a monthly return with an annual volatility), using a very short history, and strategies with skewed returns, such as selling options, can all flatter the number. Volatility also counts upside moves as risk. Use matching periods, a risk-free rate for the same horizon (usually Treasury bills) and a long enough sample.

[sortino-ratio-calculator]
Q: How is the Sortino ratio different from the Sharpe ratio?
A: The Sortino ratio divides the return above your minimum acceptable return (MAR) by the downside deviation, which counts only returns below the MAR. Here (12% − 4%) / 8.5% = 0.94. Upside swings are not penalized, so it suits strategies with uneven returns.
Q: What should I enter as the downside deviation?
A: Compute it from your returns: for each period take the shortfall below the MAR (zero if the period beat it), square it, average the squares and take the square root. Entering the ordinary standard deviation understates the ratio for a portfolio whose volatility is mostly upside. With the other defaults, a downside deviation of 4.25% gives 1.88 and 12.75% gives 0.63.
Q: How does the MAR change the result?
A: A higher bar lowers the ratio: with a 2% MAR it is 1.18, with 4% it is 0.94 and with 6% it is 0.71. Common choices are 0%, the risk-free rate, inflation or the return you need for your goal. Only compare Sortino ratios that use the same MAR and period. The page labels results above 1.0 as healthy, which is a rule of thumb.

[capm-expected-return-calculator]
Q: How is the CAPM expected return calculated?
A: E(R) = Rf + β × (E(Rm) − Rf) = 4.2% + 1.25 × (9.5% − 4.2%) = 4.2% + 6.625% = 10.825%, shown rounded. The market risk premium is 5.3% and beta scales it: a beta of 1.875 gives 14.14% and a beta of 0.625 gives 7.51%.
Q: Which input changes the answer most?
A: The market return assumption. Raising E(Rm) from 9.5% to 14.25% lifts the result to 16.76%, while lowering it to 4.75% drops it to 4.89%. For a beta above 1, a higher risk-free rate lowers the result: at 6.3% it is 10.30% and at 2.1% it is 11.35%.
Q: Is the CAPM result a forecast?
A: No. It is the return the model says investors should require for the risk taken, often used as a cost of equity. Beta is estimated from past returns against an index and changes with the period and index you choose, and the market premium is an assumption. Use a risk-free rate whose maturity matches your horizon, for example a 10-year Treasury yield.

[portfolio-beta-calculator]
Q: How is the portfolio beta calculated?
A: Each holding's beta is weighted by its share of the portfolio: 50% × 1.00 + 30% × 1.45 + 20% × 0.15 = 0.965. A market move of +10% would then suggest about +9.65% for this portfolio and −10% about −9.65%, based on past sensitivity. Holding 4 is optional: leave its value at 0 to ignore it.
Q: Which holding drives the beta the most?
A: The one with the biggest weight × beta. The growth holding is 30% of the money but contributes 0.435 of the 0.965, while the 20% in bonds contributes only 0.03. Raising the growth holding to $45,000 lifts the beta to 1.03, and raising the bonds to $30,000 lowers it to 0.89.
Q: Where do I find betas, and how reliable are they?
A: Betas come from fund fact sheets and data providers, each measured against a specific index over a stated period (often 3 to 5 years of monthly returns). They change over time and do not capture risks unrelated to the market. Use the same index for all holdings, and treat cash as about 0.
