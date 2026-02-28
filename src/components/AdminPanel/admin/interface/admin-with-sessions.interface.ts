export interface AdminSessionWithRemainingMs {
  tokenId: string;
  createdAt: Date;
  expiresAt: Date;
  remainingMs: number;
}

export interface AdminWithSessions {
  id: string;
  name: string;
  email: string;
  sessions: AdminSessionWithRemainingMs[];
}
