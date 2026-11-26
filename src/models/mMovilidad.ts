import mPrestamo from "./mPrestamo.js";
import mScooter from "./mScooter.js";

export default class mMovilidad {
  private acumMontoTotal: number = 0;
  private acumMinutos: number = 0;
  private contPrestamos: number = 0;
  private menorBateria: number = 0;
  private acumTotalCalorias: number = 0;

  constructor() {
    this.acumMontoTotal = 0;
    this.acumMinutos = 0;
    this.contPrestamos = 0;
    this.menorBateria = 100;
  }

  procesarPrestamo(p: mPrestamo): void {
    this.acumMontoTotal += p.costo();
    this.acumMinutos += p.minutos;
    this.contPrestamos++;
    this.acumTotalCalorias += p.caloriasQuemadas();
  }

  montoTotalCobrado(): number {
    return +this.acumMontoTotal.toFixed(2);
  }

  menorBateriaScooter(sc: mScooter): number{
    if (sc.bateriaRestante < this.menorBateria ){
      this.menorBateria = sc.bateriaRestante;
    }
    return this.menorBateria;
  }

  promedioMinutos(): number {
    if (this.contPrestamos > 0) {
      return +(this.acumMinutos / this.contPrestamos).toFixed(2);
    }
    return 0;
  }

  totalCaloriasQuemadas(): number{
    return this.acumTotalCalorias;
  }


}