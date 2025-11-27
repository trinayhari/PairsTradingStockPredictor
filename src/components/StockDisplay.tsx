import React from 'react';

const StockDisplay: React.FC = () => {
    const stockSymbol = 'NVIDIA'; // Updated to NVIDIA stock symbol

    return (
        <div>
            <h1>Stock Information</h1>
            <p>Current Stock Symbol: {stockSymbol}</p>
        </div>
    );
};

export default StockDisplay;