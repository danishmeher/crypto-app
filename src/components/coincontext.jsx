import { useEffect, useState } from "react";
import { CoinContext } from "./coinContextDef";

const CoinContextProvider = (props) => {
  const [allcoin, setallcoin] = useState([]);
  const [currency, setcurrency] = useState({ name: "USD", symbol: "$" });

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

  const contextvalue = {
    allcoin,
    currency,
    setcurrency,
  };

  return (
    <CoinContext.Provider value={contextvalue}>
      {props.children}
    </CoinContext.Provider>
  );
};

export default CoinContextProvider;
