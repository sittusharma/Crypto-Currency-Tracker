// src/pages/Pricing/Pricing.jsx
import React from "react";
import "./pricing.css";

const plans = [
  {
    id: 1,
    name: "Starter",
    price: "$0",
    period: "per month",
    badge: "Free",
    description: "Perfect for trying out Cryptoplace and tracking a few coins.",
    features: [
      "Track up to 10 cryptocurrencies",
      "Real-time prices in USD / EUR / INR",
      "Basic 24h change and market cap view",
    ],
    highlighted: false,
  },
  {
    id: 2,
    name: "Pro",
    price: "$9",
    period: "per month",
    badge: "Most popular",
    description: "For active traders who want more data and advanced charts.",
    features: [
      "Unlimited coin tracking",
      "30‑day historical charts for all coins",
      "Custom watchlists and alerts",
      "Priority API updates",
    ],
    highlighted: true,
  },
  {
    id: 3,
    name: "Enterprise",
    price: "$29",
    period: "per month",
    badge: "For teams",
    description: "Built for funds, research desks, and power users.",
    features: [
      "Team workspaces & shared watchlists",
      "Advanced analytics and export",
      "Higher API limits for integrations",
      "Dedicated support channel",
    ],
    highlighted: false,
  },
];

function Pricing() {
  return (
    <div className="pricing">
      <div className="pricing-header">
        <h1>Simple, transparent pricing</h1>
        <p>Choose the plan that matches how you trade and track crypto.</p>
      </div>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`pricing-card ${
              plan.highlighted ? "pricing-card--highlighted" : ""
            }`}
          >
            {plan.badge && (
              <div className="pricing-badge">
                {plan.badge}
              </div>
            )}

            <h2 className="pricing-name">{plan.name}</h2>
            <div className="pricing-value">
              <span className="pricing-price">{plan.price}</span>
              <span className="pricing-period">{plan.period}</span>
            </div>

            <p className="pricing-desc">{plan.description}</p>

            <ul className="pricing-features">
              {plan.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>

            <button className="pricing-btn">
              {plan.name === "Starter" ? "Get started free" : "Choose plan"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Pricing;
