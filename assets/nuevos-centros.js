'use strict';

function iniciarCentrosContratados(centros) {
  const ficha = document.getElementById('fichaCentroContratado');
  const directorio = document.getElementById('directorioCentrosContratados');
  const lista = document.getElementById('listaCentrosContratados');
  const botonDirectorio = document.getElementById('abrirCentrosContratados');
  const tabla = document.getElementById('tablaServiciosContratados');
  const fuente = document.getElementById('fuenteUbicacionContratado');
  const zonas = new Map();
  const icono = L.divIcon({
    className: 'pin-contratado',
    html: '<span aria-hidden="true"><b>+</b></span>',
    iconSize: [34, 34],
    iconAnchor: [17, 34],
    tooltipAnchor: [0, -34],
  });

  function mostrarFicha(centro) {
    document.getElementById('fichaCentroNombre').textContent = centro.nombre;
    document.getElementById('fichaCentroZona').textContent = centro.zona;
    document.getElementById('fichaCentroDireccion').textContent = centro.direccion
      ? centro.direccion + ' · ' + centro.localidad
      : centro.localidad;
    fuente.hidden = !centro.fuenteUbicacion;
    if (centro.fuenteUbicacion) fuente.href = centro.fuenteUbicacion;
    document.getElementById('totalServiciosContratados').textContent =
      'Servicios registrados (' + centro.servicios.reduce((total, grupo) => total + grupo.items.length, 0) + ')';

    for (const cuerpo of [...tabla.tBodies]) cuerpo.remove();
    for (const { categoria, items } of centro.servicios) {
      const cuerpo = tabla.createTBody();
      const titulo = document.createElement('th');
      titulo.scope = 'rowgroup';
      titulo.colSpan = 2;
      titulo.className = 'contratados-categoria';
      titulo.textContent = categoria;
      cuerpo.insertRow().append(titulo);
      for (const [servicio, unidad] of items) {
        const fila = cuerpo.insertRow();
        fila.insertCell().textContent = servicio;
        fila.insertCell().textContent = unidad;
      }
    }
    ficha.showModal();
    ficha.querySelector('.contratados-contenido').scrollTop = 0;
  }

  for (const centro of centros) {
    if (!zonas.has(centro.zona)) {
      const seccion = document.createElement('section');
      const titulo = document.createElement('h3');
      titulo.textContent = 'Zona ' + centro.zona.toLocaleLowerCase('es');
      seccion.append(titulo);
      lista.append(seccion);
      zonas.set(centro.zona, seccion);
    }
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = centro.nombre;
    const localidad = document.createElement('small');
    localidad.textContent = centro.localidad;
    boton.append(localidad);
    boton.addEventListener('click', () => mostrarFicha(centro));
    zonas.get(centro.zona).append(boton);
  }

  botonDirectorio.textContent = 'Ver ' + centros.length + ' centros';
  botonDirectorio.addEventListener('click', () => directorio.showModal());

  return function mostrarMarcadores(mapa, capa) {
    const puntos = [];
    for (const centro of centros) {
      if (!centro.punto) continue;
      puntos.push(centro.punto);
      const marcador = L.marker(centro.punto, { icon: icono, title: centro.nombre, alt: centro.nombre });
      const etiqueta = document.createElement('span');
      etiqueta.textContent = centro.nombre;
      marcador.bindTooltip(etiqueta, { direction: 'top' });
      marcador.on('click', () => mostrarFicha(centro));
      marcador.addTo(capa);
      marcador.getElement().setAttribute('aria-label', centro.nombre);
      marcador.getElement().addEventListener('keydown', event => {
        if (event.key === ' ') {
          event.preventDefault();
          mostrarFicha(centro);
        }
      });
    }
    if (puntos.length) mapa.fitBounds(puntos, { padding: [44, 36], maxZoom: 12, animate: false });
  };
}
