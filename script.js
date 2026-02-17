const container = document.getElementById("cryptoContainer");
const trendingDiv = document.getElementById("trendingCoin");

const coins = ["bitcoin", "ethereum", "solana", "cardano", "dogecoin"];

let previousPrices = {};

async function fetchPrices() {
    try {
        const res = await fetch(
            `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${coins.join(",")}`
        );

        const data = await res.json();
        displayCoins(data);
    } catch (error) {
        console.log("Error fetching data:", error);
    }
}

function displayCoins(data) {
    container.innerHTML = "";

    let trendingCoin = null;
    let highestGain = -Infinity;

    data.forEach(coin => {

        const currentPrice = coin.current_price;
        const previousPrice = previousPrices[coin.id] || currentPrice;

        const changeClass = currentPrice >= previousPrice ? "up" : "down";
        const arrow = currentPrice >= previousPrice ? "↑" : "↓";

        if (coin.price_change_percentage_24h > highestGain) {
            highestGain = coin.price_change_percentage_24h;
            trendingCoin = coin;
        }

        const card = document.createElement("div");
        card.className = "crypto-card";

        card.innerHTML = `
            <h2>${coin.name}</h2>
            <div class="price ${changeClass}">
                $${currentPrice} ${arrow}
            </div>
            <p>24h Change: ${coin.price_change_percentage_24h.toFixed(2)}%</p>
        `;

        container.appendChild(card);

        previousPrices[coin.id] = currentPrice;
    });

    if (trendingCoin) {
        trendingDiv.innerHTML = `
            🔥 Trending Coin: ${trendingCoin.name} 
            (${trendingCoin.price_change_percentage_24h.toFixed(2)}% ↑)
        `;
    }
}

// Poll every 5 seconds
fetchPrices();
setInterval(fetchPrices, 5000);
