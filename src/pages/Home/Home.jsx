import React, { useContext, useEffect, useState, useCallback } from "react";
import "./home.css";
import { CoinContext } from "../../context/CoinContext";
import { Link } from "react-router-dom";

function Home() {
  const { allCoin, currency } = useContext(CoinContext);
  const [displayCoin, setDisplayCoin] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCoins = useCallback(() => {
    if (!searchTerm.trim()) return allCoin;
    return allCoin.filter((coin) =>
      coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allCoin, searchTerm]);

  useEffect(() => {
    setDisplayCoin(filteredCoins());
  }, [allCoin, filteredCoins]);

  const handleSearch = (e) => {
    e.preventDefault();
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="home">
      <div className="hero">
        <h1>
          Largest <br /> Crypto Marketplace
        </h1>
        <p>
          Buy and sell cryptocurrencies, trusted by 10M wallets with over $30
          billion in transactions.
        </p>
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search crypto.."
            value={searchTerm}
            onChange={handleInputChange}
          />
          <button type="submit">Search</button>
        </form>
      </div>

      <div className="crypto-table">
        <div className="table-layout">
          <p>#</p>
          <p>Coin</p>
          <p>Price</p>
          <p style={{ textAlign: "center" }}>24H Change</p>
          <p className="market-cap">Market Cap</p>
        </div>

        {displayCoin.slice(0, 10).map((item, index) => (
          <Link
            to={`/coin/${item.id}`}
            key={item.id || index}
            className="table-layout coin-row-link"
          >
            <p>{item.market_cap_rank}</p>
            <p>
              <img
                src={item.image}
                alt={item.name}
                style={{ width: 24, height: 24, marginRight: 8 }}
              />
              {item.name} ({item.symbol?.toUpperCase()})
            </p>
            <p>
              {currency.symbol}
              {item.current_price}
            </p>
            <p
              style={{
                textAlign: "center",
                color:
                  item.price_change_percentage_24h >= 0 ? "green" : "red",
              }}
            >
              {item.price_change_percentage_24h?.toFixed(2)}%
            </p>
            <p className="market-cap">
              {currency.symbol}
              {item.market_cap}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
