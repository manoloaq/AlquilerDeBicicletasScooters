import mPrestamo from "./mPrestamo.js";
export default class mScooter extends mPrestamo {
    constructor({ codigo, minutos, bateriaRestante }) {
        super({ codigo, minutos, bateriaRestante });
    }
    costo() {
        return +(1 + this.minutos * 0.1).toFixed(2);
    }
    caloriasQuemadas() {
        if (this.minutos > 25) {
            return super.caloriasQuemadas() + 15;
        }
        return super.caloriasQuemadas();
    }
}
//# sourceMappingURL=mScooter.js.map