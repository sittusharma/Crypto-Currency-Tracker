import React, { useContext, useEffect, useState } from "react";
import "./coin.css";
import { useParams } from "react-router-dom";
import { CoinContext } from "../../context/CoinContext";
import { Chart } from "react-google-charts";


function Coin() {
  const { coinId } = useParams();
  const [coinData, setCoinData] = useState(null);
  const [historicalData, setHistoricalData] = useState(null);
  const [error, setError] = useState(null);
  const { currency } = useContext(CoinContext);

  const fetchCoinData = async () => {
    try {
      setError(null);
      const url = `https://api.coingecko.com/api/v3/coins/${coinId}`;
      const response = await fetch(url, {
        method: "GET",
        headers: {
          accept: "application/json",
          "x-cg-demo-api-key": "CG-jh4VhGZHKmeSp2q4KMKJMyGZ",
        },
      });
      const data = await response.json();
      if (data.error) {
        setError(data.error);
        setCoinData(null);
      } else {
        setCoinData(data);
      }
    } catch (err) {
      setError("Failed to load coin");
      setCoinData(null);
    }
  };

  const fetchHistoricalData = async () => {
    try {
      const url =
        `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart` +
        `?vs_currency=${currency.name}&days=30`;

      const response = await fetch(url, {
        method: "GET",
        headers: {
          accept: "application/json",
          "x-cg-demo-api-key": "CG-jh4VhGZHKmeSp2q4KMKJMyGZ",
        },
      });

      const data = await response.json();
      setHistoricalData(data);
    } catch (err) {
      console.error("Failed to load historical data", err);
      setHistoricalData(null);
    }
  };

  useEffect(() => {
    fetchCoinData();
    fetchHistoricalData();
  }, [currency, coinId]);

  if (error) {
    return <div style={{ color: "white", textAlign: "center" }}>{error}</div>;
  }

  if (!coinData) {
    return (
      <div className="spinner">
        <div className="spin"></div>
      </div>
    );
  }

  let chartData = [["Date", "Price"]];
  if (historicalData && historicalData.prices) {
    chartData = [
      ["Date", "Price"],
      ...historicalData.prices.map(([ts, price]) => [new Date(ts), price]),
    ];
  }

  const chartOptions = {
    title: `${coinData.name} price - last 30 days`,
    legend: { position: "none" },
    hAxis: { title: "Date" },
    vAxis: { title: `Price (${currency.name.toUpperCase()})` },
    backgroundColor: "transparent",
  };


  const currentPrice =
    coinData.market_data?.current_price?.[currency.name] ?? null;
  const marketCap =
    coinData.market_data?.market_cap?.[currency.name] ?? null;
  const high24h =
    coinData.market_data?.high_24h?.[currency.name] ?? null;

  return (
    <div className="coin">
      <div className="coin-name">
        <img src={coinData.image?.large} alt={coinData.name} />
        <p>
          <b>
            {coinData.name} ({coinData.symbol?.toUpperCase()})
          </b>
        </p>
      </div>


      <div className="coin-price">
        <h3 style={{ color: "white" }}>Current Price</h3>
        <p style={{ color: "white", fontSize: "1.2rem" }}>
          {currentPrice !== null ? (
            <>
              {currency.symbol}
              {currentPrice.toLocaleString(undefined, {
                maximumFractionDigits: 2,
              })}
            </>
          ) : (
            "N/A"
          )}
        </p>

        <h4 style={{ color: "white", marginTop: "8px" }}>Market Cap</h4>
        <p style={{ color: "white" }}>
          {marketCap !== null ? (
            <>
              {currency.symbol}
              {marketCap.toLocaleString()}
            </>
          ) : (
            "N/A"
          )}
        </p>

        <h4 style={{ color: "white", marginTop: "8px" }}>24h High</h4>
        <p style={{ color: "white" }}>
          {high24h !== null ? (
            <>
              {currency.symbol}
              {high24h.toLocaleString(undefined, {
                maximumFractionDigits: 2,
              })}
            </>
          ) : (
            "N/A"
          )}
        </p>
      </div>


      <div className="coin-chart">
        {historicalData && historicalData.prices ? (
          <Chart
            chartType="LineChart"
            width="100%"
            height="400px"
            data={chartData}
            options={chartOptions}
            loader={<div>Loading chart...</div>}
          />
        ) : (
          <div style={{ color: "white" }}>Loading chart...</div>
        )}
      </div>


      {historicalData && historicalData.prices && (
        <div className="coin-history">
          <h3 style={{ color: "white" }}>Last 5 price points (30 days)</h3>
          <ul>
            {historicalData.prices.slice(0, 5).map(([ts, price]) => (
              <li key={ts} style={{ color: "white" }}>
                {new Date(ts).toLocaleDateString()} : {currency.symbol}
                {price.toFixed(2)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Coin;
