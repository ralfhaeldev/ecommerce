interface CreateOrderDto {
  items: { productId: string; quantity: number }[];
  paymentMethod: 'CREDIT_CARD' | 'DEBIT_CARD';
  transactionId: string;
  userId: string;
}
