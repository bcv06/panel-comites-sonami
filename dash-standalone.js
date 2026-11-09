/* Runtime mínimo para mostrar el Panel de Comités fuera de claude.ai (GitHub Pages).
   Implementa solo lo que usa la página: dash.data, dash.calc, dash.draw, dash.params,
   dash.setParams, dash.setLink, dash.onData y dash.colors. Los datos salen de data/<tabla>.json. */
(function () {
  var TABLAS = ['sesiones', 'comites', 'temas', 'compromisos', 'conexiones', 'normas', 'instituciones',
    'empresas', 'gerencias', 'presentaciones', 'matriz', 'cruce_radar', 'cruce_detalle'];
  var fuentes = {}, calcs = {}, draws = {}, alDatos = [], params = {};
  try { params = JSON.parse(sessionStorage.getItem('cm-params') || '{}') || {}; } catch (e) { params = {}; }

  function dibujar(nombre) {
    var fn = draws[nombre];
    if (!fn) return;
    document.querySelectorAll('[data-draw="' + nombre + '"]').forEach(function (el) {
      try { fn(el); } catch (e) { console.error('dibujo ' + nombre, e); }
    });
  }
  function dibujarTodo() { Object.keys(draws).forEach(dibujar); alDatos.forEach(function (cb) { try { cb(); } catch (e) { console.error(e); } }); }
  function calcular() {
    Object.keys(calcs).forEach(function (id) {
      var c = calcs[id], ins = c.inputs.map(function (i) { return fuentes[i]; });
      if (ins.every(function (f) { return f && f.status === 'ok'; })) {
        try { fuentes[id] = { status: 'ok', data: c.fn.apply(null, ins.map(function (f) { return f.data; })) }; }
        catch (e) { console.error('cálculo ' + id, e); fuentes[id] = { status: 'error', data: [] }; }
      } else if (ins.some(function (f) { return f && f.status === 'error'; })) {
        fuentes[id] = { status: 'error', data: [] };
      }
    });
  }

  window.dash = {
    colors: ['#AF4A30', '#3FA89F', '#5A73C4', '#9C5AC4', '#C98200', '#3E9E4F'],
    data: function (id) { return fuentes[id] || { status: 'loading', data: [] }; },
    calc: function (id, def) { calcs[id] = def; },
    draw: function (nombre, fn) { if (fn) draws[nombre] = fn; dibujar(nombre); },
    params: function () { return Object.assign({}, params); },
    setParams: function (obj) {
      Object.keys(obj).forEach(function (k) { if (obj[k] === null || obj[k] === undefined || obj[k] === '') delete params[k]; else params[k] = obj[k]; });
      try { sessionStorage.setItem('cm-params', JSON.stringify(params)); } catch (e) { /* sin almacenamiento */ }
      dibujarTodo();
    },
    setLink: function (tab) { try { history.replaceState(null, '', '#' + tab); } catch (e) { location.hash = tab; } },
    onData: function (cb) { alDatos.push(cb); },
  };

  function cargar() {
    return Promise.all(TABLAS.map(function (t) {
      return fetch('data/' + t + '.json', { cache: 'no-cache' })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (d) { fuentes[t] = { status: 'ok', data: Array.isArray(d) ? d : [] }; })
        .catch(function () { fuentes[t] = { status: 'error', data: [] }; });
    })).then(function () {
      calcular();
      dibujarTodo();
      fetch('data/actualizado.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (m) {
        var el = document.getElementById('cm-actualizado');
        if (el && m && m.fecha) el.textContent = 'Datos al ' + m.fecha + '.';
      }).catch(function () {});
    });
  }
  var ancho = window.innerWidth, t;
  window.addEventListener('resize', function () {
    if (Math.abs(window.innerWidth - ancho) < 40) return;
    ancho = window.innerWidth; clearTimeout(t);
    t = setTimeout(function () { ['red', 'matriz', 'linea'].forEach(dibujar); }, 200);
  });
  document.addEventListener('DOMContentLoaded', cargar);
})();
