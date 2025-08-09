# 💰 Financial Converter Suite

A comprehensive currency converter and PPP (Purchasing Power Parity) cost of living calculator built with React + Vite.

## Features

### 💱 Currency Converter
- Convert between 60+ currencies from around the world
- Real-time conversion calculations (using static exchange rates)
- Quick amount buttons for easy conversion
- Popular currency pair shortcuts
- Swap currencies with one click
- Beautiful, responsive UI

### 🌍 PPP Cost of Living Converter
- Compare cost of living between 40+ countries
- Category-specific comparisons (housing, food, transportation, etc.)
- PPP-adjusted calculations showing real purchasing power
- Visual breakdown by spending category
- Quick amount presets
- Educational explanations of PPP concepts

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd CurrencyConveter
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit the URL shown in the terminal (usually `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Data Sources

- **Currency Data**: Static exchange rates relative to USD (as of 2024)
- **PPP Data**: Purchasing Power Parity indices and cost of living data
- **Coverage**: 60+ currencies and 40+ countries for PPP comparisons

## Technology Stack

- **Frontend**: React 18 + Vite
- **Styling**: CSS3 with modern features (Grid, Flexbox, Backdrop Filter)
- **Icons**: Emoji-based icons for universal compatibility
- **Responsive**: Mobile-first design with breakpoints for all screen sizes

## Project Structure

```
src/
├── components/
│   ├── CurrencyConverter.jsx    # Currency conversion component
│   ├── CurrencyConverter.css    # Currency converter styles
│   ├── PPPConverter.jsx         # PPP comparison component
│   └── PPPConverter.css         # PPP converter styles
├── data/
│   ├── currencyData.js          # Currency rates and country data
│   └── pppData.js              # PPP indices and cost of living data
├── App.jsx                      # Main app with navigation
├── App.css                      # App-level styles
├── main.jsx                     # React entry point
└── index.css                    # Global styles
```

## Features in Detail

### Currency Converter
- **Comprehensive Coverage**: Includes major world currencies plus Bitcoin and Gold
- **Smart Formatting**: Automatic number formatting with appropriate decimal places
- **Quick Conversion**: Preset amounts (1, 10, 100, 1000) for instant conversion
- **Popular Pairs**: One-click access to commonly traded currency pairs
- **Exchange Rates**: Shows current conversion rate between selected currencies

### PPP Converter
- **Category Analysis**: Break down cost of living by:
  - Housing
  - Food & Dining
  - Transportation
  - Healthcare
  - Education
  - Entertainment
- **Visual Comparison**: Color-coded results showing cost differences
- **Educational**: Explains PPP concepts and methodology
- **Practical**: Shows what your money can actually buy in different countries

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues and enhancement requests!

## Disclaimer

Exchange rates and PPP data are static and for educational/demonstration purposes. For real financial decisions, please use current market data from reliable financial sources.