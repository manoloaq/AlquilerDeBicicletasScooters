import mPrestamo from "./mPrestamo.js";
export default class mBicicleta extends mPrestamo {
    constructor({ codigo, minutos, bateriaRestante }) {
        super({ codigo, minutos, bateriaRestante });
    }
    costo() {
        return +(this.minutos * 0.05).toFixed(2);
    }
    caloriasQuemadas() {
        return +(super.caloriasQuemadas() * 4);
    }
}
//# sourceMappingURL=mBicicleta.js.map