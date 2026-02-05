export type InstrumentType = 'ETF' | 'Direct stock' | 'Mutual Fund';

export const ASSET_FILTER_HIERARCHY = {
  Equities: {
    instrument: ['ETF', 'Direct stock', 'Mutual Fund'],
  },
  Bonds: {
    instrument: ['ETF', 'Mutual Fund'],
  },
} as const;

export type AssetCategory = keyof typeof ASSET_FILTER_HIERARCHY;

export interface Asset {
  id: string;
  name: string;
  ticker: string;
  category: AssetCategory;
  instrument: InstrumentType;
  return1Y: string;
  exchange: string;
  minInvestment: string;
}

const MOCK_ASSETS: Asset[] = [
  // Equities
  { id: '1', name: 'Vanguard Total Stock Market', ticker: 'VTI', category: 'Equities', instrument: 'ETF', return1Y: '+12.5%', exchange: 'NYSE', minInvestment: '100' },
  { id: '2', name: 'Apple Inc.', ticker: 'AAPL', category: 'Equities', instrument: 'Direct stock', return1Y: '+25.4%', exchange: 'NASDAQ', minInvestment: '100' },
  { id: '3', name: 'Fidelity 500 Index', ticker: 'FXAIX', category: 'Equities', instrument: 'Mutual Fund', return1Y: '+15.2%', exchange: 'NASDAQ', minInvestment: '300' },
  { id: '4', name: 'Tesla Inc.', ticker: 'TSLA', category: 'Equities', instrument: 'Direct stock', return1Y: '-5.2%', exchange: 'NASDAQ', minInvestment: '100' },
  { id: '5', name: 'Invesco QQQ', ticker: 'QQQ', category: 'Equities', instrument: 'ETF', return1Y: '+35.1%', exchange: 'NASDAQ', minInvestment: '100' },
  { id: '6', name: 'Amazon.com Inc.', ticker: 'AMZN', category: 'Equities', instrument: 'Direct stock', return1Y: '+18.9%', exchange: 'NASDAQ', minInvestment: '500' },
  { id: '7', name: 'Vanguard Growth Index', ticker: 'VIGAX', category: 'Equities', instrument: 'Mutual Fund', return1Y: '+22.3%', exchange: 'NASDAQ', minInvestment: '100' },
  { id: '8', name: 'Microsoft Corp', ticker: 'MSFT', category: 'Equities', instrument: 'Direct stock', return1Y: '+28.1%', exchange: 'NASDAQ', minInvestment: '600' },
  { id: '9', name: 'SPDR S&P 500', ticker: 'SPY', category: 'Equities', instrument: 'ETF', return1Y: '+16.8%', exchange: 'NYSE', minInvestment: '100' },
  { id: '10', name: 'Google (Alphabet)', ticker: 'GOOGL', category: 'Equities', instrument: 'Direct stock', return1Y: '+45.0%', exchange: 'NASDAQ', minInvestment: '100' },
  { id: '11', name: 'Vanguard Total Stock Market', ticker: 'VTI', category: 'Equities', instrument: 'ETF', return1Y: '+12.5%', exchange: 'NYSE', minInvestment: '100' },
  { id: '12', name: 'Apple Inc.', ticker: 'AAPL', category: 'Equities', instrument: 'Direct stock', return1Y: '+25.4%', exchange: 'NASDAQ', minInvestment: '500' },
  { id: '13', name: 'Fidelity 500 Index', ticker: 'FXAIX', category: 'Equities', instrument: 'Mutual Fund', return1Y: '+15.2%', exchange: 'NASDAQ', minInvestment: '300' },
  { id: '14', name: 'Tesla Inc.', ticker: 'TSLA', category: 'Equities', instrument: 'Direct stock', return1Y: '-5.2%', exchange: 'NASDAQ', minInvestment: '100' },
  { id: '15', name: 'Invesco QQQ', ticker: 'QQQ', category: 'Equities', instrument: 'ETF', return1Y: '+35.1%', exchange: 'NASDAQ', minInvestment: '100' },
  { id: '16', name: 'Amazon.com Inc.', ticker: 'AMZN', category: 'Equities', instrument: 'Direct stock', return1Y: '+18.9%', exchange: 'NASDAQ', minInvestment: '500' },
  { id: '17', name: 'Vanguard Growth Index', ticker: 'VIGAX', category: 'Equities', instrument: 'Mutual Fund', return1Y: '+22.3%', exchange: 'NASDAQ', minInvestment: '100' },
  { id: '18', name: 'Microsoft Corp', ticker: 'MSFT', category: 'Equities', instrument: 'Direct stock', return1Y: '+28.1%', exchange: 'NASDAQ', minInvestment: '600' },
  { id: '19', name: 'SPDR S&P 500', ticker: 'SPY', category: 'Equities', instrument: 'ETF', return1Y: '+16.8%', exchange: 'NYSE', minInvestment: '100' },
  { id: '20', name: 'Google (Alphabet)', ticker: 'GOOGL', category: 'Equities', instrument: 'Direct stock', return1Y: '+45.0%', exchange: 'NASDAQ', minInvestment: '100' },
  
  // Bonds
  { id: '21', name: 'Vanguard Total Bond Market', ticker: 'BND', category: 'Bonds', instrument: 'ETF', return1Y: '+2.1%', exchange: 'NASDAQ', minInvestment: '300' },
  { id: '22', name: 'iShares Core US Aggregate', ticker: 'AGG', category: 'Bonds', instrument: 'ETF', return1Y: '+1.8%', exchange: 'NYSE', minInvestment: '100' },
  { id: '23', name: 'Fidelity US Bond Index', ticker: 'FXNAX', category: 'Bonds', instrument: 'Mutual Fund', return1Y: '+2.0%', exchange: 'NASDAQ', minInvestment: '100' },
  { id: '24', name: 'Vanguard Short-Term Bond', ticker: 'BSV', category: 'Bonds', instrument: 'ETF', return1Y: '+3.5%', exchange: 'NYSE', minInvestment: '500' },
  { id: '25', name: 'PIMCO Income Fund', ticker: 'PONAX', category: 'Bonds', instrument: 'Mutual Fund', return1Y: '+4.2%', exchange: 'NASDAQ', minInvestment: '1000' },
  { id: '26', name: 'Vanguard Total Bond Market', ticker: 'BND', category: 'Bonds', instrument: 'ETF', return1Y: '+2.1%', exchange: 'NASDAQ', minInvestment: '100' },
  { id: '27', name: 'iShares Core US Aggregate', ticker: 'AGG', category: 'Bonds', instrument: 'ETF', return1Y: '+1.8%', exchange: 'NYSE', minInvestment: '100' },
  { id: '28', name: 'Fidelity US Bond Index', ticker: 'FXNAX', category: 'Bonds', instrument: 'Mutual Fund', return1Y: '+2.0%', exchange: 'NASDAQ', minInvestment: '700' },
  { id: '29', name: 'Vanguard Short-Term Bond', ticker: 'BSV', category: 'Bonds', instrument: 'ETF', return1Y: '+3.5%', exchange: 'NYSE', minInvestment: '1000' },
  { id: '30', name: 'PIMCO Income Fund', ticker: 'PONAX', category: 'Bonds', instrument: 'Mutual Fund', return1Y: '+4.2%', exchange: 'NASDAQ', minInvestment: '1000' },
  { id: '31', name: 'Vanguard Total Bond Market', ticker: 'BND', category: 'Bonds', instrument: 'ETF', return1Y: '+2.1%', exchange: 'NASDAQ', minInvestment: '900' },
  { id: '32', name: 'iShares Core US Aggregate', ticker: 'AGG', category: 'Bonds', instrument: 'ETF', return1Y: '+1.8%', exchange: 'NYSE', minInvestment: '100' },
  { id: '33', name: 'Fidelity US Bond Index', ticker: 'FXNAX', category: 'Bonds', instrument: 'Mutual Fund', return1Y: '+2.0%', exchange: 'NASDAQ', minInvestment: '100' },
  { id: '34', name: 'Vanguard Short-Term Bond', ticker: 'BSV', category: 'Bonds', instrument: 'ETF', return1Y: '+3.5%', exchange: 'NYSE', minInvestment: '1000' },
  { id: '35', name: 'PIMCO Income Fund', ticker: 'PONAX', category: 'Bonds', instrument: 'Mutual Fund', return1Y: '+4.2%', exchange: 'NASDAQ', minInvestment: '1000' },
  { id: '36', name: 'Vanguard Total Bond Market', ticker: 'BND', category: 'Bonds', instrument: 'ETF', return1Y: '+2.1%', exchange: 'NASDAQ', minInvestment: '900' },
  { id: '37', name: 'iShares Core US Aggregate', ticker: 'AGG', category: 'Bonds', instrument: 'ETF', return1Y: '+1.8%', exchange: 'NYSE', minInvestment: '100' },
  { id: '38', name: 'Fidelity US Bond Index', ticker: 'FXNAX', category: 'Bonds', instrument: 'Mutual Fund', return1Y: '+2.0%', exchange: 'NASDAQ', minInvestment: '100' },
  { id: '39', name: 'Vanguard Short-Term Bond', ticker: 'BSV', category: 'Bonds', instrument: 'ETF', return1Y: '+3.5%', exchange: 'NYSE', minInvestment: '1000' },
  { id: '40', name: 'PIMCO Income Fund', ticker: 'PONAX', category: 'Bonds', instrument: 'Mutual Fund', return1Y: '+4.2%', exchange: 'NASDAQ', minInvestment: '1000' },
];

export const fetchAssets = async (): Promise<Asset[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_ASSETS);
    }, 1200);
  });
};

