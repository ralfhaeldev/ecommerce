import { Auth } from './auth';

export interface LoginResponse {
  user: Auth;
  token: string;
}
