export interface UpdateAuthUsecaseDto {
  email?: string;
  password?: string;
  fullName?: string;
  isActive?: boolean;
  actualPassword: string;
}
