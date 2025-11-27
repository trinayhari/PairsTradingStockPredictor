import axios from 'axios';

const API_URL = 'https://api.example.com/stocks';

class StockService {
    async getStockData(symbol) {
        try {
            const response = await axios.get(`${API_URL}/${symbol}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching stock data:', error);
            throw error;
        }
    }

    async getNvidiaStockData() {
        return this.getStockData('NVIDIA');
    }
}

export default new StockService();