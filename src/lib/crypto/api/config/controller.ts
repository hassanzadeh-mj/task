
import endpoints from "./endpoints";
import type { CryptoListResponse } from "../../types/api";
import { getCache, setCache } from "@/shared/utils/idb";
import { api } from "@/shared/api/axios";

const CACHE_PREFIX = "crypto-list";

const DEFAULT_STALE_MS = (24 * 60 * 60 * 1000);

type ApiQuote = {
  price?: number;
  marketCap?: number;
  percentChange24h?: number;
};

type ApiCoin = {
  id?: string | number;
  slug?: string;
  name?: string;
  symbol?: string;
  cmcRank?: number;
  rank?: number;
  price?: number;
  quotes?: ApiQuote[];
  logo?: string;
};

const cryptoController = {
  async getCryptoList(request: { start?: number; limit?: number; forceRefresh?: boolean }): Promise<CryptoListResponse> {
    const start = request.start ?? 1;
    const limit = request.limit ?? 50;
    const cacheKey = `${CACHE_PREFIX}-${start}-${limit}`;

    if (!request.forceRefresh) {
      const cached = await getCache<CryptoListResponse>(cacheKey);
      if (cached && (Date.now() - cached.ts) < DEFAULT_STALE_MS) {
        return cached.data;
      }
    }

    const params = {
      start,
      limit,
      sortBy: "rank",
      sortType: "desc",
      convert: "USD,BTC,ETH",
      cryptoType: "all",
      tagType: "all",
      audited: false,
      aux: "ath,atl,high24h,low24h,num_market_pairs,cmc_rank,date_added,max_supply,circulating_supply,total_supply,volume_7d,volume_30d"
    };

    const url = endpoints.listing;
    
      const res = await api.get(url, { 
        params,
        headers: {
          'Accept': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        }
      });
      const raw = (res.data?.data?.cryptoCurrencyList ?? res.data?.data ?? []) as unknown[];
      
      const coins = raw.map((c) => {
        const coin = c as ApiCoin;
        const firstQuote: ApiQuote | undefined = Array.isArray(coin.quotes) ? coin.quotes[0] : undefined;
        return {
          id: String(coin.id ?? coin.slug ?? coin.name),
          name: String(coin.name ?? ''),
          symbol: String(coin.symbol ?? ''),
          rank: Number(coin.cmcRank ?? coin.rank ?? 0),
          price: Number(firstQuote?.price ?? coin.price ?? 0),
          marketCap: firstQuote?.marketCap !== undefined ? Number(firstQuote.marketCap) : undefined,
          percentChange24h: firstQuote?.percentChange24h !== undefined ? Number(firstQuote.percentChange24h) : undefined,
          logo: coin.logo ? String(coin.logo) : (coin.slug ? `https://s2.coinmarketcap.com/static/img/coins/64x64/${coin.id}.png` : undefined),
        };
      });
      
      const result: CryptoListResponse = { 
        coins, 
        totalCount: res.data?.data?.totalCount ?? coins.length 
      };
      await setCache(cacheKey, result);
      return result;
    
  }
};

export default cryptoController;