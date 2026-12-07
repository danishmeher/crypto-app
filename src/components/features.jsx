import React from "react";
import { Link } from "react-router-dom";
import "./features.css";

const featureList = [
  {
    icon: "⚡",
    title: "Real-Time Market Data",
    description:
      "Track live cryptocurrency prices, 24-hour percentage changes, and market capitalization updated directly from CoinGecko.",
  },
  {
    icon: "🌍",
    title: "Multi-Currency Support",
    description:
      "Switch effortlessly between USD, EUR, INR, and PKR from the navbar to view prices and stats in your local currency.",
  },
  {
    icon: "📈",
    title: "Interactive Price Charts",
    description:
      "Analyze 10-day historical price trends with clean, interactive line charts on every individual coin page.",
  },
  {
    icon: "🔍",
    title: "Instant Coin Search",
    description:
      "Find any cryptocurrency in seconds using smart autocomplete suggestions and instant table filtering.",
  },
  {
    icon: "📊",
    title: "Deep Coin Analytics",
    description:
      "Inspect market cap rank, 24h highs and lows, and live valuation metrics at a glance without clutter.",
  },
  {
    icon: "🛡️",
    title: "Fast & Responsive UI",
    description:
      "Built for desktop and mobile devices so you can monitor crypto markets cleanly from anywhere.",
  },
];

const Features = () => {
  return (
    <div className="features-page">
      <div className="features-hero">
        <span className="section-badge">Platform Capabilities</span>
        <h1>
          Everything You Need to <br /> Track the Crypto Market
        </h1>
        <p>
          CryptoPlace combines real-time pricing, clean historical charts, and
          multi-currency tracking in one fast, distraction-free interface.
        </p>
      </div>

      <div className="features-grid">
        {featureList.map((feature) => (
          <div className="feature-card" key={feature.title}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="features-cta">
        <h2>Ready to explore live markets?</h2>
        <p>
          Jump straight into the live market dashboard or compare plans for
          advanced alerts and analytics.
        </p>
        <div className="features-cta-actions">
          <Link to="/" className="cta-primary">
            Explore Markets
          </Link>
          <Link to="/pricing" className="cta-secondary">
            View Pricing
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Features;
