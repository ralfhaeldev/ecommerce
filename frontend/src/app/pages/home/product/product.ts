import { Component, OnInit } from '@angular/core';
import { PaginationDto } from '../../../core/model/pagitation.interface';
import { ProductServices } from '../../../services/product.service';
import { ResponseData } from '../../../core/model/responseData.interface';
import { CommonModule } from '@angular/common';
import { IProduct } from '../../../core/model/product.interface';
import { CartService } from '../../../services/car.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, switchMap } from 'rxjs';
import { AlertService } from '../../../services/alert.service';
@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  resourceData: ResponseData<IProduct> = {
    data: [],
    total: 0,
    pages: 0,
  };
  paginationSelected = 1;
  searchControl = new FormControl<string>('', { nonNullable: true });
  constructor(
    private readonly productService: ProductServices,
    private readonly cartService: CartService,
    private readonly alertService: AlertService
  ) {}

  ngOnInit(): void {
    this.getProducts();
    this.searchFIlter();
  }

  GetProdudtsFilterPromise(term?: string, offset = 0) {
    this.alertService.loading();
    if (this.resourceData) {
      this.resourceData = {
        data: [],
        total: 0,
        pages: 1,
      };
    }

    const params: PaginationDto = {
      limit: 10,
      offset: offset,
    };

    if (term && term.trim().length > 0) params.term = term;

    return this.productService.filters(params);
  }

  getProducts(term = '', offset = 0) {
    this.GetProdudtsFilterPromise(term, offset).subscribe((resources: ResponseData<IProduct>) => {
      this.setData(resources);
    });
  }

  setData(resources: ResponseData<IProduct>) {
    this.alertService.close();
    this.resourceData = {
      data: resources.data,
      total: resources.total,
      pages: Math.ceil(resources.total / 10),
    };
  }
  getFilterPagination(pag: number) {
    if (pag == this.paginationSelected) return;

    const offset = (pag - 1) * 10;
    this.getProducts(this.searchControl.value, offset);
    this.paginationSelected = pag;
  }

  searchFIlter() {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        switchMap((term: string) => {
          return this.GetProdudtsFilterPromise(term, 0);
        })
      )
      .subscribe((resources: ResponseData<IProduct>) => {
        this.setData(resources);
      });
  }

  validateCar(id: string): boolean {
    return this.cartService.validateExisting(id);
  }

  addCar(product: IProduct) {
    this.cartService.addToCart(product, 1);
  }

  removeProduct(id: string) {
    this.cartService.removeFromCart(id);
  }

  setArrayPagination(): number[] {
    if (!this.resourceData.pages) return [1];
    return Array.from({ length: this.resourceData.pages }, (_, i) => i + 1);
  }

  pageNextBack(type: string) {
    if (type == 'next' && this.setArrayPagination().length > this.paginationSelected) {
      this.getFilterPagination(this.paginationSelected + 1);
    }
    if (type == 'back' && this.paginationSelected - 1 >= 1) {
      this.getFilterPagination(this.paginationSelected - 1);
    }
  }
}
