// Assuming the original file had some content related to stock symbols

const stockSymbol = 'NVIDIA'; // Updated stock symbol for NVIDIA

function fetchStockData() {
    const apiUrl = `https://api.example.com/stocks/${stockSymbol}`;
    // Fetch stock data logic remains unchanged
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            // Process stock data
            console.log(data);
        })
        .catch(error => {
            console.error('Error fetching stock data:', error);
        });
}

// Call the function to fetch stock data
fetchStockData();