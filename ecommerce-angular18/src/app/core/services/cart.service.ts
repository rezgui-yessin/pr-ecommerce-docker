import { Injectable, computed, signal } from '@angular/core';
import { CartItem, Product } from '../../shared/models';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly CART_KEY = 'ecommerce_cart';
  
  cartItems = signal<CartItem[]>(this.getCartFromStorage());

  cartCount = computed(() => this.cartItems().reduce((acc, item) => acc + item.quantity, 0));
  cartTotal = computed(() => this.cartItems().reduce((acc, item) => acc + (item.price * item.quantity), 0));

  constructor() { }

  addToCart(product: Product, quantity: number = 1) {
    const currentItems = this.cartItems();
    const existingItemIndex = currentItems.findIndex(item => item.productId === product.id);

    if (existingItemIndex > -1) {
      const updatedItems = [...currentItems];
      updatedItems[existingItemIndex].quantity += quantity;
      this.cartItems.set(updatedItems);
    } else {
      const newItem: CartItem = {
        productId: product.id,
        productName: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        quantity: quantity
      };
      this.cartItems.set([...currentItems, newItem]);
    }
    this.saveCartToStorage();
  }

  removeFromCart(productId: number) {
    this.cartItems.set(this.cartItems().filter(item => item.productId !== productId));
    this.saveCartToStorage();
  }

  updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    
    const currentItems = this.cartItems();
    const updatedItems = currentItems.map(item => {
      if (item.productId === productId) {
        return { ...item, quantity };
      }
      return item;
    });
    this.cartItems.set(updatedItems);
    this.saveCartToStorage();
  }

  clearCart() {
    this.cartItems.set([]);
    this.saveCartToStorage();
  }

  private saveCartToStorage() {
    localStorage.setItem(this.CART_KEY, JSON.stringify(this.cartItems()));
  }

  private getCartFromStorage(): CartItem[] {
    const cartStr = localStorage.getItem(this.CART_KEY);
    return cartStr ? JSON.parse(cartStr) : [];
  }
}
