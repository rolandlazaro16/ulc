export type Role = "ADMIN" | "MEMBER";

export interface User {
  id: number;
  fullName: string;
  username: string;
  email: string;
  role: Role;
  profilePictureUrl?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  username: string;
  email: string;
  password: string;
  phoneNumber?: string;
  country?: string;
  gender?: string;
}
