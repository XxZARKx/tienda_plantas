import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlantService } from '../../services/plant.service';
import { PlantCardComponent } from '../plant-detail/plant-card.component';
import { Plant } from '../../plant.model';

@Component({
  selector: 'app-plant-list',
  standalone: true,
  imports: [CommonModule, PlantCardComponent],
  templateUrl: './plant-list.component.html',
  styleUrls: ['./plant-list.component.css']
})
export class PlantListComponent {
  plantService = inject(PlantService);
  
  selectedCategory = signal<string>('Todos');
  categories = ['Todos', 'Interior', 'Exterior', 'Suculenta', 'Con flor'];

  get filteredPlants(): Plant[] {
    return this.plantService.getPlantsByType(this.selectedCategory());
  }

  filter(category: string) {
    this.selectedCategory.set(category);
  }
}
