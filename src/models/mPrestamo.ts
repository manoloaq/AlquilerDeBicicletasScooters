export default class mPrestamo {
  private _codigo: string = "";
  private _minutos: number = 0;
  private _bateriaRestante: number = 0;
  

  constructor({ codigo, minutos, bateriaRestante }: { codigo: string; minutos: number, bateriaRestante: number }) {
    this.codigo = codigo;
    this.minutos = minutos;
    this.bateriaRestante = bateriaRestante;
  }

  set codigo(codigo: string) {
    this._codigo = codigo.trim();
  }
  get codigo(): string {
    return this._codigo;
  }

  set bateriaRestante(bateriaRestante: number){
    this._bateriaRestante = +bateriaRestante;
  }

  get bateriaRestante(): number{
    return this._bateriaRestante;
  }

  set minutos(minutos: number) {
    this._minutos = +minutos;
  }
  get minutos(): number {
    return this._minutos;
  }

  // Método base que será sobrescrito por las clases hijas
  costo(): number {
    return 0;
  }

  caloriasQuemadas(): number{
    return +(this._minutos * 1.5);
  }



  
}