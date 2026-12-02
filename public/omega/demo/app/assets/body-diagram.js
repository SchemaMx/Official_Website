/* Fixed artwork for Nutrición → Diagrama corporal.
 * Curves exported from the doctor's Figma page, lyfhiJaTIEpZzKeTv9cr6c / 2005:2.
 * The five markers keep their shape; only their color changes with measurements.
 * Coordinates are art-directed per silhouette, in a 252-unit-tall icon frame.
 */
(function (root) {
  'use strict';

  // width, then x positions: neck, waist, calf, arm, hip.
  // Widths preserve the existing SVGs' exact viewBox aspect ratios.
  const ART = {
    female_normal:    [115.875, 10, -10, 21, 109, 99],
    female_sobrepeso: [133.875, 19, -10, 27, 125, 117],
    female_obesidad1: [147.375, 26, -10, 20, 138, 130],
    female_obesidad2: [149.625, 27, -10, 19, 140, 133],
    female_obesidad3: [149.625, 27, -10, 16, 140, 135],
    male_normal:      [122.625, 14, -10, 22, 113, 91],
    male_sobrepeso:   [133.875, 19, -10, 23, 125, 105],
    male_obesidad1:   [146.250, 26, -10, 25, 137, 124],
    male_obesidad2:   [149.625, 27, -10, 24, 140, 128],
    male_obesidad3:   [149.625, 27, -10, 19, 140, 132],
  };
  // field, label, exported curve, side, marker y/width/height, guide y.
  const FIELDS = [
    ['cuello', 'Cuello', 'neck', 'left', 30, 18, 24, 42],
    ['cintura', 'Cintura', 'waist', 'left', 82, 16, 51, 110],
    ['pantorrilla', 'Pantorrilla', 'calf', 'left', 198, 14, 38, 224],
    ['brazo', 'Brazo', 'arm', 'right', 70, 21, 55, 94],
    ['cadera', 'Cadera', 'hip', 'right', 153, 20, 45, 182],
  ];
  const number = (v) => v == null || v === '' || !Number.isFinite(+v) ? null : +v;
  const fmt = (v) => new Intl.NumberFormat('es-MX', { maximumFractionDigits: 1 }).format(v);

  function render(gender, level, measurements) {
    const key = `${gender}_${level}`, art = ART[key];
    if (!art) return '';
    const [width, ...xs] = art;
    const marks = [], callouts = [];
    FIELDS.forEach(([field, label, asset, side, y, w, h, guideY], i) => {
      const { current: rawCurrent, delta: rawDelta } = measurements[field] || {};
      const current = number(rawCurrent), delta = current == null ? null : number(rawDelta);
      const state = delta == null || delta === 0 ? 'neutral' : delta < 0 ? 'down' : 'up';
      marks.push(`<span class="nb-mark nb-${state}" data-measure="${field}" aria-hidden="true" style="--x:${xs[i]};--y:${y};--w:${w};--h:${h};--asset:url('/omega/demo/app/assets/body-diagram/${asset}.svg')"></span>`);
      const change = delta == null ? (current == null ? 'Sin registro' : 'Sin dato previo')
        : `${delta === 0 ? '=' : delta < 0 ? '▼' : '▲'} ${fmt(Math.abs(delta))} cm`;
      callouts.push(`<div class="nb-callout nb-${side} nb-${state}" data-measure="${field}" style="--guide-y:${guideY}">
        <span class="nb-guide" aria-hidden="true"></span>
        <div class="nb-label"><div class="nb-reading"><span>${label}:</span> <strong>${current == null ? '—' : `${fmt(current)}<span class="nb-unit"> cm</span>`}</strong></div><div class="nb-change">${change}</div></div>
      </div>`);
    });
    return `<div class="nutri-body-diagram" data-body="${key}" role="group" aria-label="Diagrama de medidas corporales">
      <div class="nb-scene">
        ${callouts.join('')}
        <span class="nb-bracket nb-bracket-left" aria-hidden="true"></span>
        <span class="nb-bracket nb-bracket-right" aria-hidden="true"></span>
        <div class="nb-figure" style="--icon-width:${width}">
          <img src="/omega/demo/app/assets/body-icons/${key}.svg" width="${width}" height="252" alt="" aria-hidden="true">
          ${marks.join('')}
        </div>
      </div>
    </div>`;
  }
  root.NutriBodyDiagram = { render };
})(typeof module === 'object' && module.exports ? module.exports : window);
