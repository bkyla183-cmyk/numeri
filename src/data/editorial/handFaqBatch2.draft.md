[rule-of-72-calculator]
Q: How accurate is the Rule of 72?
A: It is closest near 8%: at 8% the exact doubling time is 9.01 years against 9.00 from the rule. At other rates the gap grows: 4% gives 17.67 years exactly vs 18.00, 12% gives 6.12 vs 6.00, 20% gives 3.80 vs 3.60 and 1% gives 69.66 vs 72.00. For very low rates the Rule of 70 or 69.3 fits better. The calculator shows the exact time, the rule's estimate and the difference.
Q: Why does the starting investment not change the time to double?
A: Doubling time depends only on the growth rate, not on the amount. At 8% an investment of $5,000, $10,000 or $15,000 doubles in 9.01 years; only the target value changes ($20,000 for $10,000). The rate matters a lot: at 4% the same doubling takes 17.67 years and at 12% it takes 6.12.
Q: When should I use the Rule of 114 or 144?
A: Use 114 to estimate tripling and 144 to estimate quadrupling. At 8% the rule of 114 gives 14.25 years (exact 14.27) and the rule of 144 gives 18.00 years (exact 18.01). Continuous compounding at 8% doubles money in 8.66 years. These rules assume a constant return with no taxes or fees: after 3% inflation, an 8% nominal return is about a 4.85% real return, which doubles buying power in roughly 14.6 years. [VERIFY: enter 4.85% in the engine and confirm 14.6 years.]

[apy-to-apr-calculator]
Q: Why does a 6% APR become a 6.17% APY?
A: APR is the nominal yearly rate; APY includes compounding. At 6% the APY is 6.0000% with annual compounding, 6.0900% semiannual, 6.1364% quarterly, 6.1678% monthly, 6.1831% daily and 6.1837% continuous. Monthly compounding captures almost all of the effect. On $10,000 for one year, monthly compounding earns $616.78 instead of $600.
Q: A savings account advertises 6% APY. What is its nominal rate?
A: Use the APY to APR mode. With monthly compounding a 6% APY equals a nominal rate of 5.8411% (and 5.8274% with daily compounding). The account earns the same either way; only the way the rate is quoted differs.
Q: Is the APR on my credit card or loan the same as the APR here?
A: For credit cards the APR is the nominal rate, so compounding makes the yearly cost higher: a 22.4% APR charged daily works out to about 25.1% a year, or 24.85% if compounded monthly. Mortgage and installment-loan APRs are different: in the US they include certain fees and points, so they are not just a nominal rate. [VERIFY: daily mode at 22.4% returns 25.0985.]

[dividend-yield-payout-calculator]
Q: What should I enter for the dividend?
A: Enter the dividend per payment, then choose how often it is paid. $1.05 paid quarterly is $4.20 a year, which is a 3.5% yield on a $120 share, or $1,050 a year ($87.50 a month) on 250 shares. The most common mistake is entering the annual dividend while leaving quarterly selected: $4.20 would be multiplied by four to $16.80 and show a 14% yield.
Q: Does a higher dividend yield mean a better investment?
A: Not necessarily. Yield is the annual dividend divided by the price, so if the price falls to $60 the same $4.20 dividend shows a 7% yield, even though nothing improved. A rapidly rising yield often means the market doubts the dividend will last. Look at the payout ratio and the stability of earnings as well.
Q: What is the payout ratio and when is it too high?
A: It is the annual dividend per share divided by earnings per share: $4.20 / $7.50 = 56%, which means earnings cover the dividend 1.79 times. At earnings of $11.25 the ratio is 37%; at $3.75 it is 112%, meaning more is paid out than earned, which usually cannot continue without cash reserves or debt. Normal levels vary by sector, and REITs are usually judged on funds from operations rather than EPS.

[stock-options-intrinsic-value-calculator]
Q: What are intrinsic value and time value?
A: Intrinsic value is what the option is worth if exercised now: for a call, the stock price minus the strike, or zero. With the stock at $158 and a $150 strike the intrinsic value is $8. Time (extrinsic) value is the premium minus intrinsic value: $11.40 − $8 = $3.40. For 2 contracts (200 shares) the cost is $2,280, and the breakeven at expiration is the strike plus the premium, $161.40. For a put the breakeven is the strike minus the premium. [VERIFY: put with S=158, K=150, premium 11.40 should show intrinsic 0 and breakeven 138.60.]
Q: Why can the result show a negative time value?
A: Time value is premium minus intrinsic value, so it turns negative if you enter a premium below the intrinsic value. For example, raising the stock price to $237 while keeping the $11.40 premium gives −$75.60. Exchange-traded options normally trade at or above intrinsic value, so a negative figure means the premium is stale or does not belong to that stock price. Update the stock price and the premium from the same quote.
Q: If the intrinsic value is $8, why would I lose money?
A: Intrinsic value is not profit, because you paid $11.40. If the stock stays at $158 at expiration the option is worth $8, a loss of $3.40 per share, or $680 on 2 contracts. The stock must close above $161.40 to profit. The most a buyer can lose is the premium paid ($2,280); commissions and bid-ask spreads are not included.

[covered-call-yield-calculator]
Q: How are the returns calculated?
A: The net cost is the stock price minus the premium: $96 − $2.80 = $93.20 per share. If the shares are not called, the return is $2.80 / $93.20 = 3.00% ($280 on one contract). If they are called away at $100, the return is ($100 − $96 + $2.80) / $93.20 = 7.30% ($680), which is the maximum. The annualized figure of 36.55% is a simple annualization (3.004% × 365/30) and assumes you can repeat the trade at the same premium every 30 days, so use it to compare setups, not as a forecast. With the same premium, a 15-day option shows 73.1% and a 45-day option 24.4%.
Q: What do the breakeven price and downside buffer mean?
A: Your breakeven is the purchase price minus the premium, $93.20, and the buffer is the premium divided by the price, 2.92%. If the stock ends below $93.20 the position loses money; at $90 and not called, the result is ($90 − $96 + $2.80) × 100 = −$320. The premium cushions a small drop but does not remove downside risk.
Q: Why can the maximum return be negative, and what is capped?
A: If the strike is below your purchase price you lock in a loss when called: a $50 strike on shares bought at $96 gives −46.35%. Your upside is capped at the strike plus the premium: even if the stock ends at $104 and is called at $100, you still receive $680 in total. Early assignment can happen, especially before an ex-dividend date. Dividends, commissions and taxes are not included.
