export default class mMovilidad {
    acumMontoTotal = 0;
    acumMinutos = 0;
    contPrestamos = 0;
    menorBateria = 0;
    acumTotalCalorias = 0;
    constructor() {
        this.acumMontoTotal = 0;
        this.acumMinutos = 0;
        this.contPrestamos = 0;
        this.menorBateria = 100;
    }
    procesarPrestamo(p) {
        this.acumMontoTotal += p.costo();
        this.acumMinutos += p.minutos;
        this.contPrestamos++;
        this.acumTotalCalorias += p.caloriasQuemadas();
    }
    montoTotalCobrado() {
        return +this.acumMontoTotal.toFixed(2);
    }
    menorBateriaScooter(sc) {
        if (sc.bateriaRestante < this.menorBateria) {
            this.menorBateria = sc.bateriaRestante;
        }
        return this.menorBateria;
    }
    promedioMinutos() {
        if (this.contPrestamos > 0) {
            return +(this.acumMinutos / this.contPrestamos).toFixed(2);
        }
        return 0;
    }
    totalCaloriasQuemadas() {
        return this.acumTotalCalorias;
    }
}
//# sourceMappingURL=mMovilidad.js.map