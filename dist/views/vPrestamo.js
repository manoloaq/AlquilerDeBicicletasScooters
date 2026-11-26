export default class vPrestamo {
    vista;
    inCodigo;
    inMinutos;
    inTipo;
    btCancelar;
    btAceptar;
    inMenorBateria;
    constructor() {
        this.vista = document.getElementById("prestamo");
        this.inCodigo = document.getElementById("prestamo_inCodigo");
        this.inMinutos = document.getElementById("prestamo_inMinutos");
        this.inMenorBateria = document.getElementById("prestamo_menorBateria");
        this.inTipo = document.getElementById("prestamo_inTipo");
        this.btCancelar = document.getElementById("prestamo_btCancelar");
        this.btAceptar = document.getElementById("prestamo_btAceptar");
    }
    get codigo() {
        return this.inCodigo.value.trim();
    }
    get minutos() {
        return this.inMinutos ? +this.inMinutos.value : 0;
    }
    get tipo() {
        return this.inTipo.value;
    }
    get bateriaRestante() {
        return this.inMenorBateria ? +this.inMenorBateria.value : 0;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.inCodigo.value = "";
        this.inMinutos.value = "";
        this.inMenorBateria.value == "";
        this.inTipo.value = "Bicicleta";
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=vPrestamo.js.map