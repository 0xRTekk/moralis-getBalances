import { useState } from "react";
import "./App.css";
import SearchIcon from "./components/SearchIcon";
import Hero from "./components/Hero";

export default function App() {
  const [address, setAddress] = useState("");
  const [balances, setBalances] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setBalances(null);

    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        "X-API-Key": import.meta.env.VITE_MORALIS_API_KEY,
      },
    };

    fetch(
      `https://deep-index.moralis.io/api/v2.2/wallets/${address}/tokens?chain=eth&limit=25`,
      options
    )
      .then((response) => response.json())
      .then((response) => {
        console.log(response);
        setBalances(response.result);
      })
      .catch((err) => console.log(err.message))
      .finally(() => setLoading(false));
  }

  return (
    <div className="app">
      <Hero />

      <div className="card">
        <div className="card-header">
          <h1>Moralis Wallet Balances</h1>

          <form className="form" onSubmit={handleSubmit}>
            <div className="input-wrap">
              <input
                className="input"
                type="text"
                placeholder="Wallet address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              <button className="search-btn" type="submit" aria-label="Search">
                <SearchIcon />
              </button>
            </div>
          </form>
        </div>

        <div className="card-body">
          {loading && <p>Loading...</p>}

          {balances?.length ? (
            <ul className="balances-list">
              {balances.map((token) => (
                <li key={token.token_address} className="balance-item">
                  <img className="token-logo" src={token.thumbnail}/>
                  <p className="token-name">{token.name} ({token.symbol})</p>
                  <p className="token-balance">
                    Balance: {(Number(token.balance) / 10 ** token.decimals).toFixed(2)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            !loading &&
            <p className="empty">No token balances for the moment</p>
          )}
        </div>
      </div>
    </div>
  );
}
