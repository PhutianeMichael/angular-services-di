import { Routes } from '@angular/router';
import { CatalogComponent } from '@catalog/catalog.component';
import { SearchComponent } from '@catalog/search/search.component';
import { CartComponent } from '@shared/cart/cart.component';
import { SquadCatalogComponent } from './squad/squad-catalog/squad-catalog.component';
import { PRODUCTS_ROUTES_TOKENS } from './products.constants';
import { CART_OPTIONS_TOKEN, CartService, CartyOptions } from './cart.service';

export const routes: Routes = [
  { path: PRODUCTS_ROUTES_TOKENS.CATALOG, component: CatalogComponent, title: "Catalog - Joe's Robot Shop" },
  { path: PRODUCTS_ROUTES_TOKENS.SEARCH, component: SearchComponent, title: "Search - Joe's Robot Shop" },
  { path: PRODUCTS_ROUTES_TOKENS.CART, component: CartComponent, title: "Cart - Joe's Robot Shop" },
  {
    path: PRODUCTS_ROUTES_TOKENS.SQUAD,
    providers: [
      {
        provide: CART_OPTIONS_TOKEN,
        useValue:  {persistenceType: 'local', persistenceKey: 'squad-cart'},
        multi: false
      },
      {
        provide: CartService,
        useFactory: (cartOptions: CartyOptions) => { return  new CartService(cartOptions)},
        deps: [CART_OPTIONS_TOKEN],
        multi: false
      }
    ],
    children: [
      {
        path: PRODUCTS_ROUTES_TOKENS.BOT_SQUAD,
        component: SquadCatalogComponent,
        title: "Bot Squad - Joe's Robot Shop",
      },
      {
        path: PRODUCTS_ROUTES_TOKENS.CART_SQUAD,
        component: CartComponent,
        title: "Squad Cart - Joe's Robot Shop",
      }
    ]
  },
  { path: '', redirectTo: PRODUCTS_ROUTES_TOKENS.CATALOG, pathMatch: 'full' },
];

