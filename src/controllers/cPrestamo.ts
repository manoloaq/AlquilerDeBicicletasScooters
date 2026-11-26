import { iPrestamo } from "../interfaces/iPrestamo.js";
import mPrestamo from "../models/mPrestamo.js";
import mBicicleta from "../models/mBicicleta.js";
import mScooter from "../models/mScooter.js";

export default class cPrestamo {
  private vista: iPrestamo;
  private callback!: (prestamo: mPrestamo | null) => void;

  constructor(vista: iPrestamo) {
    this.vista = vista;
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }

  solicitarPrestamo(callback: (prestamo: mPrestamo | null) => void): void {
    this.callback = callback;
    this.vista.mostrar();
  }

  private btCancelarOnClick(): void {
    this.callback(null);
    this.vista.ocultar();
  }

  private btAceptarOnClick(): void {
    let prestamo: mPrestamo;

    if (this.vista.tipo === "Bicicleta") {
      prestamo = new mBicicleta({
        codigo: this.vista.codigo,
        minutos: this.vista.minutos,
        bateriaRestante: this.vista.bateriaRestante,
        
      });
    } else {
      prestamo = new mScooter({
        codigo: this.vista.codigo,
        minutos: this.vista.minutos,
        bateriaRestante: this.vista.bateriaRestante,
      });
    }

    this.callback(prestamo);
    this.vista.ocultar();
  }
}