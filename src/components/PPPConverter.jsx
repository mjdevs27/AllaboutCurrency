import { useState, useEffect } from 'react';
import { getPPPCountries, calculatePPP, calculateCategoryPPP, pppData } from '../data/pppData';
import './PPPConverter.css';

const PPPConverter = () => {
  const [amount, setAmount] = useState('1000');
  const [fromCountry, setFromCountry] = useState('United States');
  const [toCountry, setToCountry] = useState('India');
  const [selectedCategory, setSelectedCategory] = useState('overall');
  const [result, setResult] = useState(0);
  const [countries] = useState(getPPPCountries());
  const [categoryResults, setCategoryResults] = useState({});

  const categories = [
    { key: 'overall', name: 'Overall Cost of Living', icon: '🏠' },
    { key: 'housing', name: 'Housing', icon: '🏡' },
    { key: 'food', name: 'Food & Dining', icon: '🍽️' },
    { key: 'transportation', name: 'Transportation', icon: '🚗' },
    { key: 'healthcare', name: 'Healthcare', icon: '🏥' },
    { key: 'education', name: 'Education', icon: '🎓' },
    { key: 'entertainment', name: 'Entertainment', icon: '🎭' }
  ];

  useEffect(() => {
    if (amount && fromCountry && toCountry) {
      try {
        const inputAmount = parseFloat(amount) || 0;
        
        if (selectedCategory === 'overall') {
          const convertedAmount = calculatePPP(inputAmount, fromCountry, toCountry);
          setResult(convertedAmount);
        } else {
          const convertedAmount = calculateCategoryPPP(inputAmount, fromCountry, toCountry, selectedCategory);
          setResult(convertedAmount);
        }

        // Calculate all category results for comparison
        const categoryCalcs = {};
        categories.forEach(category => {
          if (category.key !== 'overall') {
            try {
              categoryCalcs[category.key] = calculateCategoryPPP(inputAmount, fromCountry, toCountry, category.key);
            } catch (error) {
              categoryCalcs[category.key] = 0;
            }
          }
        });
        categoryCalcs.overall = calculatePPP(inputAmount, fromCountry, toCountry);
        setCategoryResults(categoryCalcs);

      } catch (error) {
        console.error('PPP calculation error:', error);
        setResult(0);
        setCategoryResults({});
      }
    }
  }, [amount, fromCountry, toCountry, selectedCategory]);

  const handleSwapCountries = () => {
    setFromCountry(toCountry);
    setToCountry(fromCountry);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const getPPPRatio = () => {
    if (fromCountry && toCountry && pppData[fromCountry] && pppData[toCountry]) {
      const fromPPP = selectedCategory === 'overall' 
        ? pppData[fromCountry].pppIndex 
        : pppData[fromCountry].categories[selectedCategory];
      const toPPP = selectedCategory === 'overall' 
        ? pppData[toCountry].pppIndex 
        : pppData[toCountry].categories[selectedCategory];
      return (toPPP / fromPPP);
    }
    return 1;
  };

  const getCostComparisonText = () => {
    const ratio = getPPPRatio();
    if (ratio > 1.2) {
      return `${Math.round((ratio - 1) * 100)}% more expensive`;
    } else if (ratio < 0.8) {
      return `${Math.round((1 - ratio) * 100)}% less expensive`;
    } else {
      return 'Similar cost of living';
    }
  };

  return (
    <div className="ppp-converter">
      <div className="converter-header">
        <h2>🌍 PPP Cost of Living Converter</h2>
        <p>Compare purchasing power and cost of living between countries</p>
      </div>

      <div className="converter-form">
        <div className="amount-input">
          <label htmlFor="amount">Amount (USD equivalent)</label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            min="0"
            step="1"
          />
        </div>

        <div className="category-selector">
          <label>Category</label>
          <div className="category-buttons">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={selectedCategory === category.key ? 'active' : ''}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="country-selectors">
          <div className="country-selector">
            <label htmlFor="from-country">From Country</label>
            <select
              id="from-country"
              value={fromCountry}
              onChange={(e) => setFromCountry(e.target.value)}
            >
              {countries.map((country) => (
                <option key={country.name} value={country.name}>
                  {country.name} ({country.code})
                </option>
              ))}
            </select>
            <div className="ppp-info">
              PPP Index: {pppData[fromCountry]?.pppIndex.toFixed(2)}
            </div>
          </div>

          <button 
            className="swap-button" 
            onClick={handleSwapCountries}
            title="Swap countries"
          >
            ⇄
          </button>

          <div className="country-selector">
            <label htmlFor="to-country">To Country</label>
            <select
              id="to-country"
              value={toCountry}
              onChange={(e) => setToCountry(e.target.value)}
            >
              {countries.map((country) => (
                <option key={country.name} value={country.name}>
                  {country.name} ({country.code})
                </option>
              ))}
            </select>
            <div className="ppp-info">
              PPP Index: {pppData[toCountry]?.pppIndex.toFixed(2)}
            </div>
          </div>
        </div>

        <div className="conversion-result">
          <div className="result-display">
            <div className="from-amount">
              {formatCurrency(parseFloat(amount) || 0)}
              <div className="country-label">in {fromCountry}</div>
            </div>
            <div className="equals">≈</div>
            <div className="to-amount">
              {formatCurrency(result)}
              <div className="country-label">in {toCountry}</div>
            </div>
          </div>
          
          <div className="cost-comparison">
            <div className="comparison-text">
              {toCountry} is <strong>{getCostComparisonText()}</strong> than {fromCountry}
            </div>
            <div className="ppp-ratio">
              PPP Ratio: {getPPPRatio().toFixed(3)}
            </div>
          </div>
        </div>

        <div className="category-breakdown">
          <h4>Category Breakdown</h4>
          <div className="category-results">
            {categories.map((category) => {
              const categoryResult = categoryResults[category.key] || 0;
              const isSelected = selectedCategory === category.key;
              return (
                <div 
                  key={category.key} 
                  className={`category-result ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedCategory(category.key)}
                >
                  <div className="category-header">
                    <span className="category-icon">{category.icon}</span>
                    <span className="category-name">{category.name}</span>
                  </div>
                  <div className="category-value">
                    {formatCurrency(categoryResult)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="quick-amounts">
          <h4>Quick Amounts:</h4>
          <div className="quick-buttons">
            {[100, 500, 1000, 2000, 5000, 10000].map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => setAmount(quickAmount.toString())}
                className={amount === quickAmount.toString() ? 'active' : ''}
              >
                {formatCurrency(quickAmount)}
              </button>
            ))}
          </div>
        </div>

        <div className="popular-comparisons">
          <h4>Popular Comparisons:</h4>
          <div className="popular-pairs">
            {[
              ['United States', 'India'],
              ['United States', 'China'],
              ['United Kingdom', 'United States'],
              ['Switzerland', 'United States'],
              ['United States', 'Mexico'],
              ['Singapore', 'United States']
            ].map(([from, to]) => (
              <button
                key={`${from}-${to}`}
                onClick={() => {
                  setFromCountry(from);
                  setToCountry(to);
                }}
                className="popular-pair"
              >
                {from.split(' ').pop()} → {to.split(' ').pop()}
              </button>
            ))}
          </div>
        </div>

        <div className="ppp-explanation">
          <h4>💡 What is PPP?</h4>
          <p>
            Purchasing Power Parity (PPP) adjusts for cost of living differences between countries. 
            It shows what your money can actually buy in different places, not just the exchange rate conversion.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PPPConverter;
