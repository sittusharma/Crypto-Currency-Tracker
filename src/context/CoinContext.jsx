import { createContext, useEffect, useState } from "react";

export const CoinContext = createContext();

const CoinContextProvider = (props) => {
  const [allCoin, setAllCoin] = useState([]);
  const [currency, setCurrency] = useState({
    name: "usd",
    symbol: "$",
  });

  const fetchAllCoin = async () => {
    try {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets" +
          `?vs_currency=${currency.name}` +
          "&order=market_cap_desc&per_page=100&page=1&sparkline=false",
        {
          headers: {
            accept: "application/json",
            "x-cg-demo-api-key": "CG-jh4VhGZHKmeSp2q4KMKJMyGZ",
          },
        }
      );
      const data = await res.json();
      setAllCoin(data);
    } catch (error) {
      console.error("Error fetching coins:", error);
    }
  };

  useEffect(() => {
    fetchAllCoin();
  }, [currency]);

  const contextValue = {
    allCoin,
    currency,
    setCurrency,
  };

  return (
    <CoinContext.Provider value={contextValue}>
      {props.children}
    </CoinContext.Provider>
  );
};

export default CoinContextProvider;
