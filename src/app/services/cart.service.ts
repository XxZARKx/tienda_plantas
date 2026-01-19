import { Injectable, signal, computed } from '@angular/core';
import { Plant } from '../plant.model';

export interface CartItem {
    plant: Plant;
    quantity: number;
}

@Injectable({
    providedIn: 'root'
})
export class CartService {
    cartItems = signal<CartItem[]>([]);

    totalItems = computed(() => this.cartItems().reduce((acc, item) => acc + item.quantity, 0));
    totalPrice = computed(() => this.cartItems().reduce((acc, item) => acc + (item.plant.price * item.quantity), 0));

    addToCart(plant: Plant) {
        this.cartItems.update(items => {
            const existingItem = items.find(item => item.plant.id === plant.id);
            if (existingItem) {
                return items.map(item =>
                    item.plant.id === plant.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...items, { plant, quantity: 1 }];
        });
    }

    removeFromCart(plantId: number) {
        this.cartItems.update(items => items.filter(item => item.plant.id !== plantId));
    }

    updateQuantity(plantId: number, quantity: number) {
        if (quantity <= 0) {
            this.removeFromCart(plantId);
            return;
        }
        this.cartItems.update(items =>
            items.map(item => item.plant.id === plantId ? { ...item, quantity } : item)
        );
    }

    clearCart() {
        this.cartItems.set([]);
    }
}
