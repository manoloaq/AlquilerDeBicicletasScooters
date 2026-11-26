export interface iPrestamo {
  get codigo(): string;
  get minutos(): number;
  get tipo(): string;
  get bateriaRestante(): number;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}