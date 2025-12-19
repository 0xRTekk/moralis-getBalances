import { useState } from "react";
// import { getWalletBalance } from "./api/moralis";
import "./App.css";
import SearchIcon from "./components/SearchIcon";
import Hero from "./components/Hero";

export default function App() {
  const [address, setAddress] = useState("");
  const [balances, setBalances] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setError(null);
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
      .then((response) => setBalances(response))
      .catch((err) => setError(err.message))
      .finally(setLoading(false));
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
          {error && <p className="error">{error}</p>}

          {balances && (
            <pre className="result">{JSON.stringify(balances, null, 2)}</pre>
          )}

          {!loading && !error && !balances && (
            <p className="empty">No token balances for the moment</p>
          )}
        </div>
      </div>
    </div>
  );
}
