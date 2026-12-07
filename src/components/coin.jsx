import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CoinContext } from "./coinContextDef";
import Linechart from "./linechart";
import "./coin.css";

const timeframes = [
  { label: "7D", days: 7 },
  { label: "10D", days: 10 },
  { label: "30D", days: 30 },
  { label: "90D", days: 90 },
  { label: "1Y", days: 365 },
];

const Coin = () => {
  const { coinid } = useParams();
  const [coinData, setcoinData] = useState(null);
  const [historicalData, sethistoricalData] = useState(null);
  const [days, setDays] = useState(10);
  const [chartLoading, setChartLoading] = useState(false);
  const [error, setError] = useState(null);
  const { allcoin, currency, priceTrends } = useContext(CoinContext);

  useEffect(() => {
    const controller = new AbortController();
    const apiKey = import.meta.env.VITE_COINGECKO_API_KEY;
    const headers = {
      accept: "application/json",
      ...(apiKey ? { "x-cg-demo-api-key": apiKey } : {}),
    };

    const fetchCoin = async () => {
      setError(null);
      setcoinData(null);
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/${coinid}?localization=false&tickers=false&market_data=true`,
          { headers, signal: controller.signal }
        );
        if (!res.ok) {
          throw new Error("Failed to fetch coin details.");
        }
        const json = await res.json();
        setcoinData(json);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
          setError("Unable to load coin details right now. Please try again.");
        }
      }
    };

    fetchCoin();
    return () => controller.abort();
  }, [coinid]);

  useEffect(() => {
    const controller = new AbortController();
    const apiKey = import.meta.env.VITE_COINGECKO_API_KEY;
    const headers = {
      accept: "application/json",
      ...(apiKey ? { "x-cg-demo-api-key": apiKey } : {}),
    };

    const fetchHistorical = async () => {
      setChartLoading(true);
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/${coinid}/market_chart?vs_currency=${currency.name.toLowerCase()}&days=${days}`,
          { headers, signal: controller.signal }
        );
        if (!res.ok) {
          throw new Error("Failed to fetch historical chart data.");
        }
        const json = await res.json();
        sethistoricalData(json);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setChartLoading(false);
        }
      }
    };

    fetchHistorical();
    return () => controller.abort();
  }, [coinid, currency, days]);

  if (error) {
    return (
      <div className="coin">
        <div className="coin-name">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  const currencyKey = currency.name.toLowerCase();
  const liveCoin = allcoin.find((item) => item.id === coinid);
  const currentPrice =
    liveCoin?.current_price ??
    coinData?.market_data?.current_price?.[currencyKey];
  const marketCap = coinData?.market_data?.market_cap?.[currencyKey];
  const high24h =
    liveCoin?.high_24h ?? coinData?.market_data?.high_24h?.[currencyKey];
  const low24h =
    liveCoin?.low_24h ?? coinData?.market_data?.low_24h?.[currencyKey];
  const trendClass =
    priceTrends[coinid] === "up"
      ? "price-up"
      : priceTrends[coinid] === "down"
        ? "price-down"
        : "";

  if (coinData && historicalData) {
    return (
      <div className="coin">
        <div className="coin-name">
          <img src={coinData.image?.large} alt={coinData.name} />
          <p>
            {coinData.name} ({coinData.symbol?.toUpperCase()})
          </p>
        </div>

        <div className="timeframe-controls">
          {timeframes.map((tf) => (
            <button
              key={tf.days}
              type="button"
              className={days === tf.days ? "active" : ""}
              onClick={() => setDays(tf.days)}
            >
              {tf.label}
            </button>
          ))}
        </div>

        <div className={`chart ${chartLoading ? "chart-loading" : ""}`}>
          <Linechart historicalData={historicalData} />
        </div>

        <div className="coin-info">
          <ul>
            <li>Crypto Market Rank</li>
            <li>{coinData.market_cap_rank ?? "N/A"}</li>
          </ul>
          <ul>
            <li>Current Price</li>
            <li className={trendClass}>
              {currentPrice != null
                ? `${currency.symbol}${currentPrice.toLocaleString(undefined, {
                    maximumFractionDigits: 6,
                  })}`
                : "N/A"}
            </li>
          </ul>
          <ul>
            <li>Market Cap</li>
            <li>
              {marketCap != null
                ? `${currency.symbol}${marketCap.toLocaleString()}`
                : "N/A"}
            </li>
          </ul>
          <ul>
            <li>24h High</li>
            <li>
              {high24h != null
                ? `${currency.symbol}${high24h.toLocaleString(undefined, {
                    maximumFractionDigits: 6,
                  })}`
                : "N/A"}
            </li>
          </ul>
          <ul>
            <li>24h Low</li>
            <li>
              {low24h != null
                ? `${currency.symbol}${low24h.toLocaleString(undefined, {
                    maximumFractionDigits: 6,
                  })}`
                : "N/A"}
            </li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="spinner">
      <div className="spin"></div>
    </div>
  );
};

export default Coin;
