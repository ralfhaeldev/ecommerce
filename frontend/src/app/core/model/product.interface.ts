export interface IProduct {
  id: string;
  title: string;
  description: string;
  purchasePrice: number;
  salePrice: number;
  amount: number;
  stock: number;
  active?: boolean;
}
