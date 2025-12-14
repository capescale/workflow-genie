export interface ClientInfo {
    clientId: string;
    clientName: string;
    clientTier: 'TIER_1' | 'TIER_2' | 'TIER_3'; // Affects priority calculation
    accountManager?: string;
    region?: string;
  }
  