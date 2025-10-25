export interface MenuItem {
  id: string;
  nombre: string;
  descripcion?: string;
  precio: number;
  tipo: 'Comida' | 'Bebida';
  categoria: string;
}