export interface IAuth {
  id: string;
  email: string;
  fullName: string;
  password?: string;
  isActive: boolean;
}
