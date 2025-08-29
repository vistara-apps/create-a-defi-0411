import React, { useEffect, useState } from 'react';
import './App.css';

const App = () => {
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 4);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="thumbnail-container">
      {/* Background Gradient */}
      <div className="gradient-bg"></div>
      
      {/* Animated Grid Pattern */}
      <div className="grid-pattern"></div>
      
      {/* Main Content */}
      <div className="content">
        {/* Header Section */}
        <div className="header">
          <div className="logo-section">
            <div className="logo-icon">
              <div className="logo-inner"></div>
            </div>
            <div className="app-title">
              <h1>DeFi Position</h1>
              <h2>Size Calculator</h2>
            </div>
          </div>
          <div className="ai-badge">
            <span>AI-Powered</span>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="dashboard-preview">
          {/* Left Panel - Calculator */}
          <div className="calculator-panel">
            <div className="panel-header">
              <h3>Position Calculator</h3>
              <div className="status-indicator active"></div>
            </div>
            <div className="calculator-content">
              <div className="input-group">
                <label>Portfolio Size</label>
                <div className="input-field">
                  <span className="currency">$</span>
                  <span className="value">10,000</span>
                </div>
              </div>
              <div className="input-group">
                <label>Risk %</label>
                <div className="input-field risk">
                  <span className="value">2.5%</span>
                  <div className="ai-suggestion">AI</div>
                </div>
              </div>
              <div className="result-box">
                <div className="result-label">Suggested Position</div>
                <div className="result-value">$250</div>
              </div>
            </div>
          </div>

          {/* Center - Chart */}
          <div className="chart-panel">
            <div className="chart-header">
              <h3>Risk Analysis</h3>
              <div className="chart-controls">
                <span className="active">1D</span>
                <span>7D</span>
                <span>30D</span>
              </div>
            </div>
            <div className="chart-container">
              <svg viewBox="0 0 300 150" className="chart-svg">
                {/* Chart Grid */}
                <defs>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3"/>
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                
                {/* Grid Lines */}
                {[0, 1, 2, 3, 4].map(i => (
                  <line key={i} x1="30" y1={30 + i * 25} x2="270" y2={30 + i * 25} stroke="#333" strokeWidth="0.5"/>
                ))}
                
                {/* Chart Line */}
                <path
                  d="M30,120 Q80,80 130,90 T230,60 T270,70"
                  stroke="#8B5CF6"
                  strokeWidth="2"
                  fill="none"
                  className={`chart-line phase-${animationPhase}`}
                />
                
                {/* Chart Area */}
                <path
                  d="M30,120 Q80,80 130,90 T230,60 T270,70 L270,130 L30,130 Z"
                  fill="url(#chartGradient)"
                  className={`chart-area phase-${animationPhase}`}
                />
                
                {/* Data Points */}
                <circle cx="130" cy="90" r="3" fill="#8B5CF6" className="data-point"/>
                <circle cx="230" cy="60" r="3" fill="#10B981" className="data-point"/>
                <circle cx="270" cy="70" r="3" fill="#F59E0B" className="data-point"/>
              </svg>
            </div>
          </div>

          {/* Right Panel - Stats */}
          <div className="stats-panel">
            <div className="panel-header">
              <h3>Live Metrics</h3>
              <div className="refresh-icon"></div>
            </div>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-label">Win Rate</div>
                <div className="stat-value green">73.2%</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">Avg Return</div>
                <div className="stat-value blue">+8.4%</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">Max Drawdown</div>
                <div className="stat-value orange">-12.1%</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">Sharpe Ratio</div>
                <div className="stat-value purple">2.8</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Features */}
        <div className="features-bar">
          <div className="feature-item">
            <div className="feature-icon blockchain"></div>
            <span>Base Integration</span>
          </div>
          <div className="feature-item">
            <div className="feature-icon ai"></div>
            <span>AI Risk Analysis</span>
          </div>
          <div className="feature-item">
            <div className="feature-icon social"></div>
            <span>Farcaster Social</span>
          </div>
          <div className="feature-item">
            <div className="feature-icon analytics"></div>
            <span>Real-time Analytics</span>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="floating-elements">
        <div className="floating-card card-1">
          <div className="card-icon"></div>
          <div className="card-text">$402 Micropayments</div>
        </div>
        <div className="floating-card card-2">
          <div className="card-icon chart"></div>
          <div className="card-text">Live DeFi Data</div>
        </div>
      </div>

      {/* Particles */}
      <div className="particles">
        {Array.from({length: 20}).map((_, i) => (
          <div key={i} className={`particle particle-${i % 4}`}></div>
        ))}
      </div>
    </div>
  );
};

export default App;