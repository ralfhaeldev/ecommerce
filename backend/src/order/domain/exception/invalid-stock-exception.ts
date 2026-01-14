export class InvalidStockException extends Error {
  constructor(message: string) {
    super(message);
  }
}
