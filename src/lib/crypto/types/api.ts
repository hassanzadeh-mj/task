export type CryptoItem = {
    id: string;
    name: string;
    symbol: string;
    rank: number;
    price: number;
    marketCap?: number;
    percentChange24h?: number;
    logo?: string;
  };
  
  export type CryptoListResponse = {
    coins: CryptoItem[];
    totalCount?: number;
  };
  