import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { PaymentResult } from '../core/model/payment-response.interface';

@Injectable({
  providedIn: 'root',
})
export class PaymentService {
  constructor() {}

  pay(amount: number, cardNumber?: string): Observable<PaymentResult> {
    const simulatedDelay = 1000 + Math.random() * 1000;

    return of(null).pipe(
      delay(simulatedDelay),
      map(() => {
        const isSuccess = Math.random() > 0.1;
        return {
          transactionId: this.generateTransactionId(),
          status: isSuccess ? 'success' : 'failed',
        };
      })
    );
  }

  private generateTransactionId(): string {
    return 'TX-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  }
}
