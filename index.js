'use strict';

function calculateCashOnCashReturn({
  purchasePrice,
  downPayment = purchasePrice,
  closingCosts = 0,
  initialRepairs = 0,
  monthlyRent,
  vacancyRatePercent = 0,
  monthlyOperatingExpenses = 0,
  monthlyMortgagePayment = 0,
  monthlyEscrow = 0,
}) {
  const inputs = {
    purchasePrice, downPayment, closingCosts, initialRepairs, monthlyRent,
    vacancyRatePercent, monthlyOperatingExpenses, monthlyMortgagePayment, monthlyEscrow,
  };

  for (const [name, value] of Object.entries(inputs)) {
    if (!Number.isFinite(value) || value < 0) {
      throw new RangeError(`${name} must be a finite, non-negative number`);
    }
  }

  if (purchasePrice === 0 || downPayment > purchasePrice || vacancyRatePercent > 100 ||
      monthlyEscrow > monthlyMortgagePayment) {
    throw new RangeError('Check purchase price, down payment, vacancy rate and escrow');
  }

  const monthlyEffectiveRent = monthlyRent * (1 - vacancyRatePercent / 100);
  const monthlyNetOperatingIncome = monthlyEffectiveRent - monthlyOperatingExpenses;
  const monthlyDebtService = monthlyMortgagePayment - monthlyEscrow;
  const monthlyCashFlow = monthlyNetOperatingIncome - monthlyDebtService;
  const annualCashFlow = monthlyCashFlow * 12;
  const annualNetOperatingIncome = monthlyNetOperatingIncome * 12;
  const totalCashInvested = downPayment + closingCosts + initialRepairs;

  return {
    monthlyEffectiveRent,
    monthlyDebtService,
    annualNetOperatingIncome,
    monthlyCashFlow,
    annualCashFlow,
    totalCashInvested,
    cashOnCashReturnPercent: totalCashInvested === 0 ? null : annualCashFlow / totalCashInvested * 100,
    capRatePercent: annualNetOperatingIncome / purchasePrice * 100,
  };
}

module.exports = { calculateCashOnCashReturn };
