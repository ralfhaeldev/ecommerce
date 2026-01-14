import { HttpClient, HttpParams } from '@angular/common/http';
import { PaginationDto } from '../core/model/pagitation.interface';
import { Injectable } from '@angular/core';
import { ResponseData } from '../core/model/responseData.interface';
import { Observable } from 'rxjs';
import { IProduct } from '../core/model/product.interface';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductServices {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}

  filters(paginationDto: PaginationDto): Observable<ResponseData<IProduct>> {
    let params = new HttpParams();

    Object.entries(paginationDto).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        params = params.set(key, value.toString());
      }
    });

    return this.http.get<ResponseData<IProduct>>(this.apiUrl + '/products/filters', {
      withCredentials: true,
      params,
    });
  }
}
