import { useState, useEffect } from 'react';
import { getCountries, convertCurrency, currencyData } from '../data/currencyData';
import './CurrencyConverter.css';

const CurrencyConverter = () => {
  const [amount, setAmount] = useState('1');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [result, setResult] = useState(0);
  const [countries] = useState(getCountries());

  useEffect(() => {
    if (amount && fromCurrency && toCurrency) {
      try {
        const convertedAmount = convertCurrency(parseFloat(amount) || 0, fromCurrency, toCurrency);
        setResult(convertedAmount);
      } catch (error) {
        console.error('Conversion error:', error);
        setResult(0);
      }
    }
  }, [amount, fromCurrency, toCurrency]);

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const formatCurrency = (value, currencyCode) => {
    const currency = currencyData[currencyCode];
    if (!currency) return value.toFixed(2);
    
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 6
    }).format(value);
  };

  const getExchangeRate = () => {
    if (fromCurrency && toCurrency) {
      const rate = convertCurrency(1, fromCurrency, toCurrency);
      return rate;
    }
    return 0;
  };

  return (
    <div className="currency-converter">
      <div className="converter-header">
        <h2>💱 Currency Converter</h2>
        <p>Convert between {countries.length} different currencies</p>
      </div>

      <div className="converter-form">
        <div className="amount-input">
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            min="0"
            step="0.01"
          />
        </div>

        <div className="currency-selectors">
          <div className="currency-selector">
            <label htmlFor="from-currency">From</label>
            <select
              id="from-currency"
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              {countries.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.code} - {country.name} ({country.symbol})
                </option>
              ))}
            </select>
            <div className="currency-info">
              {currencyData[fromCurrency]?.name}
            </div>
          </div>

          <button 
            className="swap-button" 
            onClick={handleSwapCurrencies}
            title="Swap currencies"
          >
            ⇄
          </button>

          <div className="currency-selector">
            <label htmlFor="to-currency">To</label>
            <select
              id="to-currency"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {countries.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.code} - {country.name} ({country.symbol})
                </option>
              ))}
            </select>
            <div className="currency-info">
              {currencyData[toCurrency]?.name}
            </div>
          </div>
        </div>

        <div className="conversion-result">
          <div className="result-display">
            <div className="from-amount">
              {formatCurrency(parseFloat(amount) || 0, fromCurrency)} {currencyData[fromCurrency]?.symbol}
            </div>
            <div className="equals">=</div>
            <div className="to-amount">
              {formatCurrency(result, toCurrency)} {currencyData[toCurrency]?.symbol}
            </div>
          </div>
          
          <div className="exchange-rate">
            1 {fromCurrency} = {formatCurrency(getExchangeRate(), toCurrency)} {toCurrency}
          </div>
        </div>

        <div className="quick-amounts">
          <h4>Quick Convert:</h4>
          <div className="quick-buttons">
            {[1, 10, 100, 1000].map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => setAmount(quickAmount.toString())}
                className={amount === quickAmount.toString() ? 'active' : ''}
              >
                {quickAmount}
              </button>
            ))}
          </div>
        </div>

        <div className="popular-conversions">
          <h4>Popular Conversions:</h4>
          <div className="popular-pairs">
            {[
              ['USD', 'EUR'], ['USD', 'GBP'], ['USD', 'JPY'], 
              ['EUR', 'GBP'], ['USD', 'CAD'], ['USD', 'AUD']
            ].map(([from, to]) => (
              <button
                key={`${from}-${to}`}
                onClick={() => {
                  setFromCurrency(from);
                  setToCurrency(to);
                }}
                className="popular-pair"
              >
                {from} → {to}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;
