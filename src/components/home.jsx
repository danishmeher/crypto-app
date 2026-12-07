import React, { useContext, useEffect, useMemo, useState } from "react";
import "./home.css";
import { CoinContext } from "./coinContextDef";
import { Link } from "react-router-dom";

const WATCHLIST_KEY = "crypto_watchlist";

const Home = () => {
  const { allcoin, currency, priceTrends } = useContext(CoinContext);
  const [input, setinput] = useState("");
  const [visibleCount, setVisibleCount] = useState(10);
  const [activeTab, setActiveTab] = useState("all");
  const [sortConfig, setSortConfig] = useState({
    key: "market_cap_rank",
    direction: "asc",
  });
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem(WATCHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
    } catch {
      // ignore storage errors
    }
  }, [watchlist]);

  const toggleWatchlist = (event, coinId) => {
    event.preventDefault();
    event.stopPropagation();
    setWatchlist((prev) =>
      prev.includes(coinId)
        ? prev.filter((id) => id !== coinId)
        : [...prev, coinId]
    );
  };

  const inputHandler = (event) => {
    setinput(event.target.value);
    setVisibleCount(10);
  };

  const searchHandler = (event) => {
    event.preventDefault();
  };

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const getSortIndicator = (key) => {
    if (sortConfig.key !== key) return "";
    return sortConfig.direction === "asc" ? " ▲" : " ▼";
  };

  const processedCoins = useMemo(() => {
    let list = [...allcoin];

    if (activeTab === "watchlist") {
      list = list.filter((item) => watchlist.includes(item.id));
    }

    const query = input.trim().toLowerCase();
    if (query) {
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.symbol.toLowerCase().includes(query)
      );
    }

    list.sort((a, b) => {
      const aVal = a[sortConfig.key] ?? 0;
      const bVal = b[sortConfig.key] ?? 0;
      return sortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
    });

    return list;
  }, [allcoin, activeTab, watchlist, input, sortConfig]);

  return (
    <div className="home">
      <div className="hero">
        <h1>
          Largest <br /> Crypto MarketPlace
        </h1>
        <p>
          Welcome to the world's largest cryptocurrency marketplace. Track live
          prices, historical charts, and market trends in real time.
        </p>
        <form onSubmit={searchHandler}>
          <input
            onChange={inputHandler}
            value={input}
            type="text"
            placeholder="Search Crypto.."
            autoComplete="off"
          />

          <button type="submit">Search</button>
        </form>
      </div>

      <div className="table-controls">
        <div className="table-tabs">
          <button
            type="button"
            className={activeTab === "all" ? "active" : ""}
            onClick={() => {
              setActiveTab("all");
              setVisibleCount(10);
            }}
          >
            All Coins
          </button>
          <button
            type="button"
            className={activeTab === "watchlist" ? "active" : ""}
            onClick={() => {
              setActiveTab("watchlist");
              setVisibleCount(10);
            }}
          >
            ★ Watchlist ({watchlist.length})
          </button>
        </div>
      </div>

      <div className="crypto-table">
        <div className="table-layout table-header">
          <p className="sortable" onClick={() => handleSort("market_cap_rank")}>
            #{getSortIndicator("market_cap_rank")}
          </p>
          <p>Coins</p>
          <p className="sortable" onClick={() => handleSort("current_price")}>
            Price{getSortIndicator("current_price")}
          </p>
          <p
            className="sortable"
            style={{ textAlign: "center" }}
            onClick={() => handleSort("price_change_percentage_24h")}
          >
            24H Change{getSortIndicator("price_change_percentage_24h")}
          </p>
          <p
            className="market-cap sortable"
            onClick={() => handleSort("market_cap")}
          >
            Market Cap{getSortIndicator("market_cap")}
          </p>
        </div>

        {processedCoins.length === 0 ? (
          <div className="empty-state">
            {activeTab === "watchlist"
              ? "Your watchlist is empty. Click the ★ icon next to any coin to save it."
              : "No cryptocurrencies matched your search."}
          </div>
        ) : (
          processedCoins.slice(0, visibleCount).map((item) => {
            const isSaved = watchlist.includes(item.id);
            return (
              <Link
                to={`/coin/${item.id}`}
                className="table-layout"
                key={item.id}
              >
                <div className="rank-cell">
                  <button
                    type="button"
                    className={`star-btn ${isSaved ? "saved" : ""}`}
                    aria-label={
                      isSaved ? "Remove from watchlist" : "Add to watchlist"
                    }
                    onClick={(e) => toggleWatchlist(e, item.id)}
                  >
                    {isSaved ? "★" : "☆"}
                  </button>
                  <span>{item.market_cap_rank ?? "-"}</span>
                </div>
                <div className="coin-cell">
                  <img src={item.image} alt={item.name} />
                  <p>{item.name + " - " + item.symbol}</p>
                </div>
                <p
                  className={
                    priceTrends[item.id] === "up"
                      ? "price-up"
                      : priceTrends[item.id] === "down"
                        ? "price-down"
                        : ""
                  }
                >
                  {item.current_price != null
                    ? `${currency.symbol} ${item.current_price.toLocaleString(
                        undefined,
                        { maximumFractionDigits: 6 }
                      )}`
                    : "N/A"}
                </p>
                <p
                  className={
                    (item.price_change_percentage_24h ?? 0) > 0
                      ? "green"
                      : "red"
                  }
                >
                  {item.price_change_percentage_24h != null
                    ? `${item.price_change_percentage_24h.toFixed(2)} %`
                    : "N/A"}
                </p>

                <p className="market-cap">
                  {item.market_cap != null
                    ? `${currency.symbol}${item.market_cap.toLocaleString()}`
                    : "N/A"}
                </p>
              </Link>
            );
          })
        )}
      </div>

      {processedCoins.length > 10 && (
        <div className="load-more-wrap">
          {visibleCount < processedCoins.length ? (
            <button
              type="button"
              className="load-more-btn"
              onClick={() => setVisibleCount((prev) => prev + 10)}
            >
              Show More
            </button>
          ) : (
            <button
              type="button"
              className="load-more-btn"
              onClick={() => setVisibleCount(10)}
            >
              Show Less
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
