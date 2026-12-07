import { useEffect, useRef, useState } from "react";
import { CoinContext } from "./coinContextDef";

const FALLBACK_FX = {
  USD: 1,
  EUR: 0.92,
  INR: 84,
  PKR: 278,
};

const CoinContextProvider = (props) => {
  const [allcoin, setallcoin] = useState([]);
  const [currency, setcurrency] = useState({ name: "USD", symbol: "$" });
  const [liveStatus, setLiveStatus] = useState("connecting");
  const [priceTrends, setPriceTrends] = useState({});
  const fxRateRef = useRef(1);

  // 1. Fetch initial market data from CoinGecko whenever currency changes
  useEffect(() => {
    const controller = new AbortController();

    const fetchAllCoin = async () => {
      const apiKey = import.meta.env.VITE_COINGECKO_API_KEY;
      const headers = {
        accept: "application/json",
        ...(apiKey ? { "x-cg-demo-api-key": apiKey } : {}),
      };

      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name.toLowerCase()}&include_tokens=top`,
          { method: "GET", headers, signal: controller.signal }
        );
        if (!res.ok) {
          throw new Error(`CoinGecko API error: ${res.status}`);
        }
        const data = await res.json();
        if (Array.isArray(data)) {
          // Derive live USD -> selected currency rate from USDT price
          if (currency.name === "USD") {
            fxRateRef.current = 1;
          } else {
            const usdt = data.find(
              (c) => c.symbol?.toLowerCase() === "usdt" && c.current_price > 0
            );
            fxRateRef.current =
              usdt?.current_price ?? FALLBACK_FX[currency.name] ?? 1;
          }
          setallcoin(data);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
        }
      }
    };

    fetchAllCoin();
    return () => controller.abort();
  }, [currency]);

  // 2. Connect to Binance public WebSocket for 1-second real-time price ticks
  useEffect(() => {
    let ws;
    let reconnectTimer;
    let isUnmounted = false;

    const connect = () => {
      setLiveStatus("connecting");
      try {
        ws = new WebSocket("wss://stream.binance.com:9443/ws/!miniTicker@arr");
      } catch {
        setLiveStatus("offline");
        return;
      }

      ws.onopen = () => {
        if (!isUnmounted) setLiveStatus("live");
      };

      ws.onmessage = (event) => {
        if (isUnmounted) return;
        try {
          const tickers = JSON.parse(event.data);
          if (!Array.isArray(tickers)) return;

          const tickerMap = new Map();
          for (const t of tickers) {
            if (typeof t.s === "string" && t.s.endsWith("USDT")) {
              const sym = t.s.slice(0, -4).toLowerCase();
              const closePrice = parseFloat(t.c);
              const openPrice = parseFloat(t.o);
              const highPrice = parseFloat(t.h);
              const lowPrice = parseFloat(t.l);
              if (!Number.isNaN(closePrice) && closePrice > 0) {
                const change24h =
                  !Number.isNaN(openPrice) && openPrice > 0
                    ? ((closePrice - openPrice) / openPrice) * 100
                    : null;
                tickerMap.set(sym, {
                  closePrice,
                  change24h,
                  highPrice: !Number.isNaN(highPrice) ? highPrice : null,
                  lowPrice: !Number.isNaN(lowPrice) ? lowPrice : null,
                });
              }
            }
          }

          if (tickerMap.size === 0) return;

          const rate = fxRateRef.current;
          const trends = {};

          setallcoin((prevCoins) => {
            if (prevCoins.length === 0) return prevCoins;
            let changed = false;

            const nextCoins = prevCoins.map((coin) => {
              const live = tickerMap.get(coin.symbol?.toLowerCase());
              if (!live) return coin;

              const newPrice = Number((live.closePrice * rate).toPrecision(8));
              if (newPrice === coin.current_price) return coin;

              changed = true;
              if (coin.current_price != null) {
                trends[coin.id] = newPrice > coin.current_price ? "up" : "down";
              }

              return {
                ...coin,
                current_price: newPrice,
                high_24h:
                  live.highPrice != null
                    ? Number((live.highPrice * rate).toPrecision(8))
                    : coin.high_24h,
                low_24h:
                  live.lowPrice != null
                    ? Number((live.lowPrice * rate).toPrecision(8))
                    : coin.low_24h,
                price_change_percentage_24h:
                  live.change24h ?? coin.price_change_percentage_24h,
              };
            });

            if (changed && Object.keys(trends).length > 0) {
              setPriceTrends((prev) => ({ ...prev, ...trends }));
            }

            return changed ? nextCoins : prevCoins;
          });
        } catch {
          // ignore malformed tick frames
        }
      };

      ws.onerror = () => {
        if (!isUnmounted) setLiveStatus("offline");
      };

      ws.onclose = () => {
        if (!isUnmounted) {
          setLiveStatus("offline");
          reconnectTimer = setTimeout(connect, 5000);
        }
      };
    };

    connect();

    return () => {
      isUnmounted = true;
      clearTimeout(reconnectTimer);
      if (ws && ws.readyState <= WebSocket.OPEN) {
        ws.close();
      }
    };
  }, []);

  const contextvalue = {
    allcoin,
    currency,
    setcurrency,
    liveStatus,
    priceTrends,
  };

  return (
    <CoinContext.Provider value={contextvalue}>
      {props.children}
    </CoinContext.Provider>
  );
};

export default CoinContextProvider;
