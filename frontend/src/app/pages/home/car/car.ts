import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CartService } from '../../../services/car.service';
import { Icar } from '../../../core/model/item-car.interface';
import { FormsModule } from '@angular/forms';
import { OrderServices } from '../../../services/order-service';
import { PaymentService } from '../../../services/pay.service';
import { MappedItem } from '../../../core/model/mappedItem.interface';
import { PaymentResult } from '../../../core/model/payment-response.interface';
import { firstValueFrom } from 'rxjs';
import { AlertService } from '../../../services/alert.service';
import { UsuarioService } from '../../../services/user.service';
import { IAuth } from '../../../core/model/auth.interface';

@Component({
  selector: 'app-car',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './car.html',
  styleUrl: './car.css',
})
export class Car implements OnInit {
  cart: Icar[] = [];
  payTotal: number = 0;
  selectedCard!: 'DEBIT_CARD' | 'CREDIT_CARD';
  usuario: IAuth | null = null;
  listCard: ('DEBIT_CARD' | 'CREDIT_CARD')[] = ['DEBIT_CARD', 'CREDIT_CARD'];

  constructor(
    private readonly cartService: CartService,
    private readonly orderServices: OrderServices,
    private readonly paymentService: PaymentService,
    private readonly alertService: AlertService,
    private readonly usuarioService: UsuarioService
  ) {
    this.usuarioService.usuario$.subscribe((u) => {
      if (u) {
        this.usuario = u;
      }
    });
  }

  ngOnInit(): void {
    this.cartService.cart$.subscribe((res: Icar[]) => {
      this.cart = res;
      this.payTotal = this.cartService.getTotal();
    });
  }

  onQuantityChange(id: string, $event: any) {
    if ($event) this.cartService.updateQuantity(id, $event);
    else this.cartService.removeFromCart(id);
  }

  async generatePay() {
    if (this.cart.length && this.selectedCard) {
      this.alertService.loading();
      const transaction: PaymentResult = await firstValueFrom(
        this.paymentService.pay(this.payTotal, '')
      );

      const mappItem: MappedItem[] = this.cart.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      }));

      const createOrderDto: CreateOrderDto = {
        items: mappItem,
        paymentMethod: this.selectedCard,
        transactionId: transaction?.transactionId,
        userId: this.usuario?.id!,
      };
      this.orderServices.create(createOrderDto).subscribe((res) => {
        this.alertService.close();
        this.cartService.clearCart();
        this.alertService.success('Compra realizada con exito');
      });
    }
  }

  selectCard(cardType: 'DEBIT_CARD' | 'CREDIT_CARD') {
    this.selectedCard = cardType;
  }
}
