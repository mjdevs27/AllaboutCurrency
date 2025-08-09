// PPP (Purchasing Power Parity) data - Cost of living index relative to USD
// Higher values mean more expensive, lower values mean cheaper
// Base: United States = 1.0
export const pppData = {
  // Americas
  "United States": { 
    code: "USD", 
    pppIndex: 1.0, 
    costOfLiving: 1.0,
    categories: {
      housing: 1.0,
      food: 1.0,
      transportation: 1.0,
      healthcare: 1.0,
      education: 1.0,
      entertainment: 1.0
    }
  },
  "Canada": { 
    code: "CAD", 
    pppIndex: 0.85, 
    costOfLiving: 0.85,
    categories: {
      housing: 0.80,
      food: 0.90,
      transportation: 0.85,
      healthcare: 0.60,
      education: 0.70,
      entertainment: 0.85
    }
  },
  "Mexico": { 
    code: "MXN", 
    pppIndex: 0.45, 
    costOfLiving: 0.45,
    categories: {
      housing: 0.35,
      food: 0.50,
      transportation: 0.40,
      healthcare: 0.30,
      education: 0.40,
      entertainment: 0.50
    }
  },
  "Brazil": { 
    code: "BRL", 
    pppIndex: 0.42, 
    costOfLiving: 0.42,
    categories: {
      housing: 0.35,
      food: 0.45,
      transportation: 0.40,
      healthcare: 0.35,
      education: 0.45,
      entertainment: 0.50
    }
  },
  "Argentina": { 
    code: "ARS", 
    pppIndex: 0.38, 
    costOfLiving: 0.38,
    categories: {
      housing: 0.30,
      food: 0.40,
      transportation: 0.35,
      healthcare: 0.25,
      education: 0.35,
      entertainment: 0.45
    }
  },
  
  // Europe
  "Eurozone": { 
    code: "EUR", 
    pppIndex: 0.88, 
    costOfLiving: 0.88,
    categories: {
      housing: 0.85,
      food: 0.90,
      transportation: 0.85,
      healthcare: 0.70,
      education: 0.60,
      entertainment: 0.90
    }
  },
  "United Kingdom": { 
    code: "GBP", 
    pppIndex: 0.92, 
    costOfLiving: 0.92,
    categories: {
      housing: 1.10,
      food: 0.85,
      transportation: 0.90,
      healthcare: 0.60,
      education: 0.80,
      entertainment: 0.95
    }
  },
  "Switzerland": { 
    code: "CHF", 
    pppIndex: 1.35, 
    costOfLiving: 1.35,
    categories: {
      housing: 1.50,
      food: 1.40,
      transportation: 1.20,
      healthcare: 1.10,
      education: 1.00,
      entertainment: 1.30
    }
  },
  "Norway": { 
    code: "NOK", 
    pppIndex: 1.25, 
    costOfLiving: 1.25,
    categories: {
      housing: 1.30,
      food: 1.35,
      transportation: 1.15,
      healthcare: 0.80,
      education: 0.70,
      entertainment: 1.20
    }
  },
  "Sweden": { 
    code: "SEK", 
    pppIndex: 1.05, 
    costOfLiving: 1.05,
    categories: {
      housing: 1.10,
      food: 1.15,
      transportation: 1.00,
      healthcare: 0.70,
      education: 0.60,
      entertainment: 1.05
    }
  },
  "Denmark": { 
    code: "DKK", 
    pppIndex: 1.20, 
    costOfLiving: 1.20,
    categories: {
      housing: 1.25,
      food: 1.30,
      transportation: 1.10,
      healthcare: 0.75,
      education: 0.65,
      entertainment: 1.15
    }
  },
  "Poland": { 
    code: "PLN", 
    pppIndex: 0.52, 
    costOfLiving: 0.52,
    categories: {
      housing: 0.45,
      food: 0.55,
      transportation: 0.50,
      healthcare: 0.40,
      education: 0.45,
      entertainment: 0.55
    }
  },
  "Russia": { 
    code: "RUB", 
    pppIndex: 0.35, 
    costOfLiving: 0.35,
    categories: {
      housing: 0.25,
      food: 0.40,
      transportation: 0.30,
      healthcare: 0.20,
      education: 0.30,
      entertainment: 0.40
    }
  },
  "Turkey": { 
    code: "TRY", 
    pppIndex: 0.32, 
    costOfLiving: 0.32,
    categories: {
      housing: 0.25,
      food: 0.35,
      transportation: 0.30,
      healthcare: 0.25,
      education: 0.30,
      entertainment: 0.35
    }
  },
  
  // Asia-Pacific
  "Japan": { 
    code: "JPY", 
    pppIndex: 0.85, 
    costOfLiving: 0.85,
    categories: {
      housing: 0.90,
      food: 0.75,
      transportation: 0.80,
      healthcare: 0.70,
      education: 0.80,
      entertainment: 0.90
    }
  },
  "China": { 
    code: "CNY", 
    pppIndex: 0.45, 
    costOfLiving: 0.45,
    categories: {
      housing: 0.55,
      food: 0.35,
      transportation: 0.40,
      healthcare: 0.30,
      education: 0.40,
      entertainment: 0.50
    }
  },
  "South Korea": { 
    code: "KRW", 
    pppIndex: 0.75, 
    costOfLiving: 0.75,
    categories: {
      housing: 0.80,
      food: 0.70,
      transportation: 0.65,
      healthcare: 0.60,
      education: 0.85,
      entertainment: 0.80
    }
  },
  "India": { 
    code: "INR", 
    pppIndex: 0.22, 
    costOfLiving: 0.22,
    categories: {
      housing: 0.15,
      food: 0.25,
      transportation: 0.20,
      healthcare: 0.15,
      education: 0.20,
      entertainment: 0.30
    }
  },
  "Australia": { 
    code: "AUD", 
    pppIndex: 0.95, 
    costOfLiving: 0.95,
    categories: {
      housing: 1.05,
      food: 0.90,
      transportation: 0.95,
      healthcare: 0.75,
      education: 0.85,
      entertainment: 1.00
    }
  },
  "Singapore": { 
    code: "SGD", 
    pppIndex: 1.15, 
    costOfLiving: 1.15,
    categories: {
      housing: 1.40,
      food: 0.95,
      transportation: 1.00,
      healthcare: 0.80,
      education: 1.20,
      entertainment: 1.10
    }
  },
  "Thailand": { 
    code: "THB", 
    pppIndex: 0.35, 
    costOfLiving: 0.35,
    categories: {
      housing: 0.25,
      food: 0.40,
      transportation: 0.30,
      healthcare: 0.20,
      education: 0.35,
      entertainment: 0.45
    }
  },
  "Indonesia": { 
    code: "IDR", 
    pppIndex: 0.28, 
    costOfLiving: 0.28,
    categories: {
      housing: 0.20,
      food: 0.30,
      transportation: 0.25,
      healthcare: 0.15,
      education: 0.25,
      entertainment: 0.35
    }
  },
  "Malaysia": { 
    code: "MYR", 
    pppIndex: 0.38, 
    costOfLiving: 0.38,
    categories: {
      housing: 0.30,
      food: 0.40,
      transportation: 0.35,
      healthcare: 0.25,
      education: 0.40,
      entertainment: 0.45
    }
  },
  "Philippines": { 
    code: "PHP", 
    pppIndex: 0.32, 
    costOfLiving: 0.32,
    categories: {
      housing: 0.25,
      food: 0.35,
      transportation: 0.30,
      healthcare: 0.20,
      education: 0.30,
      entertainment: 0.40
    }
  },
  "Vietnam": { 
    code: "VND", 
    pppIndex: 0.25, 
    costOfLiving: 0.25,
    categories: {
      housing: 0.18,
      food: 0.28,
      transportation: 0.22,
      healthcare: 0.15,
      education: 0.20,
      entertainment: 0.35
    }
  },
  "Pakistan": { 
    code: "PKR", 
    pppIndex: 0.18, 
    costOfLiving: 0.18,
    categories: {
      housing: 0.12,
      food: 0.20,
      transportation: 0.15,
      healthcare: 0.10,
      education: 0.15,
      entertainment: 0.25
    }
  },
  "Bangladesh": { 
    code: "BDT", 
    pppIndex: 0.15, 
    costOfLiving: 0.15,
    categories: {
      housing: 0.10,
      food: 0.18,
      transportation: 0.12,
      healthcare: 0.08,
      education: 0.12,
      entertainment: 0.20
    }
  },
  
  // Middle East & Africa
  "Saudi Arabia": { 
    code: "SAR", 
    pppIndex: 0.65, 
    costOfLiving: 0.65,
    categories: {
      housing: 0.55,
      food: 0.70,
      transportation: 0.50,
      healthcare: 0.60,
      education: 0.75,
      entertainment: 0.70
    }
  },
  "United Arab Emirates": { 
    code: "AED", 
    pppIndex: 0.75, 
    costOfLiving: 0.75,
    categories: {
      housing: 0.85,
      food: 0.70,
      transportation: 0.60,
      healthcare: 0.70,
      education: 0.90,
      entertainment: 0.80
    }
  },
  "Israel": { 
    code: "ILS", 
    pppIndex: 0.85, 
    costOfLiving: 0.85,
    categories: {
      housing: 0.95,
      food: 0.80,
      transportation: 0.75,
      healthcare: 0.70,
      education: 0.80,
      entertainment: 0.90
    }
  },
  "Egypt": { 
    code: "EGP", 
    pppIndex: 0.25, 
    costOfLiving: 0.25,
    categories: {
      housing: 0.18,
      food: 0.28,
      transportation: 0.20,
      healthcare: 0.15,
      education: 0.20,
      entertainment: 0.30
    }
  },
  "South Africa": { 
    code: "ZAR", 
    pppIndex: 0.35, 
    costOfLiving: 0.35,
    categories: {
      housing: 0.25,
      food: 0.40,
      transportation: 0.30,
      healthcare: 0.20,
      education: 0.35,
      entertainment: 0.45
    }
  },
  "Nigeria": { 
    code: "NGN", 
    pppIndex: 0.20, 
    costOfLiving: 0.20,
    categories: {
      housing: 0.15,
      food: 0.22,
      transportation: 0.18,
      healthcare: 0.12,
      education: 0.18,
      entertainment: 0.25
    }
  },
  "Kenya": { 
    code: "KES", 
    pppIndex: 0.22, 
    costOfLiving: 0.22,
    categories: {
      housing: 0.18,
      food: 0.25,
      transportation: 0.20,
      healthcare: 0.15,
      education: 0.20,
      entertainment: 0.28
    }
  }
};

