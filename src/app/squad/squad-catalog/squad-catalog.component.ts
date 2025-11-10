import { Component, Inject, inject } from '@angular/core';
import { Product } from '@shared/product.model';
import { CommonModule } from '@angular/common';
import { ProductDetailsComponent } from '@shared/product-details/product-details.component';
import { CartService } from '../../cart.service';
import { EngineersService } from '@catalog/engineers.service';
import { Observable } from 'rxjs';

@Component({
  standalone: true,
  selector: 'bot-catalog',
  imports: [CommonModule, ProductDetailsComponent],
  templateUrl: './squad-catalog.component.html',
  styleUrls: ['./squad-catalog.component.css'],
  providers: [
    EngineersService,
  ]
})
export class SquadCatalogComponent {
  cartService = inject(CartService)
  engineersService = inject(EngineersService)
  squad: Observable<Product[]> = this.engineersService.getProducts()
  addToCart(engineer: Product) {
    this.cartService.add(engineer);
  }
}
