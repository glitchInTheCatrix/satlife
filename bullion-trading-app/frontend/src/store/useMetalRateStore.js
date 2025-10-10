import { create } from 'zustand';
import apiClient from '../api/axios';

export const useMetalRateStore = create((set, get) => ({
  // State
  rates: {
    gold: null,
    silver: null
  },
  loading: false,
  error: null,
  lastUpdated: null,
  
  // Actions
  fetchMetalRate: async (metal = 'gold', currency = 'INR') => {
    if (!['gold', 'silver'].includes(metal)) {
      set({ error: 'Invalid metal type. Must be "gold" or "silver"' });
      return;
    }

    set({ loading: true, error: null });
    
    try {
      const response = await apiClient.get(`/rates/${metal}?currency=${currency}`);
      
      if (response.data) {
        const data = response.data;
        const isGold = metal === 'gold';
        const conversionFactor = isGold ? 31.1 : 1000; // Convert to grams (31.1g per troy oz for gold, 1000g per kg for silver)
        
        set(state => ({
          rates: {
            ...state.rates,
            [metal]: {
              price: (data.price / conversionFactor).toFixed(2),
              change24h: data.change24h || 0,
              lastUpdated: data.lastUpdated,
              currency: currency,
              unit: '1g',
              icon: metal,
              name: isGold ? 'Gold' : 'Silver',
              metal: metal
            }
          },
          lastUpdated: new Date().toISOString(),
          loading: false
        }));
      } else {
        throw new Error('Invalid response format');
      }
    } catch (error) {
      console.error(`Error fetching ${metal} rate:`, error);
      set({ 
        error: error.response?.data?.message || `Failed to fetch ${metal} rates. Please try again later.`,
        loading: false 
      });
    }
  },
  
  // Fetch both gold and silver rates
  fetchAllRates: async (currency = 'INR') => {
    set({ loading: true, error: null });
    
    try {
      const [goldResponse, silverResponse] = await Promise.all([
        apiClient.get(`/rates/gold?currency=${currency}`),
        apiClient.get(`/rates/silver?currency=${currency}`)
      ]);

      set(state => ({
        rates: {
          gold: {
            ...goldResponse.data,
            price: (goldResponse.data.price / 31.1).toFixed(2),
            unit: '1g',
            icon: 'gold',
            name: 'Gold',
            metal: 'gold'
          },
          silver: {
            ...silverResponse.data,
            price: (silverResponse.data.price / 1000).toFixed(2), // Convert from kg to g
            unit: '1g',
            icon: 'silver',
            name: 'Silver',
            metal: 'silver'
          }
        },
        lastUpdated: new Date().toISOString(),
        loading: false
      }));
    } catch (error) {
      console.error('Error fetching rates:', error);
      set({ 
        error: 'Failed to fetch rates. Please try again later.',
        loading: false 
      });
    }
  },
  
  // Reset state if needed
  reset: () => set({ 
    rates: { gold: null, silver: null },
    loading: false, 
    error: null, 
    lastUpdated: null 
  })
}));