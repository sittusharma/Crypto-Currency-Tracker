// src/pages/Feature/Feature.jsx
import React from "react";
import "./feature.css";

const features = [
  {
    id: 1,
    title: "Real-time Market Data",
    badge: "Live",
    description:
      "Track live prices, 24h change, and market cap for top cryptocurrencies across multiple fiat currencies.",
  },
  {
    id: 2,
    title: "Interactive Price Charts",
    badge: "Charts",
    description:
      "See 30‑day historical charts for every coin with smooth line graphs and clear time-based insights.",
  },
  {
    id: 3,
    title: "Smart Watchlists",
    badge: "Watchlist",
    description:
      "Create and manage personalized watchlists so your favorite coins are always one click away.",
  },
  {
    id: 4,
    title: "Multi-Currency Support",
    badge: "Global",
    description:
      "Instantly switch between USD, EUR, and INR to see prices in the currency that matters to you.",
  },
  {
    id: 5,
    title: "Secure & Reliable Data",
    badge: "Secure",
    description:
      "Powered by trusted market data providers with robust uptime and accurate price feeds.",
  },
  {
    id: 6,
    title: "Clean, Minimal UI",
    badge: "UX",
    description:
      "Dark, modern interface built for focus, with responsive layouts that work on desktop and mobile.",
  },
];

function Feature() {
  return (
    <div className="feature">
      <section className="feature-hero">
        <h1>Features built for crypto traders</h1>
        <p>
          From live prices to detailed charts, Cryptoplace gives you all the
          tools you need to understand the market at a glance.
        </p>
      </section>

      <section className="feature-grid">
        {features.map((item) => (
          <article key={item.id} className="feature-card">
            <div className="feature-card-header">
              <span className="feature-badge">{item.badge}</span>
              <h2>{item.title}</h2>
            </div>
            <p className="feature-desc">{item.description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Feature;
