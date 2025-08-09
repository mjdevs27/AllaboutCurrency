// Comprehensive currency data with exchange rates (base: USD)
// Data is static but comprehensive for all major countries
export const currencyData = {
  // Americas
  USD: { name: "US Dollar", country: "United States", rate: 1.0, symbol: "$" },
  CAD: { name: "Canadian Dollar", country: "Canada", rate: 1.35, symbol: "C$" },
  MXN: { name: "Mexican Peso", country: "Mexico", rate: 17.2, symbol: "$" },
  BRL: { name: "Brazilian Real", country: "Brazil", rate: 5.1, symbol: "R$" },
  ARS: { name: "Argentine Peso", country: "Argentina", rate: 350.0, symbol: "$" },
  CLP: { name: "Chilean Peso", country: "Chile", rate: 890.0, symbol: "$" },
  COP: { name: "Colombian Peso", country: "Colombia", rate: 4100.0, symbol: "$" },
  PEN: { name: "Peruvian Sol", country: "Peru", rate: 3.7, symbol: "S/" },
  UYU: { name: "Uruguayan Peso", country: "Uruguay", rate: 39.0, symbol: "$U" },
  
  // Europe
  EUR: { name: "Euro", country: "Eurozone", rate: 0.85, symbol: "€" },
  GBP: { name: "British Pound", country: "United Kingdom", rate: 0.79, symbol: "£" },
  CHF: { name: "Swiss Franc", country: "Switzerland", rate: 0.88, symbol: "CHF" },
  NOK: { name: "Norwegian Krone", country: "Norway", rate: 10.8, symbol: "kr" },
  SEK: { name: "Swedish Krona", country: "Sweden", rate: 10.9, symbol: "kr" },
  DKK: { name: "Danish Krone", country: "Denmark", rate: 6.9, symbol: "kr" },
  PLN: { name: "Polish Zloty", country: "Poland", rate: 4.0, symbol: "zł" },
  CZK: { name: "Czech Koruna", country: "Czech Republic", rate: 22.8, symbol: "Kč" },
  HUF: { name: "Hungarian Forint", country: "Hungary", rate: 360.0, symbol: "Ft" },
  RON: { name: "Romanian Leu", country: "Romania", rate: 4.6, symbol: "lei" },
  BGN: { name: "Bulgarian Lev", country: "Bulgaria", rate: 1.8, symbol: "лв" },
  HRK: { name: "Croatian Kuna", country: "Croatia", rate: 6.8, symbol: "kn" },
  RUB: { name: "Russian Ruble", country: "Russia", rate: 75.0, symbol: "₽" },
  UAH: { name: "Ukrainian Hryvnia", country: "Ukraine", rate: 27.0, symbol: "₴" },
  TRY: { name: "Turkish Lira", country: "Turkey", rate: 19.0, symbol: "₺" },
  
  // Asia-Pacific
  JPY: { name: "Japanese Yen", country: "Japan", rate: 149.0, symbol: "¥" },
  CNY: { name: "Chinese Yuan", country: "China", rate: 7.2, symbol: "¥" },
  KRW: { name: "South Korean Won", country: "South Korea", rate: 1320.0, symbol: "₩" },
  INR: { name: "Indian Rupee", country: "India", rate: 83.0, symbol: "₹" },
  AUD: { name: "Australian Dollar", country: "Australia", rate: 1.5, symbol: "A$" },
  NZD: { name: "New Zealand Dollar", country: "New Zealand", rate: 1.6, symbol: "NZ$" },
  SGD: { name: "Singapore Dollar", country: "Singapore", rate: 1.35, symbol: "S$" },
  HKD: { name: "Hong Kong Dollar", country: "Hong Kong", rate: 7.8, symbol: "HK$" },
  TWD: { name: "Taiwan Dollar", country: "Taiwan", rate: 31.5, symbol: "NT$" },
  MYR: { name: "Malaysian Ringgit", country: "Malaysia", rate: 4.7, symbol: "RM" },
  THB: { name: "Thai Baht", country: "Thailand", rate: 35.5, symbol: "฿" },
  IDR: { name: "Indonesian Rupiah", country: "Indonesia", rate: 15800.0, symbol: "Rp" },
  PHP: { name: "Philippine Peso", country: "Philippines", rate: 56.0, symbol: "₱" },
  VND: { name: "Vietnamese Dong", country: "Vietnam", rate: 24500.0, symbol: "₫" },
  PKR: { name: "Pakistani Rupee", country: "Pakistan", rate: 280.0, symbol: "₨" },
  BDT: { name: "Bangladeshi Taka", country: "Bangladesh", rate: 110.0, symbol: "৳" },
  LKR: { name: "Sri Lankan Rupee", country: "Sri Lanka", rate: 325.0, symbol: "₨" },
  NPR: { name: "Nepalese Rupee", country: "Nepal", rate: 133.0, symbol: "₨" },
  MMK: { name: "Myanmar Kyat", country: "Myanmar", rate: 2100.0, symbol: "K" },
  KHR: { name: "Cambodian Riel", country: "Cambodia", rate: 4100.0, symbol: "៛" },
  LAK: { name: "Lao Kip", country: "Laos", rate: 20500.0, symbol: "₭" },
  
  // Middle East & Africa
  SAR: { name: "Saudi Riyal", country: "Saudi Arabia", rate: 3.75, symbol: "﷼" },
  AED: { name: "UAE Dirham", country: "United Arab Emirates", rate: 3.67, symbol: "د.إ" },
  QAR: { name: "Qatari Riyal", country: "Qatar", rate: 3.64, symbol: "﷼" },
  KWD: { name: "Kuwaiti Dinar", country: "Kuwait", rate: 0.31, symbol: "د.ك" },
  BHD: { name: "Bahraini Dinar", country: "Bahrain", rate: 0.38, symbol: ".د.ب" },
  OMR: { name: "Omani Rial", country: "Oman", rate: 0.38, symbol: "﷼" },
  JOD: { name: "Jordanian Dinar", country: "Jordan", rate: 0.71, symbol: "د.ا" },
  LBP: { name: "Lebanese Pound", country: "Lebanon", rate: 15000.0, symbol: "ل.ل" },
  ILS: { name: "Israeli Shekel", country: "Israel", rate: 3.7, symbol: "₪" },
  IRR: { name: "Iranian Rial", country: "Iran", rate: 42000.0, symbol: "﷼" },
  EGP: { name: "Egyptian Pound", country: "Egypt", rate: 31.0, symbol: "£" },
  ZAR: { name: "South African Rand", country: "South Africa", rate: 18.5, symbol: "R" },
  NGN: { name: "Nigerian Naira", country: "Nigeria", rate: 770.0, symbol: "₦" },
  GHS: { name: "Ghanaian Cedi", country: "Ghana", rate: 12.0, symbol: "₵" },
  KES: { name: "Kenyan Shilling", country: "Kenya", rate: 150.0, symbol: "KSh" },
  TZS: { name: "Tanzanian Shilling", country: "Tanzania", rate: 2500.0, symbol: "TSh" },
  UGX: { name: "Ugandan Shilling", country: "Uganda", rate: 3700.0, symbol: "USh" },
  ETB: { name: "Ethiopian Birr", country: "Ethiopia", rate: 55.0, symbol: "Br" },
  MAD: { name: "Moroccan Dirham", country: "Morocco", rate: 10.1, symbol: "د.م." },
  TND: { name: "Tunisian Dinar", country: "Tunisia", rate: 3.1, symbol: "د.ت" },
  DZD: { name: "Algerian Dinar", country: "Algeria", rate: 135.0, symbol: "د.ج" },
  
  // Others
  BTC: { name: "Bitcoin", country: "Digital", rate: 0.000023, symbol: "₿" },
  XAU: { name: "Gold (Troy Ounce)", country: "Commodity", rate: 0.0005, symbol: "oz" }
};

// Get list of countries for dropdown
export const getCountries = () => {
  return Object.keys(currencyData).map(code => ({
    code,
    name: currencyData[code].country,
    currency: currencyData[code].name,
    symbol: currencyData[code].symbol
  })).sort((a, b) => a.name.localeCompare(b.name));
};

// Convert currency
export const convertCurrency = (amount, fromCode, toCode) => {
  if (!currencyData[fromCode] || !currencyData[toCode]) {
    throw new Error('Invalid currency code');
  }
  
  // Convert from source currency to USD, then to target currency
  const usdAmount = amount / currencyData[fromCode].rate;
  const convertedAmount = usdAmount * currencyData[toCode].rate;
  
  return convertedAmount;
};
