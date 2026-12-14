// Este archivo lee el CSV de clientes y crea una tarjeta por cada fila.
const contenedorClientes = document.getElementById("lista-clientes");
const estadoClientes = document.getElementById("estado-clientes");

// Devuelve un número con el formato que usamos en España.
function formatoNumeroEspañol(numero) {
  return new Intl.NumberFormat("es-ES", {
    maximumFractionDigits: 0
  }).format(numero);
}

Papa.parse("datos/clientes.csv", {
  download: true,
  header: true,

  complete: function(resultado) {
    contenedorClientes.textContent = "";
    let numeroClientes = 0;

    resultado.data.forEach(function(cliente) {
      if (!cliente.cliente) {
        return;
      }

      numeroClientes++;
      const tarjeta = document.createElement("article");
      tarjeta.className = "bg-white border border-slate-200 rounded-xl p-5 shadow-sm";

      const tipoMonitorizacion = cliente.servicio_monitorizacion === "Sí (piloto)";
      const etiquetaMonitorizacion = tipoMonitorizacion
        ? "Monitorización activa"
        : "Monitorización disponible";

      tarjeta.innerHTML =
        '<div class="flex items-start justify-between gap-3">' +
          '<h3 class="text-lg font-bold">' + cliente.cliente + "</h3>" +
          '<span class="shrink-0 w-3 h-3 mt-2 rounded-full ' +
          (tipoMonitorizacion ? "bg-emerald-500" : "bg-slate-300") +
          '" aria-hidden="true"></span>' +
        "</div>" +
        '<p class="mt-2 text-sm text-slate-500">' + cliente.tipo + " · " + cliente.municipio + "</p>" +
        '<dl class="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">' +
          "<div>" +
            '<dt class="text-xs text-slate-500">Potencia contratada</dt>' +
            '<dd class="mt-1 font-bold">' + formatoNumeroEspañol(cliente.potencia_contratada_kw) + " kW</dd>" +
          "</div>" +
          "<div>" +
            '<dt class="text-xs text-slate-500">Servicio digital</dt>' +
            '<dd class="mt-1 text-sm font-bold">' + etiquetaMonitorizacion + "</dd>" +
          "</div>" +
        "</dl>";

      contenedorClientes.appendChild(tarjeta);
    });

    estadoClientes.textContent = numeroClientes + " clientes";
  },

  error: function() {
    estadoClientes.textContent = "No se han podido cargar los clientes.";
  }
});
