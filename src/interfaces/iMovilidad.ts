export interface iMovilidad {
  onNuevoPrestamo(callback: () => void): void;
  reportar(datos: {
    codigo: string;
    costo: number;
    montoTotal: number;
    promedioMinutos: number;
    menorBateria: number;
    caloriasQuemadas: number;
    acumCaloriasQuemadas: number;
  }): void;
}