// Get list of countries for PPP comparison
export const getPPPCountries = () => {
  return Object.keys(pppData).map(country => ({
    name: country,
    code: pppData[country].code,
    pppIndex: pppData[country].pppIndex,
    costOfLiving: pppData[country].costOfLiving
  })).sort((a, b) => a.name.localeCompare(b.name));
};

// Calculate PPP adjusted value
export const calculatePPP = (amount, fromCountry, toCountry) => {
  if (!pppData[fromCountry] || !pppData[toCountry]) {
    throw new Error('Invalid country name');
  }
  
  // Adjust amount based on PPP difference
  const fromPPP = pppData[fromCountry].pppIndex;
  const toPPP = pppData[toCountry].pppIndex;
  
  return amount * (toPPP / fromPPP);
};

// Calculate category-specific PPP
export const calculateCategoryPPP = (amount, fromCountry, toCountry, category) => {
  if (!pppData[fromCountry] || !pppData[toCountry]) {
    throw new Error('Invalid country name');
  }
  
  if (!pppData[fromCountry].categories[category] || !pppData[toCountry].categories[category]) {
    throw new Error('Invalid category');
  }
  
  const fromCategoryPPP = pppData[fromCountry].categories[category];
  const toCategoryPPP = pppData[toCountry].categories[category];
  
  return amount * (toCategoryPPP / fromCategoryPPP);
};
