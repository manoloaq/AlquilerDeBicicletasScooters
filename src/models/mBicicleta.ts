import mPrestamo from "./mPrestamo.js";

export default class mBicicleta extends mPrestamo {
  constructor({ codigo, minutos, bateriaRestante }: { codigo: string; minutos: number, bateriaRestante: number}) {
    super({ codigo, minutos, bateriaRestante });
  }

  override costo(): number {
    return +(this.minutos * 0.05).toFixed(2);
  }

  override caloriasQuemadas(): number{
    return +(super.caloriasQuemadas() * 4);
  }
}