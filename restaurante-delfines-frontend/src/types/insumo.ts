export interface Insumo {
  id: string;
  nombre: string;
  descripcion?: string; // El '?' indica que es opcional
  cantidadEnStock: number;
  unidadDeMedida: string;
  stockMinimo: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}