import axios from 'axios';

const fetchNVDAStockData = async () => {
    try {
        const response = await axios.get('https://api.example.com/stocks/NVDA');
        return response.data;
    } catch (error) {
        console.error('Error fetching NVDA stock data:', error);
        throw error;
    }
};

// Existing functionality here

const displayNVDAStockData = async () => {
    const data = await fetchNVDAStockData();
    console.log('NVDA Stock Data:', data);
    // Display NVDA stock data on the frontend
    const stockDataContainer = document.getElementById('nvda-stock-data');
    if (stockDataContainer) {
        stockDataContainer.innerHTML = `
            <h2>NVDA Stock Data</h2>
            <p>Price: ${data.price}</p>
            <p>Change: ${data.change}</p>
            <p>Volume: ${data.volume}</p>
        `;
    }
};

displayNVDAStockData();