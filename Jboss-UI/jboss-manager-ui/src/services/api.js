// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Regular functions instead of hooks
export const apiService = {
  async fetchQuery(query) {
    try {
      const response = await axios.post(`${API_BASE_URL}/query`, query, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        timeout: 5000
      });
      return response.data;
    } catch (error) {
      console.error('Query Error:', error);
      throw handleError(error);
    }
  },

  async fetchConfig() {
    try {
      const response = await axios.get(`${API_BASE_URL}/config`, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        timeout: 5000
      });
      return response.data;
    } catch (error) {
      console.error('Config Error:', error);
      throw handleError(error);
    }
  },

  async toggleDebug(packageName) {
    try {
      const response = await axios.post(`${API_BASE_URL}/debug`, packageName, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        timeout: 5000
      });
      return response.data;
    } catch (error) {
      console.error('Debug Error:', error);
      throw handleError(error);
    }
  },

  async fetchLogs() {
    try {
      const response = await axios.get(`${API_BASE_URL}/logs`, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        timeout: 5000
      });
      return response.data;
    } catch (error) {
      console.error('Logs Error:', error);
      throw handleError(error);
    }
  },

  async setProxy(proxySettings) {
    try {
      const response = await axios.post(`${API_BASE_URL}/proxy`, proxySettings, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        timeout: 5000
      });
      return response.data;
    } catch (error) {
      console.error('Proxy Error:', error);
      throw handleError(error);
    }
  }
};

function handleError(error) {
  if (error.code === 'ECONNABORTED') {
    return new Error('Connection timeout - Is the server running?');
  }
  if (!error.response) {
    return new Error('Cannot connect to server - Is the server running?');
  }
  return new Error(
    error.response?.data?.message || 
    error.response?.data || 
    'Failed to connect to JBoss server'
  );
}