import mPrestamo from "./mPrestamo.js";

export default class mScooter extends mPrestamo {
  constructor({ codigo, minutos, bateriaRestante }: { codigo: string; minutos: number, bateriaRestante: number }) {
    super({ codigo, minutos, bateriaRestante });
  }

  override costo(): number {
    return +(1 + this.minutos * 0.1).toFixed(2);
  }

  override caloriasQuemadas(): number {
    if (this.minutos > 25){
      return super.caloriasQuemadas() + 15;
    }
    return super.caloriasQuemadas();
  }
}