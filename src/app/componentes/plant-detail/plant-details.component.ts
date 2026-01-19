import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PlantService } from '../../services/plant.service';
import { CartService } from '../../services/cart.service';
import { Plant } from '../../plant.model';

@Component({
    selector: 'app-plant-detail',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './plant-details.component.html',
    styleUrls: ['./plant-details.component.css']
})
export class PlantDetailComponent implements OnInit {
    route = inject(ActivatedRoute);
    plantService = inject(PlantService);
    cartService = inject(CartService);

    plant = signal<Plant | undefined>(undefined);

    ngOnInit() {
        const id = Number(this.route.snapshot.paramMap.get('id'));
        const foundPlant = this.plantService.getPlantById(id);
        this.plant.set(foundPlant);
    }

    addToCart() {
        const p = this.plant();
        if (p) {
            this.cartService.addToCart(p);
        }
    }
}
