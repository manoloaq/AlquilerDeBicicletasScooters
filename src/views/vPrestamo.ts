import { iPrestamo } from "../interfaces/iPrestamo.js";

export default class vPrestamo implements iPrestamo {
  private vista: HTMLElement;
  private inCodigo: HTMLInputElement;
  private inMinutos: HTMLInputElement;
  private inTipo: HTMLSelectElement;
  private btCancelar: HTMLButtonElement;
  private btAceptar: HTMLButtonElement;
  private inMenorBateria: HTMLInputElement;

  constructor() {
    this.vista = document.getElementById("prestamo") as HTMLElement;
    this.inCodigo = document.getElementById("prestamo_inCodigo") as HTMLInputElement;
    this.inMinutos = document.getElementById("prestamo_inMinutos") as HTMLInputElement;
    this.inMenorBateria = document.getElementById("prestamo_menorBateria") as HTMLInputElement;
    this.inTipo = document.getElementById("prestamo_inTipo") as HTMLSelectElement;
    this.btCancelar = document.getElementById("prestamo_btCancelar") as HTMLButtonElement;
    this.btAceptar = document.getElementById("prestamo_btAceptar") as HTMLButtonElement;
  }

  get codigo(): string {
    return this.inCodigo.value.trim();
  }

  get minutos(): number {
    return this.inMinutos ? +this.inMinutos.value : 0;
  }

  get tipo(): string {
    return this.inTipo.value;
  }

  get bateriaRestante(): number{
    return this.inMenorBateria ? +this.inMenorBateria.value: 0;
  }

  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }

  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }

  mostrar(): void {
    if (this.vista === null) return;
    this.inCodigo.value = "";
    this.inMinutos.value = "";
    this.inMenorBateria.value == "";
    this.inTipo.value = "Bicicleta";
    this.vista.hidden = false;
  }

  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}