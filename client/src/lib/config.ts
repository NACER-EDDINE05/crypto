/**
 * Application Configuration
 * 
 * Centralized configuration for API endpoints and other settings.
 * Update the API_BASE_URL to match your backend server location.
 */

export const config = {
  // API Configuration
  api: {
    // Update this to your Spring Boot backend URL
    // Local development: http://localhost:8080
    // Production: https://your-api.com
    baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:8080',
    
    // API endpoints
    endpoints: {
      cryptos: '/cryptos',
      stats: '/cryptos/stats',
      search: '/cryptos/search',
      top5: '/cryptos/top5',
      faibleStock: '/cryptos/faible-stock',
      stockEleve: '/cryptos/stock-eleve',
      tri: '/cryptos/tri',
    },
  },

  // UI Configuration
  ui: {
    itemsPerPage: 10,
    animationDuration: 300,
  },

  // Feature Flags
  features: {
    enableExport: true,
    enableAdvancedFilters: true,
    enableCharts: true,
  },
};

/**
 * Get full API URL
 * @param endpoint - The endpoint path (e.g., '/cryptos')
 * @returns Full URL to the API endpoint
 */
export function getApiUrl(endpoint: string): string {
  return `${config.api.baseUrl}${endpoint}`;
}
