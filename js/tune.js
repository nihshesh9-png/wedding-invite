// An original, gentle shehnai-style tune made in the browser (no recorded audio).
// Raag Yaman flavour over a soft tanpura drone. Starts on the guest's tap; Tune.toggle() mutes.
window.Tune = (() => {
  const SA = 293.66;                       // Sa = D4
  const SW = { S: 0, R: 2, G: 4, M: 6, P: 7, D: 9, N: 11 };
  const hz = n => { // "N," lower octave, "S'" upper octave
    const st = SW[n[0]] + (n.includes("'") ? 12 : 0) - (n.includes(",") ? 12 : 0);
    return SA * Math.pow(2, st / 12);
  };
  const BEAT = 60 / 66;
  // [swara, beats]; "-" is a rest. Written for this invitation.
  const SONG = [
    ["N,", 1], ["R", 1], ["G", 2], ["R", 1], ["S", 3],
    ["G", 1], ["M", 1], ["P", 2], ["M", 1], ["G", 1], ["R", 2],
    ["P", 1], ["D", 1], ["N", 1], ["S'", 2], ["N", 1], ["D", 1], ["P", 1],
    ["M", 1], ["G", 1], ["R", 1], ["S", 1], ["N,", 2], ["S", 2], ["-", 2],
    ["G", 1], ["P", 1], ["D", 2], ["P", 1], ["M", 1], ["G", 2],
    ["R", 1], ["G", 1], ["M", 1], ["P", 1], ["G", 2], ["R", 2],
    ["N,", 1], ["R", 1], ["S", 4], ["-", 2]
  ];
  let ctx, out, master, timer, on = false, started = false, i = 0, next = 0, droneNext = 0;

  const reverb = () => {
    const len = ctx.sampleRate * 2.4, b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let k = 0; k < len; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, 3); }
    const cv = ctx.createConvolver(); cv.buffer = b; return cv;
  };

  // reedy lead voice with vibrato and a soft glide from the previous note
  let lastF = hz("S");
  const reed = (f, t, dur) => {
    const g = ctx.createGain(), bp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter();
    bp.type = "peaking"; bp.frequency.value = 1300; bp.Q.value = 1.2; bp.gain.value = 8;
    lp.type = "lowpass"; lp.frequency.value = 2600;
    const vib = ctx.createOscillator(), vg = ctx.createGain();
    vib.frequency.value = 5.2; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * 0.006, t + Math.min(dur, 0.6));
    vib.connect(vg);
    [0, 4].forEach(cents => {
      const o = ctx.createOscillator(); o.type = "sawtooth";
      o.frequency.setValueAtTime(lastF, t); o.frequency.setTargetAtTime(f, t, 0.05);
      o.detune.value = cents; vg.connect(o.frequency); o.connect(bp);
      o.start(t); o.stop(t + dur + 0.4);
    });
    vib.start(t); vib.stop(t + dur + 0.4);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.09);
    g.gain.setValueAtTime(0.08, t + Math.max(0.1, dur - 0.12));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.3);
    bp.connect(lp).connect(g).connect(out);
    lastF = f;
  };

  // tanpura-like pluck
  const pluck = (f, t) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = "triangle"; o.frequency.value = f; lp.type = "lowpass"; lp.frequency.value = 1400;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
    o.connect(lp).connect(g).connect(out); o.start(t); o.stop(t + 3.3);
  };
  const DRONE = [hz("P,"), hz("S"), hz("S"), hz("S") / 2];

  const tick = () => {
    const ahead = ctx.currentTime + 1.2;
    while (droneNext < ahead) {
      DRONE.forEach((f, k) => pluck(f, droneNext + k * 0.8));
      droneNext += DRONE.length * 0.8;
    }
    while (next < ahead) {
      const [n, b] = SONG[i], dur = b * BEAT;
      if (n !== "-") reed(hz(n), next, dur);
      next += dur; i = (i + 1) % SONG.length;
    }
  };

  const start = () => {
    if (started) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx = new AC(); started = on = true;
      master = ctx.createGain(); master.gain.value = 0.0001;
      out = ctx.createGain(); const rv = reverb(), wet = ctx.createGain(); wet.gain.value = 0.35;
      out.connect(master); out.connect(rv).connect(wet).connect(master); master.connect(ctx.destination);
      ctx.resume();
      master.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 4);
      next = ctx.currentTime + 1.2; droneNext = ctx.currentTime + 0.2;
      tick(); timer = setInterval(tick, 250);
      document.addEventListener("visibilitychange", () => {
        if (!on) return; document.hidden ? ctx.suspend() : ctx.resume();
      });
    } catch (e) { started = false; }
  };

  const toggle = () => {
    if (!started) { start(); return on; }
    on = !on;
    on ? ctx.resume() : ctx.suspend();
    return on;
  };

  return { start, toggle, isOn: () => on };
})();
