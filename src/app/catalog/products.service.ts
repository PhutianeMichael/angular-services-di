import { inject, Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Product } from '@shared/product.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>('api/products');
  }
}
