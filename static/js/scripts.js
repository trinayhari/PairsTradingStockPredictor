/*!
* Start Bootstrap - Scrolling Nav v5.0.6 (https://startbootstrap.com/template/scrolling-nav)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-scrolling-nav/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // Real-time profit and loss calculations
    const profitLossDisplay = document.getElementById('profitLossDisplay');
    const tradeInputs = document.querySelectorAll('.trade-input');

    tradeInputs.forEach(input => {
        input.addEventListener('input', calculateProfitLoss);
    });

    function calculateProfitLoss() {
        let totalProfitLoss = 0;
        tradeInputs.forEach(input => {
            const value = parseFloat(input.value) || 0;
            totalProfitLoss += value;
        });
        profitLossDisplay.textContent = `Total Profit/Loss: $${totalProfitLoss.toFixed(2)}`;
    }

    // Fetch real-time stock prices
    async function fetchStockPrices() {
        try {
            const response = await fetch('https://api.example.com/stock-prices'); // Replace with actual API
            const data = await response.json();
            updateTradeInputs(data);
        } catch (error) {
            console.error('Error fetching stock prices:', error);
        }
    }

    function updateTradeInputs(data) {
        tradeInputs.forEach((input, index) => {
            if (data[index]) {
                input.value = data[index].currentPrice; // Assuming data[index] contains currentPrice
                calculateProfitLoss();
            }
        });
    }

    // Fetch stock prices every 10 seconds
    setInterval(fetchStockPrices, 10000);
});