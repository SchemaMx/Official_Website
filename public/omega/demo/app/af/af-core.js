// Activación física — shared by the app (plan builder in the AF tab) and the
// patient's page (rutina.html). The exercise library is af/exercises-v1.json
// (free-exercise-db, public domain; tools/af_library_build.js), its photos
// come from jsDelivr. Here: how muscles group into zones and sections, where
// the patient trains (→ equipment), the automatic proposal, default sets and
// the easier swaps a patient can pick.
(function () {
  'use strict';
  const MUSCLES = {
    pecho: 'Pecho', hombro: 'Hombro', triceps: 'Tríceps', biceps: 'Bíceps', antebrazo: 'Antebrazo',
    dorsal: 'Dorsal', espalda_media: 'Espalda media', trapecio: 'Trapecio', cuello: 'Cuello',
    cuadriceps: 'Cuádriceps', isquios: 'Isquiotibiales', gluteo: 'Glúteo', pantorrilla: 'Pantorrilla',
    aductores: 'Aductores', abductores: 'Abductores', abdomen: 'Abdomen', lumbar: 'Zona lumbar',
  };
  const EQUIP = {
    peso_corporal: 'Peso corporal', mancuernas: 'Mancuernas', ligas: 'Ligas', pesa_rusa: 'Pesa rusa',
    pelota: 'Pelota', balon_medicinal: 'Balón medicinal', rodillo: 'Rodillo', barra: 'Barra', barra_z: 'Barra Z',
    polea: 'Polea', maquina: 'Máquina', barra_dominadas: 'Barra de dominadas', otro: 'Otro equipo de gimnasio',
  };
  // Where the patient trains that day → what equipment there is (editable per day).
  // casa / otro: the plan lists what equipment there is (default: bodyweight).
  const PLACES = {
    gimnasio: { label: 'Gimnasio', equip: Object.keys(EQUIP) },
    casa: { label: 'Casa', equip: ['peso_corporal'] },
    parque: { label: 'Aire libre', equip: ['peso_corporal', 'ligas', 'barra_dominadas'] },
    otro: { label: 'Otro lugar', equip: ['peso_corporal'] },
    casa_equipo: { label: 'Casa con equipo', equip: ['peso_corporal', 'mancuernas', 'ligas', 'pesa_rusa', 'pelota', 'balon_medicinal', 'rodillo'] },
  };
  const LEVELS = ['Principiante', 'Intermedio', 'Avanzado'];
  const CATS = { fuerza: 'Fuerza', pliometria: 'Pliometría', cardio: 'Cardio', movilidad: 'Movilidad' };

  // A day's focus at the detail level she picks. slots = the muscles a day of
  // that group fills, in order (cycled); 'hombro' is the pressing shoulder,
  // 'hombro_post' the pulling one (rear delts) — the library's push/pull tag.
  const CARDIO = { label: 'Cardio', cat: 'cardio' }, MOV = { label: 'Movilidad / estiramiento', cat: 'movilidad' };
  const PIERNA = ['cuadriceps', 'isquios', 'gluteo', 'cuadriceps', 'pantorrilla', 'aductores', 'gluteo'];
  const CORE = ['abdomen', 'abdomen', 'lumbar', 'abdomen'];
  const FOCUS = {
    seccion: { label: 'Sección', groups: {
      empuje: { label: 'Empuje', slots: ['pecho', 'hombro', 'triceps', 'pecho', 'hombro', 'triceps'] },
      jalon: { label: 'Jalón', slots: ['dorsal', 'espalda_media', 'biceps', 'hombro_post', 'dorsal', 'biceps', 'trapecio'] },
      pierna: { label: 'Pierna', slots: PIERNA },
      core: { label: 'Core', slots: CORE },
      completo: { label: 'Cuerpo completo', slots: ['cuadriceps', 'pecho', 'espalda_media', 'isquios', 'hombro', 'dorsal', 'abdomen', 'gluteo'] },
      cardio: CARDIO, movilidad: MOV,
    } },
    zona: { label: 'Zona', groups: {
      superior: { label: 'Tren superior', slots: ['pecho', 'dorsal', 'hombro', 'espalda_media', 'biceps', 'triceps', 'hombro_post'] },
      inferior: { label: 'Tren inferior', slots: PIERNA },
      brazos: { label: 'Brazos', slots: ['biceps', 'triceps', 'biceps', 'triceps', 'antebrazo'] },
      core: { label: 'Core', slots: CORE },
      cardio: CARDIO, movilidad: MOV,
    } },
    musculo: { label: 'Músculo', groups: {
      pecho: { label: 'Pecho', slots: ['pecho'] },
      espalda: { label: 'Espalda', slots: ['dorsal', 'espalda_media'] },
      hombro: { label: 'Hombro', slots: ['hombro', 'hombro_post'] },
      biceps: { label: 'Bíceps', slots: ['biceps'] },
      triceps: { label: 'Tríceps', slots: ['triceps'] },
      antebrazo: { label: 'Antebrazo', slots: ['antebrazo'] },
      trapecio: { label: 'Trapecio', slots: ['trapecio'] },
      cuadriceps: { label: 'Cuádriceps', slots: ['cuadriceps'] },
      isquios: { label: 'Isquiotibiales', slots: ['isquios'] },
      gluteo: { label: 'Glúteo', slots: ['gluteo'] },
      pantorrilla: { label: 'Pantorrilla', slots: ['pantorrilla'] },
      aductores: { label: 'Aductores / abductores', slots: ['aductores', 'abductores'] },
      abdomen: { label: 'Abdomen', slots: ['abdomen'] },
      lumbar: { label: 'Zona lumbar', slots: ['lumbar'] },
      cardio: CARDIO, movilidad: MOV,
    } },
  };
  // Ready-made weeks by days per week (she can change any day after).
  const TEMPLATES = {
    2: [{ label: 'Cuerpo completo ×2', days: [['seccion', ['completo']], ['seccion', ['completo']]] },
        { label: 'Superior / Inferior', days: [['zona', ['superior', 'core']], ['zona', ['inferior', 'core']]] }],
    3: [{ label: 'Empuje / Jalón / Pierna', days: [['seccion', ['empuje']], ['seccion', ['jalon']], ['seccion', ['pierna', 'core']]] },
        { label: 'Cuerpo completo ×3', days: [['seccion', ['completo']], ['seccion', ['completo']], ['seccion', ['completo']]] }],
    4: [{ label: 'Superior / Inferior ×2', days: [['zona', ['superior']], ['zona', ['inferior', 'core']], ['zona', ['superior']], ['zona', ['inferior', 'core']]] },
        { label: 'Empuje / Jalón / Pierna / Cardio y core', days: [['seccion', ['empuje']], ['seccion', ['jalon']], ['seccion', ['pierna']], ['seccion', ['cardio', 'core']]] }],
    5: [{ label: 'Por músculo', days: [['musculo', ['pecho', 'triceps']], ['musculo', ['espalda', 'biceps']], ['seccion', ['pierna']], ['musculo', ['hombro', 'abdomen']], ['seccion', ['cardio', 'movilidad']]] },
        { label: 'Empuje / Jalón / Pierna + 2', days: [['seccion', ['empuje']], ['seccion', ['jalon']], ['seccion', ['pierna']], ['zona', ['superior']], ['zona', ['inferior', 'core']]] }],
    6: [{ label: 'Empuje / Jalón / Pierna ×2', days: [['seccion', ['empuje']], ['seccion', ['jalon']], ['seccion', ['pierna']], ['seccion', ['empuje']], ['seccion', ['jalon']], ['seccion', ['pierna', 'core']]] }],
  };

  let _lib = null, _libP = null;
  function load(base) {
    if (_lib) return Promise.resolve(_lib);
    if (!_libP) {
      _libP = fetch((base || '') + '/omega/demo/app/af/exercises-v1.json').then((r) => { if (!r.ok) throw new Error('No se pudo cargar la biblioteca de ejercicios'); return r.json(); })
        .then((lib) => { lib.byId = new Map(lib.ex.map((e) => [e.id, e])); _lib = lib; return lib; })
        .catch((e) => { _libP = null; throw e; });
    }
    return _libP;
  }
  // An exercise of the plan: the library's, or one of hers (plan.custom).
  function get(lib, plan, id) {
    if (plan && plan.custom && plan.custom[id]) return { id, custom: true, c: 'fuerza', e: 'peso_corporal', l: 0, ...plan.custom[id] };
    return lib && lib.byId.get(id) || null;
  }
  const img = (lib, e, frame) => (e && !e.custom ? `${lib.img}${e.i || e.id}/${frame || 0}.jpg` : '');

  const slotMatch = (e, slot) => (slot === 'hombro' ? e.m === 'hombro' && e.f !== 'pull'
    : slot === 'hombro_post' ? e.m === 'hombro' && e.f === 'pull' : e.m === slot);
  const timed = (e) => e && (e.c === 'movilidad' || e.c === 'cardio' || e.f === 'static');

  // Default prescription for an exercise at a level (0–2); she edits any of it.
  function prescribe(e, level) {
    const L = Math.max(0, Math.min(2, level | 0));
    if (e.c === 'movilidad') return { sets: 2, secs: 30, rest: 15 };
    if (e.c === 'cardio') return { sets: 1, secs: [600, 900, 1200][L], rest: 0, rpe: [5, 6, 7][L] };
    if (e.f === 'static') return { sets: [2, 3, 3][L], secs: [20, 30, 45][L], rest: 45, rpe: [6, 7, 8][L] };
    return { sets: [3, 3, 4][L], reps: ['12-15', '10-12', '8-10'][L], rest: [60, 75, 90][L], rpe: [6, 7, 8][L] };
  }

  // Seeded random — "Proponer otros" gives a different, repeatable mix.
  function rng(seed) { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 10000) / 10000; }; }

  // A day's exercises: the groups' slots interleaved, each filled with the best
  // fit — staples first, compound before isolation, within the patient's level
  // and the equipment of that day's place; nothing twice.
  function propose(lib, day, level, count, seed, exclude) {
    const focus = FOCUS[day.focus] || FOCUS.seccion;
    const groups = (day.groups || []).map((g) => focus.groups[g]).filter(Boolean);
    if (!groups.length) return [];
    const equip = new Set(day.equipment && day.equipment.length ? day.equipment : PLACES[day.place || 'gimnasio'].equip);
    const L = level | 0, rand = rng(seed || 1), used = new Set(exclude || []);
    const pool = lib.ex.filter((e) => equip.has(e.e) && e.l <= L);
    // A slot with nothing for this equipment/level (no bodyweight shoulder
    // press at home) is skipped and the cycle goes on until the count is met.
    const seq = [];
    for (let k = 0; seq.length < count * 4 && k < 40; k++) {
      for (const g of groups) seq.push(g.cat ? { cat: g.cat } : { slot: g.slots[k % g.slots.length], first: k < g.slots.length });
    }
    const out = [];
    for (const s of seq) {
      if (out.length >= count) break;
      const cands = pool.filter((e) => !used.has(e.id) && (s.cat ? e.c === s.cat
        : (e.c === 'fuerza' || (e.c === 'pliometria' && L >= 1)) && slotMatch(e, s.slot)));
      if (!cands.length) continue;
      let best = null, bestScore = -1;
      for (const e of cands) {
        const score = (e.s ? 100 : 0) + (s.first && e.k === 'c' ? 12 : 0) + (e.l === L ? 6 : 0) + (e.c === 'fuerza' ? 4 : 0) + rand() * 9;
        if (score > bestScore) { best = e; bestScore = score; }
      }
      used.add(best.id);
      out.push({ ex: best.id, ...prescribe(best, L) });
    }
    return out;
  }

  // Up to n swaps for an exercise: same muscle and kind, the equipment of that
  // day, never harder — easier ones first ("Más fácil"), then similar.
  function alternatives(lib, e, equipment, n) {
    if (!e || e.custom) return [];
    const equip = new Set(equipment && equipment.length ? equipment : PLACES.gimnasio.equip);
    return lib.ex
      .filter((x) => x.id !== e.id && x.m === e.m && x.c === e.c && equip.has(x.e) && x.l <= e.l
        && (e.m !== 'hombro' || (x.f === 'pull') === (e.f === 'pull')) && (!!timed(x) === !!timed(e)))
      .map((x) => ({ x, easier: x.l < e.l || (x.e === 'peso_corporal' && e.e !== 'peso_corporal') || (x.e === 'ligas' && !['peso_corporal', 'ligas'].includes(e.e)) }))
      .sort((a, b) => (b.easier - a.easier) || ((b.x.s || 0) - (a.x.s || 0)) || (a.x.l - b.x.l) || a.x.n.localeCompare(b.x.n))
      .slice(0, n || 4);
  }

  // "3 × 10-12 · 20 kg · Esfuerzo 7/10" / "2 × 30 s"
  // rpeLabel: 'Esfuerzo' for the patient (page, print), 'RPE' in the staff editor.
  function doseText(it, rpeLabel = 'Esfuerzo') {
    const amount = it.secs ? (it.secs >= 120 ? `${Math.round(it.secs / 60)} min` : `${it.secs} s`) : (it.reps || '—');
    return [`${it.sets || 1} × ${amount}`, it.kg ? `${it.kg} kg` : null, it.rpe ? `${rpeLabel} ${it.rpe}/10` : null].filter(Boolean).join(' · ');
  }
  const youtubeId = (url) => { const m = /(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/.exec(String(url || '')); return m ? m[1] : null; };

  // What the plan expects of an exercise, in seconds: each set (its time, or ~3 s a rep at
  // the top of the range) plus its rest — the patient's page adds them up for "~45 min".
  const planSecs = (it) => (it.sets || 1) * ((it.secs || (parseInt(String(it.reps || '10').split('-').pop(), 10) || 10) * 3) + (it.rest || 0));
  // How long a workout took (doctor, 2026-11-13: "know the average time certain exercise
  // takes or the average time the full routine takes, to know if they are using it
  // properly"). The patient's page stamps each set when it's ticked (set.at, ms; set.go
  // when a timed set's ▶ started) and the moment they press Guardar (log.end).
  //   total  from the first ticked set (or a timed set's ▶ before it) to Guardar, in seconds
  //   ex[i]  exercise i: the time between its ticks × its ticked sets — every set with its
  //          rest, wherever it falls in the workout; a single set counts from its ▶, else
  //          from the set ticked before it; null when there's nothing to measure
  //   late   the sets were ticked under LATE_S apart on average: marked afterwards, so
  //          the times say nothing about the workout
  const LATE_S = 15;
  function workoutTime(log) {
    const items = (log && log.items) || [], gap = LATE_S * 1000, ticks = [];
    items.forEach((it, i) => (it.sets || []).forEach((s) => { if (s.done && s.at > 0) ticks.push({ i, at: s.at, go: s.go > 0 && s.go < s.at ? s.go : null }); }));
    if (!ticks.length) return null;
    ticks.sort((a, b) => a.at - b.at);
    const first = ticks[0].at, last = ticks[ticks.length - 1].at, start = Math.min(first, ...ticks.map((t) => t.go || first));
    const late = ticks.length >= 3 && (last - first) / (ticks.length - 1) < gap;
    const ex = items.map((_, i) => {
      const own = ticks.filter((t) => t.i === i);
      if (late || !own.length) return null;
      if (own.length >= 2) { const pace = (own[own.length - 1].at - own[0].at) / (own.length - 1); return pace < gap ? null : Math.round((pace * own.length) / 1000); }
      const k = ticks.indexOf(own[0]), from = own[0].go || (k > 0 ? ticks[k - 1].at : null);
      return from && own[0].at - from >= gap ? Math.round((own[0].at - from) / 1000) : null;
    });
    return { total: Math.round(((log.end > last ? log.end : last) - start) / 1000), late, sets: ticks.length, ex };
  }

  // Schedule (2026-11-05): plan.start 'YYYY-MM-DD'; plan.duration { n, unit: 'semanas'|'meses' }
  // or false (no end date); plan.weekdays [1..7] (ISO, Monday = 1), day k of the plan on weekdays[k].
  // planEnd must match _af_end() in supabase/af_v2.sql (months clamp to the month's last day, like Postgres).
  const WEEKDAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dateOf = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
  const isoWeekday = (d) => ((d.getDay() + 6) % 7) + 1;
  function planEnd(plan) {
    const s = dateOf(plan && plan.start), du = plan && plan.duration;
    if (!s || !du || !(du.n > 0)) return null;
    let e;
    if (du.unit === 'meses') {
      e = new Date(s.getFullYear(), s.getMonth() + du.n, 1);
      e.setDate(Math.min(s.getDate(), new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate()));
    } else e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 7 * du.n);
    e.setDate(e.getDate() - 1);
    return ymd(e);
  }
  // Default start of a new plan (doctor, 2026-11-07: "if I give the plan today, say friday …
  // the plan should start next monday"): the first training day after the day it's handed
  // over; no weekdays yet → tomorrow. Only a default — staff can pick any date, and the
  // patient can train before it (those sessions are saved; they count toward no week).
  function nextStart(weekdays, from) {
    const d = (from && dateOf(from)) || new Date(new Date().toDateString()), wds = (weekdays || []).map(Number);
    for (let i = 1; i <= 7; i++) {
      const t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
      if (!wds.length || wds.includes(isoWeekday(t))) return ymd(t);
    }
    return ymd(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1));
  }
  const durationText = (du) => (du && du.n > 0 ? `${du.n} ${du.unit === 'meses' ? (du.n === 1 ? 'mes' : 'meses') : (du.n === 1 ? 'semana' : 'semanas')}` : '');
  // The plan's own weeks (week 1 starts on o.start) up to its end, asOf (replaced) or today —
  // the counting of the app's results panel and of the patient's progress, so both show the
  // same adherence. o: { start, end, perWeek, weekdays }; dates: finished sessions' 'YYYY-MM-DD'.
  // Planned = days per week, but the week in progress only counts the days already due (its
  // weekdays up to today) or done, so it never reads as missed halfway through. A week cut
  // short (plan replaced, or a month-long plan's last days) is marked partial.
  function planWeeks(o, dates, asOf, today) {
    const start = dateOf(o && o.start);
    if (!start) return [];
    const DAY = 864e5, t = asOf || today || new Date(new Date().toDateString()), nd = o.perWeek || 1, wds = (o.weekdays || []).map(Number);
    if (t < start) return [];
    const e = dateOf(o.end), last = e && e < t ? e : t;
    const n = Math.min(104, Math.floor(Math.round((last - start) / DAY) / 7) + 1);
    const weeks = Array.from({ length: n }, (_, w) => {
      const from = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7 * w);
      const to = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 6);
      return { n: w + 1, from, to, done: 0, planned: nd, dates: [], current: !asOf && t >= from && t <= to, partial: !!((asOf && asOf < to) || (e && e < to)) };
    });
    (dates || []).slice().sort().forEach((iso) => {
      const d = dateOf(iso), w = d ? Math.floor(Math.round((d - start) / DAY) / 7) : -1;
      if (weeks[w]) { weeks[w].done++; weeks[w].dates.push(iso); }
    });
    const cur = weeks.find((w) => w.current);
    if (cur) {
      let due = 0;
      if (wds.length) for (let d = new Date(cur.from); d <= t; d.setDate(d.getDate() + 1)) if (wds.includes(isoWeekday(d))) due++;
      cur.planned = Math.max(Math.min(due, nd), Math.min(cur.done, nd));
    }
    return weeks;
  }

  // Medals of the patient's page (doctor, 2026-11-07: "a medal system for rewarding them for
  // consistency"). Earned once, kept for good — across every plan of the patient:
  //   sessions   — finished workouts, any day (before a plan's start too)
  //   fullWeeks  — weeks of a plan with all its workouts done
  //   streak     — complete weeks in a row (best ever); the week in progress, or one cut short
  //                by a plan change, doesn't break it
  //   plansDone  — plans that reached their end with ≥ 80% of their workouts
  const MEDALS = [
    { id: 'primer', fam: 'constancia', tier: 'teal', mark: '1', metric: 'sessions', need: 1, title: 'Primer paso', how: 'Completa tu primer entrenamiento.' },
    { id: 'semana', fam: 'constancia', tier: 'teal', mark: 'check', metric: 'fullWeeks', need: 1, title: 'Semana completa', how: 'Completa todos los entrenamientos de una semana.' },
    { id: 'plan', fam: 'constancia', tier: 'teal', mark: 'star', metric: 'plansDone', need: 1, title: 'Plan cumplido', how: 'Concluye un plan con al menos el 80% de sus entrenamientos.' },
    ...[[2, 'bronce'], [4, 'plata'], [8, 'oro'], [12, 'platino']].map(([n, tier]) => ({ id: `racha${n}`, fam: 'racha', tier, mark: String(n), metric: 'streak', need: n,
      title: `Racha de ${n} semanas`, how: `Completa ${n} semanas seguidas con todos sus entrenamientos.` })),
    ...[[10, 'bronce'], [25, 'plata'], [50, 'oro'], [100, 'platino']].map(([n, tier]) => ({ id: `ses${n}`, fam: 'sesiones', tier, mark: String(n), metric: 'sessions', need: n,
      title: `${n} entrenamientos`, how: `Completa ${n} entrenamientos.` })),
  ];
  // h: { plans: [{ i, start, end, stop, perWeek, weekdays }], sessions: [{ date, plan }] } —
  // finished sessions only; plan = the plan's i. Returns the medals (earned: date or null),
  // the numbers behind them and the closest one still to earn.
  function medals(h, todayIso) {
    const t = (todayIso && dateOf(todayIso)) || new Date(new Date().toDateString());
    const sess = (h && h.sessions) || [];
    const all = sess.map((s) => s.date).filter((d) => dateOf(d)).sort();
    const plans = ((h && h.plans) || []).filter((p) => dateOf(p.start)).slice().sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : (a.i || 0) - (b.i || 0)));
    const weeks = [], plansDone = [];
    plans.forEach((p) => {
      const stop = dateOf(p.stop), asOf = stop && stop < t ? stop : null;
      const ws = planWeeks(p, sess.filter((s) => s.plan === p.i).map((s) => s.date), asOf, t);
      ws.forEach((w) => weeks.push({ ...w, nd: p.perWeek || 1 }));
      const e = dateOf(p.end);
      // Reached its end — or was replaced in its last week (the revaloración came a bit early).
      if (e && (asOf ? asOf >= new Date(e.getFullYear(), e.getMonth(), e.getDate() - 6) : t > e)) {
        const planned = ws.reduce((a, w) => a + w.planned, 0), done = ws.reduce((a, w) => a + Math.min(w.done, w.planned), 0);
        if (planned && done / planned >= 0.8) plansDone.push(ymd(asOf && asOf < e ? asOf : e));
      }
    });
    let run = 0, best = 0;
    const runAt = {}, full = [];
    weeks.forEach((w) => {
      if (w.done >= w.nd) {
        const at = w.dates[w.nd - 1];
        full.push(at); run++;
        if (run > best) { best = run; runAt[best] = at; }
      } else if (!w.current && !w.partial) run = 0;
    });
    const value = { sessions: all.length, fullWeeks: full.length, streak: best, plansDone: plansDone.length };
    const when = { sessions: (n) => all[n - 1], fullWeeks: () => full[0], streak: (n) => runAt[n], plansDone: () => plansDone.slice().sort()[0] };
    const list = MEDALS.map((m) => {
      const v = value[m.metric];
      return { ...m, value: Math.min(v, m.need), earned: v >= m.need ? when[m.metric](m.need) || null : null };
    });
    // The next one: closest to done (a streak counts from the current run).
    let next = null, nextR = -1;
    list.forEach((m) => {
      if (m.earned) return;
      const r = (m.metric === 'streak' ? run : m.value) / m.need;
      if (r > nextR) { next = m; nextR = r; }
    });
    return { list, next, stats: { sessions: all.length, streak: run, best, fullWeeks: full.length, plansDone: plansDone.length } };
  }
  // Rewards for keeping at it (doctor, 2026-11-17): a gift at the 1st, 3rd, 6th and 12th month.
  // A month runs from one AF visit to the next — that next visit (the
  // revaloración) renews the plan; patients come every ~35 days. A month COUNTS when it was
  // renewed (next visit within maxGap days) and ≥ minPct% of its workouts were done, or when
  // the team counted it by hand. Below the % it just doesn't count and the run goes on; with no
  // visit within maxGap days the run is broken and the count starts again. Each gift once per
  // patient, earned at the visit that closed its month and kept for good.
  // h: as medals(); visits: attended AF visits 'YYYY-MM-DD'; cfg: { gifts: [{ m, name }], minPct,
  // maxGap, granted: [a month's first visit 'YYYY-MM-DD'], delivered: { m: { at, by } } }.
  const REWARDS = { minPct: 85, maxGap: 45, gifts: [{ m: 1, name: 'Maleta deportiva', icon: 'maleta' }, { m: 3, name: 'Toalla deportiva', icon: 'toalla' }, { m: 6, name: 'Botella metálica para agua', icon: 'botella' }, { m: 12, name: 'Bocina', icon: 'bocina' }] };
  // Each gift's own drawing (doctor, 2026-11-17: "custom icons for each reward") — 24×24 lines
  // in currentColor, the icon travels with the gift when the order changes. A gift saved
  // without one gets it from its name; anything else, the gift box.
  const GIFT_ICONS = {
    maleta: { label: 'Maleta', d: '<path d="M8.5 9.2c0-2.6 1.6-4.2 3.5-4.2s3.5 1.6 3.5 4.2"/><rect x="2.5" y="9" width="19" height="10.5" rx="5.2"/><path d="M7.4 9.3v9.9M16.6 9.3v9.9"/><path d="M9.5 12.2h5"/>' },
    toalla: { label: 'Toalla', d: '<path d="M3.5 4.5h17"/><path d="M6.5 4.5V18h11V4.5"/><path d="M6.5 13h11M6.5 15.3h11"/><path d="M8.2 18v2.5M10.7 18v2.5M13.3 18v2.5M15.8 18v2.5"/>' },
    botella: { label: 'Botella', d: '<rect x="10" y="2" width="4" height="3" rx=".8"/><path d="M9.6 5h4.8l1.6 2.6V19a2.5 2.5 0 0 1-2.5 2.5h-3A2.5 2.5 0 0 1 8 19V7.6z"/><path d="M8 10.5h8M8 16.5h8"/>' },
    bocina: { label: 'Bocina', d: '<rect x="5.5" y="2.5" width="13" height="19" rx="3"/><circle cx="12" cy="14.6" r="3.6"/><circle cx="12" cy="14.6" r=".9"/><circle cx="12" cy="7.2" r="1.5"/>' },
    regalo: { label: 'Regalo', d: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>' },
  };
  const _n = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function giftIcon(g) {
    if (g && GIFT_ICONS[g.icon]) return g.icon;
    const n = _n(g && g.name);
    return /maleta|mochila|bolsa|backpack|bag/.test(n) ? 'maleta' : /toalla|towel/.test(n) ? 'toalla' : /botella|termo|cilindro|bottle|vaso/.test(n) ? 'botella'
      : /bocina|altavoz|speaker|audifono/.test(n) ? 'bocina' : 'regalo';
  }
  const giftSvg = (key, cls) => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(GIFT_ICONS[key] || GIFT_ICONS.regalo).d}</svg>`;
  function rewards(h, visits, cfg, todayIso) {
    const DAY = 864e5, t = (todayIso && dateOf(todayIso)) || new Date(new Date().toDateString());
    const c = { ...REWARDS, ...(cfg || {}) }, minPct = +c.minPct || REWARDS.minPct, maxGap = +c.maxGap || REWARDS.maxGap;
    const sess = (h && h.sessions) || [], weeks = [];
    ((h && h.plans) || []).filter((p) => dateOf(p.start)).forEach((p) => {
      const stop = dateOf(p.stop), asOf = stop && stop < t ? stop : null;
      planWeeks(p, sess.filter((s) => s.plan === p.i).map((s) => s.date), asOf, t)
        .forEach((w) => weeks.push({ from: w.from, planned: w.planned, done: Math.min(w.done, w.planned) }));
    });
    // Each plan week belongs to the month it starts in.
    const tally = (a, b) => {
      const ws = weeks.filter((w) => w.from >= a && w.from < b), planned = ws.reduce((x, w) => x + w.planned, 0), done = ws.reduce((x, w) => x + w.done, 0);
      return { planned, done, pct: planned ? Math.round((100 * done) / planned) : null };
    };
    const v = [...new Set((visits || []).filter((d) => dateOf(d) && dateOf(d) <= t))].sort();
    const gifts = (c.gifts || []).filter((g) => +g.m > 0 && g.name).map((g) => ({ m: +g.m, name: String(g.name), icon: giftIcon(g) })).sort((a, b) => a.m - b.m);
    const granted = new Set(c.granted || []), delivered = c.delivered || {}, earned = {};
    const months = [];
    let count = 0;
    v.forEach((iso, i) => {
      const a = dateOf(iso), b = i + 1 < v.length ? dateOf(v[i + 1]) : null, hand = granted.has(iso);
      if (!b) { // the month in progress — or overdue: no visit within maxGap days, the run is broken
        const late = Math.round((t - a) / DAY) > maxGap;
        if (late) count = 0;
        months.push({ from: iso, to: null, current: !late, late, granted: hand, due: ymd(new Date(a.getFullYear(), a.getMonth(), a.getDate() + maxGap)), ...tally(a, new Date(t.getTime() + DAY)) });
        return;
      }
      const r = tally(a, b), renewed = Math.round((b - a) / DAY) <= maxGap, counts = renewed && ((r.pct != null && r.pct >= minPct) || hand);
      if (!renewed) count = 0; else if (counts) count++;
      months.push({ from: iso, to: v[i + 1], renewed, counts, granted: hand, n: counts ? count : null, ...r });
      if (counts) gifts.forEach((g) => { if (g.m === count && !earned[g.m]) earned[g.m] = v[i + 1]; });
    });
    const list = gifts.map((g) => ({ ...g, earned: earned[g.m] || null, delivered: delivered[g.m] || delivered[String(g.m)] || null }));
    const cur = months.length && !months[months.length - 1].to ? months[months.length - 1] : null;
    return { months, count, list, next: list.find((g) => !g.earned) || null, current: cur && cur.current ? cur : null, late: !!(cur && cur.late), minPct, maxGap, last: v[v.length - 1] || null };
  }

  // Where today falls: { week, weeks, started, ended } (weeks null without an end date).
  function planProgress(plan, today) {
    const s = dateOf(plan && plan.start), t = today ? dateOf(today) : new Date(new Date().toDateString());
    if (!s) return null;
    const end = planEnd(plan), e = dateOf(end), day = 864e5;
    return {
      week: Math.floor(Math.round((t - s) / day) / 7) + 1,
      weeks: e ? Math.ceil((Math.round((e - s) / day) + 1) / 7) : null,
      started: t >= s, ended: !!e && t > e, end,
    };
  }

  window.AF = { MUSCLES, EQUIP, PLACES, LEVELS, CATS, FOCUS, TEMPLATES, load, get, img, timed, prescribe, propose, alternatives, doseText, youtubeId, slotMatch,
    WEEKDAYS, ymd, dateOf, isoWeekday, planEnd, durationText, planProgress, nextStart, planWeeks, MEDALS, medals, REWARDS, rewards, GIFT_ICONS, giftIcon, giftSvg, planSecs, workoutTime };
})();
