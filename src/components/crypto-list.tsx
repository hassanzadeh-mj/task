'use client';

import { useGetCryptoList } from '@/lib/crypto/api/crypto';
import { useState } from 'react';
import Image from 'next/image';
import { Card, Text, Group, Badge, Button, Loader, Alert, Grid, Container, Center, Stack } from '@mantine/core';

export default function CryptoList() {
  const [limit] = useState(50);
  const { data, isLoading, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetCryptoList(limit);

  if (isLoading) {
    return (
      <Center h={200}>
        <Loader size="lg" />
      </Center>
    );
  }

  if (error) {
    return (
      <Alert color="red" title="خطا">
        خطا در بارگذاری داده‌ها
      </Alert>
    );
  }

  const allCoins = data?.pages.flatMap(page => page.coins) ?? [];

  return (
    <Stack gap="md">
      <Text size="xl" fw={700}>لیست ارزهای دیجیتال</Text>
      <Grid>
        {allCoins.map((coin) => (
          <Grid.Col key={coin.id} span={{ base: 12, sm: 6, md: 4, lg: 3 }}>
            <Card shadow="sm" padding="md" radius="md" withBorder h="100%">
              <Stack gap="sm" h="100%" justify="space-between">
                <Group>
                  {coin.logo && (
                    <Image
                      src={coin.logo}
                      alt={coin.name}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  )}
                  <div className="flex-1">
                    <Text fw={500}>{coin.name}</Text>
                    <Text size="sm" c="dimmed">{coin.symbol}</Text>
                  </div>
                </Group>
                <Group justify="space-between">
                  <Badge size="sm" variant="light">رتبه: {coin.rank}</Badge>
                  <Text fw={500}>${coin.price?.toFixed(2) ?? 'N/A'}</Text>
                </Group>
                {coin.percentChange24h && (
                  <Group justify="flex-end">
                    <Badge 
                      color={coin.percentChange24h >= 0 ? 'green' : 'red'}
                      variant="light"
                      size="sm"
                    >
                      {coin.percentChange24h >= 0 ? '+' : ''}{coin.percentChange24h.toFixed(2)}%
                    </Badge>
                  </Group>
                )}
              </Stack>
            </Card>
          </Grid.Col>
        ))}
      </Grid>
      
      {hasNextPage && (
        <Center>
          <Button
            onClick={() => fetchNextPage()}
            loading={isFetchingNextPage}
            variant="filled"
          >
            {isFetchingNextPage ? 'در حال بارگذاری...' : 'بارگذاری بیشتر'}
          </Button>
        </Center>
      )}
    </Stack>
  );
}
