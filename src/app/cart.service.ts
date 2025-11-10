import { computed, Inject, Injectable, InjectionToken, signal } from '@angular/core';
import { Product } from '@shared/product.model';

export type CartyOptions = {
  persistenceType: string,
  persistenceKey: string,
}

export const CART_OPTIONS_TOKEN = new InjectionToken<CartyOptions>('CART_OPTIONS');

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems= signal<Product[]>([]);

  constructor( @Inject(CART_OPTIONS_TOKEN) private cartOptions: CartyOptions) {
    if (this.cartOptions && this.cartOptions.persistenceType === 'local') {
      const cartString = localStorage.getItem(this.cartOptions.persistenceKey);
      const cart = cartString ? JSON.parse(cartString) : [];
      this.cartItems.set(cart);
    }
  }

  get cart() {
    return this.cartItems.asReadonly();
  }

  add(product: Product) {
    this.cartItems.update((oldCart) => [...oldCart, product]);
    this.storeCart();
  }

  remove(product: Product) {
    this.cartItems.update((oldCart) => oldCart.filter(p => p.id !== product.id));
    this.storeCart();
  }

  get cartTotal() {
    return computed(() =>  this.cartItems().reduce((prev, next) => {
      let discount = next.discount && next.discount > 0 ? 1 - next.discount : 1;
      return prev + next.price * discount;
    }, 0));
  }

  private storeCart() {
    if ( this.cartOptions && this.cartOptions.persistenceType === 'local' ) {
      localStorage.setItem(this.cartOptions.persistenceKey, JSON.stringify(this.cart()));
    }
  }
}
