import React, { useState } from "react";
import "./blog.css";

const articles = [
  {
    id: 1,
    category: "Market Analysis",
    title: "Understanding Market Cap vs. Token Price in Crypto",
    date: "Dec 2, 2026",
    readTime: "4 min read",
    summary:
      "Why a $0.50 token can actually be much larger than a $500 coin, and how circulating supply shapes valuation.",
    content:
      "Many newcomers compare cryptocurrencies purely by unit price, assuming a $1 coin has more room to grow than a $50,000 coin. In reality, market capitalization — calculated as current price multiplied by circulating supply — gives a much clearer picture of a project's total value. Always compare market cap, fully diluted valuation, and 24-hour trading volume together before making decisions.",
  },
  {
    id: 2,
    category: "Guides",
    title: "How to Read 24h High, Low, and Volatility Signals",
    date: "Nov 26, 2026",
    readTime: "5 min read",
    summary:
      "Learn how daily price ranges and 24-hour percentage swings help you gauge momentum and market sentiment.",
    content:
      "The 24-hour high and low values on every CryptoPlace coin page show the full intraday trading range. When the current price sits near the 24h high alongside strong volume, buyers are in control; when the range widens sharply, expect heightened volatility. Pair these metrics with the 10-day trend chart to avoid reacting to short-term noise.",
  },
  {
    id: 3,
    category: "Security",
    title: "5 Essential Wallet Security Habits for Every Holder",
    date: "Nov 18, 2026",
    readTime: "6 min read",
    summary:
      "Protect your digital assets with hardware wallets, offline seed backups, and phishing-resistant habits.",
    content:
      "Self-custody puts you in complete control of your funds, which means security starts with good habits. Never store your recovery phrase in cloud notes or screenshots, enable hardware-key 2FA on exchanges, double-check smart contract approvals, and always verify URLs before connecting your wallet.",
  },
  {
    id: 4,
    category: "Market Analysis",
    title: "Stablecoins Explained: Liquidity Backbone of Crypto",
    date: "Nov 10, 2026",
    readTime: "4 min read",
    summary:
      "A closer look at how fiat-backed and decentralized stablecoins keep global crypto markets liquid 24/7.",
    content:
      "Stablecoins bridge traditional fiat currencies and blockchain networks by pegging their value to assets like the US Dollar. Traders rely on them to move quickly between positions without exiting to bank rails, while cross-border users leverage them for fast, low-cost settlements.",
  },
];

const categories = ["All", "Market Analysis", "Guides", "Security"];

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedArticle, setSelectedArticle] = useState(null);

  const filteredArticles =
    activeCategory === "All"
      ? articles
      : articles.filter((article) => article.category === activeCategory);

  return (
    <div className="blog-page">
      <div className="blog-hero">
        <span className="section-badge">CryptoPlace Insights</span>
        <h1>Latest News, Guides & Market Research</h1>
        <p>
          Stay informed with practical cryptocurrency guides, market breakdowns,
          and security best practices.
        </p>

        <div className="blog-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={activeCategory === cat ? "active" : ""}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="blog-grid">
        {filteredArticles.map((article) => (
          <article className="blog-card" key={article.id}>
            <div className="blog-meta">
              <span className="blog-category">{article.category}</span>
              <span className="blog-date">
                {article.date} · {article.readTime}
              </span>
            </div>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
            <button
              type="button"
              className="read-more-btn"
              onClick={() => setSelectedArticle(article)}
            >
              Read Article →
            </button>
          </article>
        ))}
      </div>

      {selectedArticle && (
        <div
          className="blog-modal-overlay"
          onClick={() => setSelectedArticle(null)}
        >
          <div className="blog-modal" onClick={(e) => e.stopPropagation()}>
            <div className="blog-meta">
              <span className="blog-category">{selectedArticle.category}</span>
              <span className="blog-date">
                {selectedArticle.date} · {selectedArticle.readTime}
              </span>
            </div>
            <h2>{selectedArticle.title}</h2>
            <p className="blog-modal-body">{selectedArticle.content}</p>
            <button
              type="button"
              className="close-modal-btn"
              onClick={() => setSelectedArticle(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
