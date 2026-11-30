# Panel de Comités SONAMI

Tablero para Gerencia General con el estado de los comités de trabajo: sesiones, temas tratados, compromisos, conexiones entre comités y cruce con el Radar Medio Ambiental.

- **Etapa de pruebas.** Las minutas corresponden a sesiones reales procesadas entre junio y octubre de 2026 para probar el sistema. Son borradores, no actas aprobadas.
- **Sin datos personales.** El panel muestra cifras por empresa y por gerencia, sin nombres de asistentes (Ley 21.719).
- **Comités:** Comité de Asuntos Medioambientales (CAA), Sub Comité de Sustentabilidad (SSU), Comité de Asuntos Legislativos (CAL), Comité de Pequeña Minería (CPM), Comité de Mediana Minería (CMM), Comité de Seguridad (SSG) y Comité de Abastecimiento Responsable (CAR).

## Cómo se publica

1. Sube el contenido de esta carpeta a la raíz del repositorio (incluye `.nojekyll`).
2. En GitHub: *Settings → Pages → Deploy from a branch → main / (root)*.
3. La página carga `data/*.json` y la librería d3 desde cdnjs.

Abrir `index.html` con doble clic no funciona: el navegador bloquea la lectura de los JSON desde el disco. Para probarlo en el computador, usa `python -m http.server` dentro de la carpeta y abre `http://localhost:8000`.

## Cómo se actualiza

Los datos los genera cada lunes la tarea `minutas-y-panel-comites` (`consolidar.py` en `C:\dev\panel-comites`), y la misma tarea sube esta copia con `python -I -X utf8 subir_github.py panel` (desde el 16-11-2026). Para subirla a mano, corre ese comando en `C:\dev\panel-comites`. La fecha del pie es la de los datos, no la del armado.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | El panel |
| `dash-standalone.js` | Runtime mínimo que carga los datos y dibuja tablas y gráficos |
| `data/*.json` | Una tabla por archivo (sesiones, comités, temas, compromisos, conexiones, normas, instituciones, empresas, gerencias, presentaciones, matriz, cruce con el radar) |
| `data/actualizado.json` | Fecha en que se armó esta copia |
