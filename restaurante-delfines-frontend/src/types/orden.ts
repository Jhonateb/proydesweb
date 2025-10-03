import type { MenuItem } from './menuItem';

// Este representa un item dentro del "carrito de compras"
export interface DetalleOrdenParaCrear {
  menuItemId: string;
  cantidad: number;
  nombre: string; // Añadimos nombre y precio para mostrarlo fácilmente en el UI
  precio: number;
}

// Este es el objeto completo que se enviará al backend
export interface OrdenParaCrear {
  mesaId: string;
  empleadoId: string;
  detalles: {
    menuItemId: string;
    cantidad: number;
  }[];
}