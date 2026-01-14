export interface UpdateAuthDto {
  email?: string;
  password?: string;
  fullName?: string;
  isActive?: boolean;
  actualPassword: string;
}
