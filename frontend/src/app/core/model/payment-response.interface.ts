export interface PaymentResult {
  transactionId: string;
  status: 'success' | 'failed';
}
