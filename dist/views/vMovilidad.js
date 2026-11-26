export default class vMovilidad {
    btNuevoPrestamo;
    salidaPrestamos;
    lblMontoTotal;
    lblPromedioMinutos;
    lblMenorBateria;
    lblCaloriasQuemadas;
    constructor() {
        this.btNuevoPrestamo = document.getElementById("body_btNuevoPrestamo");
        this.salidaPrestamos = document.getElementById("body_salidaPrestamos");
        this.lblMontoTotal = document.getElementById("body_lblMontoTotal");
        this.lblPromedioMinutos = document.getElementById("body_lblPromedioMinutos");
        this.lblMenorBateria = document.getElementById("body_lblMenorBateria");
        this.lblCaloriasQuemadas = document.getElementById("body_lblCaloriasQuemadas");
    }
    onNuevoPrestamo(callback) {
        this.btNuevoPrestamo.onclick = callback;
    }
    reportar(datos) {
        this.salidaPrestamos.innerHTML += `<div>Unidad ${datos.codigo}: $${datos.costo} Calorias: ${datos.caloriasQuemadas} </div>`;
        this.lblMontoTotal.textContent = `${datos.montoTotal}`;
        this.lblPromedioMinutos.textContent = `${datos.promedioMinutos}`;
        this.lblMenorBateria.textContent = `${datos.menorBateria}`;
        this.lblCaloriasQuemadas.textContent = `${datos.acumCaloriasQuemadas}`;
    }
}
//# sourceMappingURL=vMovilidad.js.map