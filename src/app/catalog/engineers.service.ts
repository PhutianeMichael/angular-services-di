import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '@shared/product.model';
import { engineers } from '../squad/squad-catalog/engineers';

@Injectable({
  providedIn: 'root',
})
export class EngineersService {

  getProducts(): Observable<Product[]> {
    return of(engineers)
  }
}
