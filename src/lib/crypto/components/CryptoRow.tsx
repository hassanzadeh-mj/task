"use client";

import React from "react";
import Image from "next/image";
import type { CryptoItem } from "../types/api";
import { Card, Group, Text, Badge } from "@mantine/core";

export function CryptoRow({ item }: { item: CryptoItem }) {
  return (
    <Card shadow="sm" radius="md" p="sm" className="mb-2">
      <Group justify="space-between" align="center">
        <Group>
          {item.logo ? <Image src={item.logo} alt={item.symbol} width={36} height={36} /> : null}
          <div>
            <Text fw={700}>{item.name} <span className="text-sm text-gray-500">({item.symbol})</span></Text>
            <Text size="xs" c="dimmed">Rank #{item.rank}</Text>
          </div>
        </Group>
        <div style={{ textAlign: "right" }}>
          <Text fw={700}>${Number(item.price).toLocaleString()}</Text>
          <Badge color={item.percentChange24h && item.percentChange24h >= 0 ? "green" : "red"}>
            {item.percentChange24h ? `${item.percentChange24h.toFixed(2)}%` : "-"}
          </Badge>
        </div>
      </Group>
    </Card>
  );
}
