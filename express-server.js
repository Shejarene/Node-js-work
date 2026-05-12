const express = require('express');
const app = express();
const PORT = 3000;

const conversionRates = {
  usd: 1500,
  eur: 1700,
  cny: 2000,
};

// Middleware for validation
const validateConversionInput = (req, res, next) => {
  const { amount, currency } = req.query;

  if (!amount || !currency) {
    return res.status(400).json({ error: 'Missing amount or currency' });
  }

  const numericAmount = parseFloat(amount);
  if (isNaN(numericAmount)) {
    return res.status(400).json({ error: 'Amount must be a valid number' });
  }

  const lowerCurrency = currency.toLowerCase();
  if (!conversionRates[lowerCurrency]) {
    return res.status(400).json({ error: 'Unsupported currency' });
  }

  // Attach processed values to request object
  req.validatedData = {
    amount: numericAmount,
    currency: lowerCurrency,
  };

  next();
};

// Route logic
app.get('/convert', validateConversionInput, (req, res) => {
  const { amount, currency } = req.validatedData;
  const convertedAmount = amount * conversionRates[currency];

  res.json({
    input: {
      amount: amount,
      currency: currency,
    },
    convertedAmount,
    unit: 'RWF',
  });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
