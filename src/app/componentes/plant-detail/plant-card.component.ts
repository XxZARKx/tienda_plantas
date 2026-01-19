import { Component, Input, inject } from '@angular/core';
import { Plant } from '../../plant.model';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-plant-card',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './plant-card.component.html',
    styleUrls: ['./plant-card.component.css']
})
export class PlantCardComponent {
    @Input() plant!: Plant;
    cartService = inject(CartService);

    addToCart() {
        this.cartService.addToCart(this.plant);
    }
}
