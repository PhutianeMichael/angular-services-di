import { Component, inject } from '@angular/core';
import { Product } from '@shared/product.model';
import { CommonModule } from '@angular/common';
import { ProductDetailsComponent } from '@shared/product-details/product-details.component';
import { engineers } from './engineers'
import { CartService } from '../../cart.service';

@Component({
  standalone: true,
  selector: 'bot-catalog',
  imports: [CommonModule, ProductDetailsComponent],
  templateUrl: './squad-catalog.component.html',
  styleUrls: ['./squad-catalog.component.css']
})
export class SquadCatalogComponent {
  cartService = inject(CartService)
  squad: Product[] = engineers;

  addToCart(engineer: Product) {
    this.cartService.add(engineer);
  }
}
