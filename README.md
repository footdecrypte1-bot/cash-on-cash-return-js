# Cash-on-Cash Return JS

A dependency-free Node.js module for estimating first-year rental property cash flow, cash-on-cash return and capitalization rate.

## Install

Clone the repository and load `index.js` with CommonJS. Use Node.js 20 or later to run the included tests.

```sh
git clone https://github.com/footdecrypte1-bot/cash-on-cash-return-js.git
cd cash-on-cash-return-js
node --test test.js
```

## Example

```js
const { calculateCashOnCashReturn } = require('./index.js');

const result = calculateCashOnCashReturn({
  purchasePrice: 250_000,
  downPayment: 50_000,
  closingCosts: 6_000,
  initialRepairs: 4_000,
  monthlyRent: 2_000,
  vacancyRatePercent: 5,
  monthlyOperatingExpenses: 650,
  monthlyMortgagePayment: 1_400,
  monthlyEscrow: 300,
});

console.log(result);
```

| Result | 20% down | All cash |
| --- | ---: | ---: |
| Monthly cash flow | $150 | $1,250 |
| Annual cash flow | $1,800 | $15,000 |
| Total cash invested | $60,000 | $260,000 |
| Cash-on-cash return | 3.00% | 5.77% |
| Cap rate | 6.00% | 6.00% |

For the all-cash case, omit `downPayment`, `monthlyMortgagePayment` and `monthlyEscrow`. The down payment defaults to the full purchase price.

## Calculation

- Expected monthly rent equals scheduled rent multiplied by one minus the vacancy fraction. Enter 5 for 5% vacancy.
- Net operating income deducts recurring operating expenses, including property taxes and insurance. Enter these expenses in full, even when paid through escrow.
- Monthly debt service equals the mortgage payment minus its escrow portion. For a principal-and-interest payment, use zero escrow.
- Monthly cash flow deducts debt service from monthly net operating income. Annual figures use 12 months and exclude income taxes.
- Cash-on-cash return divides annual cash flow by the down payment plus closing costs and initial repairs. The return is `null` when cash invested is zero.
- Cap rate divides annual net operating income by the purchase price. Both rates are returned as percentages without display rounding.

## HandyMetric

- [Try the Cash-on-Cash Return Calculator](https://www.gethandymetric.com/p/cash-on-cash-return-calculator.html)
- [Read the worked example](https://www.gethandymetric.com/2026/12/how-to-calculate-cash-on-cash-return.html)

## License

[MIT](LICENSE)
