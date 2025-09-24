import { useInfiniteQuery } from "@tanstack/react-query";
import cryptoController from "./config/controller";
import { TQ_GET_CRYPTO_LIST } from "./config/keys";

export const useGetCryptoList = (limit = 50) => {
  return useInfiniteQuery({
    queryKey: TQ_GET_CRYPTO_LIST(),
    queryFn: async ({ pageParam = { start: 1 } }) => {
      const { start } = pageParam as { start: number };
      const data = await cryptoController.getCryptoList({ start, limit });
      return { ...data, start, limit };
    },
    getNextPageParam: (lastPage) => {
      const nextStart = lastPage.start + (lastPage.limit ?? limit);
      if ((lastPage.coins?.length ?? 0) < (lastPage.limit ?? limit)) return undefined;
      return { start: nextStart };
    },
    initialPageParam: { start: 1 },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};
