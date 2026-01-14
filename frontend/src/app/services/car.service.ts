import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Icar } from '../core/model/item-car.interface';
import { IProduct } from '../core/model/product.interface';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cart: Icar[] = [];

  private cartSubject = new BehaviorSubject<Icar[]>([]);
  cart$ = this.cartSubject.asObservable();

  constructor() {
    const stored = localStorage.getItem('cart');
    if (stored) {
      this.cart = JSON.parse(stored);
      this.cartSubject.next(this.cart);
    }
  }

  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.cartSubject.next(this.cart);
  }

  addToCart(product: IProduct, quantity: number = 1) {
    const existingItem = this.cart.find((item) => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push({ product, quantity });
    }

    this.saveCart();
  }

  updateQuantity(productId: string, quantity: number) {
    const item = this.cart.find((i) => i.product.id === productId);
    if (item) {
      item.quantity = quantity > 0 ? quantity : 1;
      localStorage.setItem('cart', JSON.stringify(this.cart));
      this.cartSubject.next([...this.cart]);
    }
  }

  validateExisting(id: string) {
    const existing = this.cart.find((item) => item.product.id === id);
    return existing ? true : false;
  }

  removeFromCart(productId: string) {
    this.cart = this.cart.filter((item) => item.product.id !== productId);
    this.saveCart();
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
  }

  getTotal(): number {
    return this.cart.reduce((sum, item) => sum + item.product.salePrice * item.quantity, 0);
  }
}
