import { mockHoldings, mockCapitalGains } from '../data/mockData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const portfolioApi = {
  fetchHoldings: async () => {
    await delay(1000);
    return mockHoldings;
  },
  fetchCapitalGains: async () => {
    await delay(1000);
    return mockCapitalGains;
  }
};
