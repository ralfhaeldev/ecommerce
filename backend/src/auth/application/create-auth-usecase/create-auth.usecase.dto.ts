export interface CreateAuthUsecaseDto {
  email: string;
  password: string;
  fullName: string;
  isActive?: boolean;
}
