export default class mPrestamo {
    _codigo = "";
    _minutos = 0;
    _bateriaRestante = 0;
    constructor({ codigo, minutos, bateriaRestante }) {
        this.codigo = codigo;
        this.minutos = minutos;
        this.bateriaRestante = bateriaRestante;
    }
    set codigo(codigo) {
        this._codigo = codigo.trim();
    }
    get codigo() {
        return this._codigo;
    }
    set bateriaRestante(bateriaRestante) {
        this._bateriaRestante = +bateriaRestante;
    }
    get bateriaRestante() {
        return this._bateriaRestante;
    }
    set minutos(minutos) {
        this._minutos = +minutos;
    }
    get minutos() {
        return this._minutos;
    }
    // Método base que será sobrescrito por las clases hijas
    costo() {
        return 0;
    }
    caloriasQuemadas() {
        return +(this._minutos * 1.5);
    }
}
//# sourceMappingURL=mPrestamo.js.map