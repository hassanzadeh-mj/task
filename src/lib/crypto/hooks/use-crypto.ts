
import { useMemo } from "react";
import { useGetCryptoList } from "../api/crypto";

export const useCryptoLogic = () => {
  const limit = 50; 
  const query = useGetCryptoList(limit);

  const coins = useMemo(() => {
    const pages = query.data?.pages ?? [];
    return pages.flatMap(p => p.coins ?? []);
  }, [query.data]);

  const loadMore = () => {
    if (query.hasNextPage && !query.isFetchingNextPage) query.fetchNextPage();
  };

  return {
    coins,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isFetchingNextPage: query.isFetchingNextPage,
    hasNextPage: query.hasNextPage,
    loadMore,
    refetch: query.refetch
  };
};