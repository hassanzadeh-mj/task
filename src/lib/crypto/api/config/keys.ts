export const TQ_GET_CRYPTO_LIST = (req?: { start?: number; limit?: number }) => ["crypto-list", req?.start ?? 1, req?.limit ?? 50];
