import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class OrderServices {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  create(createOrderDto: CreateOrderDto) {
    return this.http.post(this.apiUrl + '/orders', createOrderDto, {
      withCredentials: true,
    });
  }
}
