import mMovilidad from "../models/mMovilidad.js";
export default class cMovilidad {
    mMovilidad = new mMovilidad();
    vMovilidad;
    cPrestamo;
    constructor(vistaMovilidad, controladorPrestamo) {
        this.vMovilidad = vistaMovilidad;
        this.cPrestamo = controladorPrestamo;
        this.vMovilidad.onNuevoPrestamo(() => this.procesar1Prestamo());
    }
    procesar1Prestamo() {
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
//# sourceMappingURL=cMovilidad.js.map