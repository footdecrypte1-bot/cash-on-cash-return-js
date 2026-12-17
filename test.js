'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { calculateCashOnCashReturn } = require('./index.js');

const property = {
  purchasePrice: 250_000,
  closingCosts: 6_000,
  initialRepairs: 4_000,
  monthlyRent: 2_000,
  vacancyRatePercent: 5,
  monthlyOperatingExpenses: 650,
};
const financed = { ...property, downPayment: 50_000, monthlyMortgagePayment: 1_100 };

test('all-cash purchase', () => {
  const result = calculateCashOnCashReturn(property);
  assert.equal(result.monthlyEffectiveRent, 1_900);
  assert.equal(result.monthlyCashFlow, 1_250);
  assert.equal(result.annualCashFlow, 15_000);
  assert.equal(result.totalCashInvested, 260_000);
  assert.equal(result.cashOnCashReturnPercent.toFixed(2), '5.77');
  assert.equal(result.capRatePercent, 6);
});

test('purchase with 20% down', () => {
  const result = calculateCashOnCashReturn(financed);
  assert.equal(result.monthlyCashFlow, 150);
  assert.equal(result.annualCashFlow, 1_800);
  assert.equal(result.totalCashInvested, 60_000);
  assert.equal(result.cashOnCashReturnPercent, 3);
  assert.equal(result.capRatePercent, 6);
});

test('escrow is excluded from debt service', () => {
  assert.deepEqual(
    calculateCashOnCashReturn({ ...financed, monthlyMortgagePayment: 1_400, monthlyEscrow: 300 }),
    calculateCashOnCashReturn(financed),
  );
});

test('preserves negative cash flow and handles zero cash invested', () => {
  const result = calculateCashOnCashReturn({
    ...financed, downPayment: 0, closingCosts: 0, initialRepairs: 0, vacancyRatePercent: 100,
  });
  assert.equal(result.monthlyCashFlow, -1_750);
  assert.equal(result.cashOnCashReturnPercent, null);
});

test('rejects invalid vacancy rates and escrow', () => {
  assert.throws(() => calculateCashOnCashReturn({ ...property, vacancyRatePercent: 101 }), RangeError);
  assert.throws(() => calculateCashOnCashReturn({ ...property, monthlyEscrow: 1 }), RangeError);
});
