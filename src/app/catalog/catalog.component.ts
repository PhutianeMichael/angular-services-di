import { Component, inject } from '@angular/core';
import { Product } from './product.model';
import { ProductDetailsComponent } from '@shared/product-details/product-details.component';
import { CommonModule } from '@angular/common';
import { ProductsService } from '@catalog/products.service';
import { CartService } from '../cart.service';

@Component({
  standalone: true,
  selector: 'bot-catalog',
  imports: [CommonModule, ProductDetailsComponent],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css'],
})
export class CatalogComponent {

  productsService = inject(ProductsService);
  cartService = inject(CartService);
  products$ = this.productsService.getProducts();

  addToCart(product: Product) {
    this.cartService.add(product);
  }

}
