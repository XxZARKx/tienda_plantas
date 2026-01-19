export interface Plant {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  tipo: 'Interior' | 'Exterior' | 'Suculenta' | 'Con flor';
}
