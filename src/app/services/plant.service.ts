import { Injectable } from '@angular/core';
import { Plant } from '../plant.model';

@Injectable({
  providedIn: 'root'
})
export class PlantService {
  private plants: Plant[] = [
    {
      id: 1,
      name: 'Monstera Deliciosa',
      description: 'Hojas divididas icónicas, perfectas para lugares interiores luminosos.',
      price: 29.99,
      imageUrl: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800',
      tipo: 'Interior'
    },
    {
      id: 2,
      name: 'Higuera de hoja de violín',
      description: 'Hojas altas y dramáticas. Una pieza decorativa impresionante.',
      price: 45.50,
      imageUrl: 'https://media.adeo.com/mkp/b39eba528869f46a03ca10ac62dc6374/media.png?width=3000&height=3000&format=jpg&quality=80&fit=bounds',
      tipo: 'Interior'
    },
    {
      id: 3,
      name: 'Lengua de suegra',
      description: 'Indestructible y purificadora de aire.',
      price: 15.00,
      imageUrl: 'https://images.squarespace-cdn.com/content/v1/54fbb611e4b0d7c1e151d22a/1610074066643-OP8HDJUWUH8T5MHN879K/Snake+Plant.jpg?format=1000w',
      tipo: 'Interior'
    },
    {
      id: 4,
      name: 'Lavanda',
      description: 'Fragante y hermosa para lugares soleados.',
      price: 12.00,
      imageUrl: 'https://images.unsplash.com/photo-1565011523534-747a8601f10a?auto=format&fit=crop&q=80&w=800',
      tipo: 'Exterior'
    },
    {
      id: 5,
      name: 'Lirio de la paz',
      description: 'Elegantes flores blancas y hojas verdes frondosas.',
      price: 22.99,
      imageUrl: 'https://www.mydomaine.com/thmb/N3StDx3PyGbF0Pwafv-P9-qiNZU=/900x0/filters:no_upscale():strip_icc()/1566417254329_20190821-1566417255317-b9314f1d9f7a4668a466c5ffb1913a8f.jpg',
      tipo: 'Con flor'
    },
    {
      id: 6,
      name: 'Aloe Vera',
      description: 'Medicinal and decorative succulent.',
      price: 10.99,
      imageUrl: 'https://www.plantstore.ie/cdn/shop/products/aloe.png?v=1641577755&width=1500',
      tipo: 'Suculenta'
    },
    {
      id: 7,
      name: 'Planta de Caucho',
      description: 'Hojas brillantes de color borgoña. Añade un toque moderno.',
      price: 32.50,
      imageUrl: 'https://media.houseandgarden.co.uk/photos/65d3485b89ca6919d3886be4/1:1/w_1080,h_1080,c_limit/Untitled%20design%20-%202024-02-19T122333.841.png',
      tipo: 'Interior'
    },
    {
      id: 8,
      name: 'Cinta',
      description: 'Clásica planta colgante con hojas arqueadas.',
      price: 14.99,
      imageUrl: 'https://www.bhg.com/thmb/oDnjlrHprd67aYvinrMfQgVUPtQ=/5332x0/filters:no_upscale():strip_icc()/BHG-spider-plant-c0e0fdd5ec6e4c1588998ce3167f6579.jpg',
      tipo: 'Interior'
    },
    {
      id: 9,
      name: 'Bambú de la Suerte',
      description: 'Trae buenas vibras y es muy fácil de cuidar en agua.',
      price: 18.50,
      imageUrl: 'https://promart.vteximg.com.br/arquivos/ids/8383187-380-380/160812.jpg?v=638666204579200000',
      tipo: 'Interior'
    },
    {
      id: 10,
      name: 'Potos (Epipremnum)',
      description: 'Enredadera resistente que crece rápidamente con poca luz.',
      price: 12.00,
      imageUrl: 'https://fundacion-antama.org/wp-content/uploads/2022/11/202211-Poto.jpeg',
      tipo: 'Interior'
    },
    {
      id: 11,
      name: 'Cactus Cebra',
      description: 'Pequeña suculenta con rayas blancas distintivas.',
      price: 9.50,
      imageUrl: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&q=80&w=800',
      tipo: 'Suculenta'
    },
    {
      id: 12,
      name: 'Orquídea Phalaenopsis',
      description: 'Elegante y sofisticada, floración duradera.',
      price: 35.00,
      imageUrl: 'https://bunny-wp-pullzone-fpu8ttwn8c.b-cdn.net/wp-content/uploads/2024/11/Orquidea-4.png',
      tipo: 'Con flor'
    },
    {
      id: 13,
      name: 'Helecho Boston',
      description: 'Follaje frondoso que purifica el aire y ama la humedad.',
      price: 19.99,
      imageUrl: 'https://bolaverdeperu.com/wp-content/uploads/2019/01/2.jpg',
      tipo: 'Interior'
    },
    {
      id: 14,
      name: 'Árbol de Jade',
      description: 'Suculenta con hojas carnosas, símbolo de prosperidad.',
      price: 15.50,
      imageUrl: 'https://media.glamour.mx/photos/64f603f63936906bef94b2a0/4:3/w_2664,h_1998,c_limit/d%C3%B3nde-poner-el-%C3%A1rbol-de-jade.png',
      tipo: 'Suculenta'
    },
    {
      id: 15,
      name: 'Planta ZZ',
      description: 'Casi indestructible, perfecta para oficinas o rincones oscuros.',
      price: 28.00,
      imageUrl: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&q=80&w=800',
      tipo: 'Interior'
    },
    {
      id: 16,
      name: 'Anturio Rojo',
      description: 'Hojas brillantes y flores rojas en forma de corazón.',
      price: 30.00,
      imageUrl: 'https://bolaverdeperu.com/wp-content/uploads/2025/05/rojo.png',
      tipo: 'Con flor'
    },
    {
      id: 17,
      name: 'Begonia Maculata',
      description: 'Hojas con lunares únicos y reverso rojizo.',
      price: 25.00,
      imageUrl: 'https://bolaverdeperu.com/wp-content/uploads/2025/05/rojo.png', /* Using Monstera placeholder as artistic fallback or specific begonia URL if confident */
      tipo: 'Con flor'
    },
    {
      id: 18,
      name: 'Filodendro Brasil',
      description: 'Hojas en forma de corazón con variegación lima y verde.',
      price: 22.00,
      imageUrl: 'https://advich-wordpress-static-resources.s3.us-west-2.amazonaws.com/test/2022/07/28160403/photo-1600411833196-7c1f6b1a8b90-1.jpg',
      tipo: 'Interior'
    },
    {
      id: 19,
      name: 'Romero Aromático',
      description: 'Hierba culinaria perfecta para jardines soleados.',
      price: 11.50,
      imageUrl: 'https://jardineros.com.co/wp-content/uploads/2022/04/Romero-aroma%CC%81tica1.jpg',
      tipo: 'Exterior'
    },
    {
      id: 20,
      name: 'Jazmín Trepador',
      description: 'Flores blancas con un aroma dulce y embriagador.',
      price: 16.00,
      imageUrl: 'https://bolaverdeperu.com/wp-content/uploads/2022/02/WhatsApp-Image-2023-02-10-at-12.58.36-PM.jpeg',
      tipo: 'Exterior'
    },
    {
      id: 21,
      name: 'Albahaca Genovesa',
      description: 'Indispensable en la cocina, ama el sol directo.',
      price: 8.50,
      imageUrl: 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&q=80&w=800',
      tipo: 'Exterior'
    },
    {
      id: 22,
      name: 'Hortensia Azul',
      description: 'Grandes pompones de flores que cambian de color.',
      price: 24.00,
      imageUrl: 'https://images.unsplash.com/photo-1502977249166-824b3a8a4d6d?auto=format&fit=crop&q=80&w=800',
      tipo: 'Exterior'
    },
    {
      id: 23,
      name: 'Violeta Africana',
      description: 'Pequeña, peluda y con flores violetas constantes.',
      price: 13.00,
      imageUrl: 'https://bolaverdeperu.com/wp-content/uploads/2022/02/Diseno-sin-titulo-17.png',
      tipo: 'Con flor'
    }
  ];

  getPlants(): Plant[] {
    return this.plants;
  }

  getPlantsByType(tipo: string): Plant[] {
    if (tipo === 'Todos') return this.plants;
    // We treat 'tipo' as explicit Plant['tipo'] or generic string for 'Todos' check
    return this.plants.filter(p => p.tipo === tipo);
  }

  getPlantById(id: number): Plant | undefined {
    return this.plants.find(p => p.id === id);
  }
}
