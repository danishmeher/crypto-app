import React, { useContext, useState } from "react";
import { CoinContext } from "./coinContextDef";
import "./pricing.css";

const currencyRates = {
  USD: 1,
  EUR: 0.92,
  INR: 84,
  PKR: 278,
};

const plans = [
  {
    name: "Starter",
    tagline: "Essential live tracking for everyday crypto enthusiasts.",
    monthlyUsd: 0,
    featured: false,
    cta: "Get Started Free",
    features: [
      "Top 100 live cryptocurrency prices",
      "10-day historical price charts",
      "Multi-currency switcher (USD, EUR, INR, PKR)",
      "Instant coin search & autocomplete",
    ],
  },
  {
    name: "Pro Trader",
    tagline: "Advanced analytics and alerts for active market watchers.",
    monthlyUsd: 19,
    featured: true,
    cta: "Start 14-Day Free Trial",
    features: [
      "Everything in Starter",
      "Unlimited custom price & volume alerts",
      "Extended 1-year & all-time historical charts",
      "Portfolio tracker with P&L breakdown",
      "Priority API refresh rates",
    ],
  },
  {
    name: "Enterprise",
    tagline: "Dedicated data pipelines and team access for desks & funds.",
    monthlyUsd: 79,
    featured: false,
    cta: "Contact Sales",
    features: [
      "Everything in Pro Trader",
      "Up to 15 team seats & shared watchlists",
      "CSV / JSON market data exports",
      "Webhook integrations for trading bots",
      "Dedicated 24/7 support channel",
    ],
  },
];

const Pricing = () => {
  const { currency } = useContext(CoinContext);
  const [billing, setBilling] = useState("monthly");
  const [selectedPlan, setSelectedPlan] = useState(null);

  const rate = currencyRates[currency.name] ?? 1;

  const formatPrice = (monthlyUsd) => {
    if (monthlyUsd === 0) return `${currency.symbol}0`;
    const discountedUsd =
      billing === "yearly" ? monthlyUsd * 0.8 : monthlyUsd;
    const converted = Math.round(discountedUsd * rate);
    return `${currency.symbol}${converted.toLocaleString()}`;
  };

  return (
    <div className="pricing-page">
      <div className="pricing-hero">
        <span className="section-badge">Simple, Transparent Pricing</span>
        <h1>Choose the Plan That Fits Your Strategy</h1>
        <p>
          Start free with live market tracking, or upgrade anytime for deeper
          historical charts, alerts, and portfolio insights.
        </p>

        <div className="billing-toggle">
          <button
            type="button"
            className={billing === "monthly" ? "active" : ""}
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </button>
          <button
            type="button"
            className={billing === "yearly" ? "active" : ""}
            onClick={() => setBilling("yearly")}
          >
            Yearly <span className="save-pill">Save 20%</span>
          </button>
        </div>
      </div>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <div
            className={`pricing-card ${plan.featured ? "featured" : ""}`}
            key={plan.name}
          >
            {plan.featured && <span className="popular-tag">Most Popular</span>}
            <h3>{plan.name}</h3>
            <p className="plan-tagline">{plan.tagline}</p>
            <div className="plan-price">
              <span className="amount">{formatPrice(plan.monthlyUsd)}</span>
              {plan.monthlyUsd > 0 && (
                <span className="period">
                  / month{billing === "yearly" ? " (billed yearly)" : ""}
                </span>
              )}
            </div>

            <ul className="plan-features">
              {plan.features.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>

            <button
              type="button"
              className={`plan-btn ${plan.featured ? "primary" : ""}`}
              onClick={() => setSelectedPlan(plan.name)}
            >
              {selectedPlan === plan.name ? "Selected ✓" : plan.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
