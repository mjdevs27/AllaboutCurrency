import { useState } from 'react'
import CurrencyConverter from './components/CurrencyConverter'
import PPPConverter from './components/PPPConverter'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('currency')

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 Financial Converter Suite</h1>
        <p>Convert currencies and compare cost of living across countries</p>
        
        <nav className="tab-navigation">
          <button 
            className={`tab-button ${activeTab === 'currency' ? 'active' : ''}`}
            onClick={() => setActiveTab('currency')}
          >
            💱 Currency Converter
          </button>
          <button 
            className={`tab-button ${activeTab === 'ppp' ? 'active' : ''}`}
            onClick={() => setActiveTab('ppp')}
          >
            🌍 PPP Converter
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeTab === 'currency' && <CurrencyConverter />}
        {activeTab === 'ppp' && <PPPConverter />}
      </main>

      <footer className="app-footer">
        <p>
          Built with React + Vite | 
          Data includes {activeTab === 'currency' ? '60+' : '40+'} countries | 
          Static data for offline use
        </p>
      </footer>
    </div>
  )
}

export default App
