export interface Product {
  id?: string;
  title: string;
  description: string;
  purchasePrice: number;
  salePrice: number;
  amount: number;
  stock: number;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
