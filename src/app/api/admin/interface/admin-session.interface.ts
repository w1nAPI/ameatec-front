export interface AdminSession {
  tokenId: string;
  createdAt: Date;
  expiresAt: Date;
  remainingMs: number;
}
