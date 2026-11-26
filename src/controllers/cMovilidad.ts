import mMovilidad from "../models/mMovilidad.js";
import { iMovilidad } from "../interfaces/iMovilidad.js";
import cPrestamo from "./cPrestamo.js";

export default class cMovilidad {
  private mMovilidad: mMovilidad = new mMovilidad();
  private vMovilidad: iMovilidad;
  private cPrestamo: cPrestamo;

  constructor(vistaMovilidad: iMovilidad, controladorPrestamo: cPrestamo) {
    this.vMovilidad = vistaMovilidad;
    this.cPrestamo = controladorPrestamo;

    this.vMovilidad.onNuevoPrestamo(() => this.procesar1Prestamo());
  }

  private procesar1Prestamo(): void {
    this.cPrestamo.solicitarPrestamo((prestamo) => {
      if (prestamo !== null) {
        this.mMovilidad.procesarPrestamo(prestamo);
        this.vMovilidad.reportar({
          codigo: prestamo.codigo,
          costo: prestamo.costo(),
          montoTotal: this.mMovilidad.montoTotalCobrado(),
          promedioMinutos: this.mMovilidad.promedioMinutos(),
          menorBateria: this.mMovilidad.menorBateriaScooter(prestamo),
          caloriasQuemadas: prestamo.caloriasQuemadas(),
          acumCaloriasQuemadas: this.mMovilidad.totalCaloriasQuemadas(),
          
        });
      }
    });
  }
}