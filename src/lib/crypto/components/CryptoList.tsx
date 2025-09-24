// src/lib/crypto/components/CryptoList.tsx
"use client";
import React from "react";
import { CryptoRow } from "./CryptoRow";
import { Button, Loader } from "@mantine/core";
import { Virtuoso } from "react-virtuoso";
import type { CryptoItem } from "../types/api";

type Props = {
  coins: CryptoItem[];
  isLoading: boolean;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  loadMore: () => void;
};

export function CryptoList({ coins, isLoading, isFetchingNextPage, hasNextPage, loadMore }: Props) {
  if (isLoading) {
    return (
      <div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="shimmer h-20 rounded-md mb-3" />
        ))}
      </div>
    );
  }

  return (
    <div style={{ height: "80vh" }}>
      <Virtuoso
        data={coins}
        itemContent={(index, coin) => <CryptoRow key={coin.id} item={coin} />}
        endReached={() => {
          if (hasNextPage && !isFetchingNextPage) loadMore();
        }}
        components={{
          Footer: () => (
            <div className="py-4 text-center">
              {isFetchingNextPage ? (
                <Loader size="sm" />
              ) : hasNextPage ? (
                <Button onClick={loadMore}>Show more</Button>
              ) : (
                <div className="text-sm text-gray-500">No more items</div>
              )}
            </div>
          ),
        }}
      />
    </div>
  );
}
