import { iMovilidad } from "../interfaces/iMovilidad.js";

export default class vMovilidad implements iMovilidad {
  private btNuevoPrestamo: HTMLButtonElement;
  private salidaPrestamos: HTMLElement;
  private lblMontoTotal: HTMLElement;
  private lblPromedioMinutos: HTMLElement;
  private lblMenorBateria: HTMLElement;
  private lblCaloriasQuemadas: HTMLElement;

  constructor() {
    this.btNuevoPrestamo = document.getElementById("body_btNuevoPrestamo") as HTMLButtonElement;
    this.salidaPrestamos = document.getElementById("body_salidaPrestamos") as HTMLElement;
    this.lblMontoTotal = document.getElementById("body_lblMontoTotal") as HTMLElement;
    this.lblPromedioMinutos = document.getElementById("body_lblPromedioMinutos") as HTMLElement;
    this.lblMenorBateria = document.getElementById("body_lblMenorBateria") as HTMLElement;
    this.lblCaloriasQuemadas = document.getElementById("body_lblCaloriasQuemadas") as HTMLElement;
  }

  onNuevoPrestamo(callback: () => void): void {
    this.btNuevoPrestamo.onclick = callback;
  }

  reportar(datos: {
    codigo: string;
    costo: number;
    montoTotal: number;
    promedioMinutos: number;
    menorBateria: number;
    caloriasQuemadas: number;
    acumCaloriasQuemadas: number;
  }): void {
    this.salidaPrestamos.innerHTML += `<div>Unidad ${datos.codigo}: $${datos.costo} Calorias: ${datos.caloriasQuemadas} </div>`;
    this.lblMontoTotal.textContent = `${datos.montoTotal}`;
    this.lblPromedioMinutos.textContent = `${datos.promedioMinutos}`;
    this.lblMenorBateria.textContent = `${datos.menorBateria}`;
    this.lblCaloriasQuemadas.textContent = `${datos.acumCaloriasQuemadas}`;
  }
}