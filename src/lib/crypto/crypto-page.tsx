"use client";
import React from "react";
import { useCryptoLogic } from "./hooks";
import { CryptoList } from "./components/CryptoList";

export function CryptoPage() {
  const { coins, isLoading, isFetchingNextPage, hasNextPage, loadMore } = useCryptoLogic();

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Crypto list</h1>
      <CryptoList
        coins={coins}
        isLoading={isLoading}
        isFetchingNextPage={isFetchingNextPage}
        hasNextPage={hasNextPage}
        loadMore={loadMore}
      />
    </div>
  );
}