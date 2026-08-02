export interface AccessToken {
  access_token: string;
  token_type: "Bearer";
  scope: string;
  expires_in: number;
  refresh_token: string;
}

export interface StoredToken extends AccessToken {
  expires_at: number;
}
