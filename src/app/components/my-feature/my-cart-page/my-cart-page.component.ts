import { Component } from '@angular/core';
import { MyCartService } from '../../../services/my-cart.service';
import { Track } from '../../../models/track.model';

@Component({
  selector: 'app-my-cart-page',
  templateUrl: './my-cart-page.component.html',
  styleUrls: ['./my-cart-page.component.css']
})
export class MyCartPageComponent {
  cart: Track[] = [];

  constructor(private cartService: MyCartService) {
    this.refresh();
  }

  refresh(): void {
    this.cart = this.cartService.getCart();
  }

  remove(id?: string): void {
    if (!id) return;
    this.cartService.remove(id);
    this.refresh();
  }

  clear(): void {
    this.cartService.clear();
    this.refresh();
  }

  count(): number {
    return this.cartService.count();
  }
}
