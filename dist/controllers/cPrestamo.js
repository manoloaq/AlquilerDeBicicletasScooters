import mBicicleta from "../models/mBicicleta.js";
import mScooter from "../models/mScooter.js";
export default class cPrestamo {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    solicitarPrestamo(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        let prestamo;
        if (this.vista.tipo === "Bicicleta") {
            prestamo = new mBicicleta({
                codigo: this.vista.codigo,
                minutos: this.vista.minutos,
                bateriaRestante: this.vista.bateriaRestante,
            });
        }
        else {
            prestamo = new mScooter({
                codigo: this.vista.codigo,
                minutos: this.vista.minutos,
                bateriaRestante: this.vista.bateriaRestante,
            });
        }
        this.callback(prestamo);
        this.vista.ocultar();
    }
}
//# sourceMappingURL=cPrestamo.js.map