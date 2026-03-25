/**
 * Mock Data - Demo data for development and testing
 * 
 * This provides sample cryptocurrency data when the backend is unavailable.
 * Remove or disable this when connecting to the real backend.
 */

export const mockCryptos = [
  {
    id: 1,
    nom: 'Bitcoin',
    symbole: 'BTC',
    quantiteDetenue: 0.5,
  },
  {
    id: 2,
    nom: 'Ethereum',
    symbole: 'ETH',
    quantiteDetenue: 5.25,
  },
  {
    id: 3,
    nom: 'Cardano',
    symbole: 'ADA',
    quantiteDetenue: 1000.0,
  },
  {
    id: 4,
    nom: 'Solana',
    symbole: 'SOL',
    quantiteDetenue: 25.5,
  },
  {
    id: 5,
    nom: 'BNB',
    symbole: 'BNB',
    quantiteDetenue: 10.0,
  },
];

export const mockStats = {
  nombreTotal: mockCryptos.length,
  quantiteTotale: mockCryptos.reduce((sum, c) => sum + c.quantiteDetenue, 0),
  quantiteMoyenne: mockCryptos.reduce((sum, c) => sum + c.quantiteDetenue, 0) / mockCryptos.length,
  cryptoMaxQuantite: 'ADA',
  cryptoMinQuantite: 'BTC',
};
