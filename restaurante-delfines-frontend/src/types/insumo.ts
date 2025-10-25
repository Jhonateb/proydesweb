export interface Insumo {
  id: string;
  nombre: string;
  descripcion?: string;
  cantidadEnStock: number;
  unidadDeMedida: string;
  stockMinimo: number;
  costoUnitario?: number;
  fechaVencimiento?: string;
  lote?: string;
  createdAt?: string;
  updatedAt?: string;
  categoria?: string;
}
