export interface ResponseData<T> {
  total: number;
  data: T[];
  pages?: number;
}
