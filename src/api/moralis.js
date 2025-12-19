/**
 * Fetch the native balance of a wallet address
 *
 * @param {string} address - Wallet address
 * @returns {Promise<Object>} Wallet balance data
 */
export async function getWalletBalance(address) {
  const response = await fetch(
    `https://deep-index.moralis.io/api/v2/${address}/balance`,
    {
      headers: {
        "X-API-Key": import.meta.env.VITE_MORALIS_API_KEY,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch wallet balance");
  }

  return response.json();
}
