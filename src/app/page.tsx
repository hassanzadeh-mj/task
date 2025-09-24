import CryptoList from '@/components/crypto-list';
import { Container } from '@mantine/core';

export default function Home() {
  return (
    <Container size="xl" py="md">
      <CryptoList />
    </Container>
  );
}
