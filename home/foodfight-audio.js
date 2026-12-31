/* 风知道 sound: original chiptune music and effects made in the browser with Web Audio (no files, nothing copied).
   iPhone only plays sound after a tap, so SOUND.unlock() is called from a button press. */
(function () {
  'use strict';
  var S = {}, ac = null, master = null, musicGain = null, loopTimer = null, nextBar = 0, bar = 0, playing = false;
  var KEY = 'hanzi.ffmute';
  S.muted = function () { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
  S.setMuted = function (m) {
    try { localStorage.setItem(KEY, m ? '1' : '0'); } catch (e) {}
    if (master) master.gain.setTargetAtTime(m ? 0 : 0.8, ac.currentTime, 0.02);
  };
  S.unlock = function () {
    if (!ac) {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      ac = new AC(); master = ac.createGain(); master.gain.value = S.muted() ? 0 : 0.8; master.connect(ac.destination);
      musicGain = ac.createGain(); musicGain.gain.value = 0.22; musicGain.connect(master);
    }
    if (ac.state === 'suspended') ac.resume();
    return true;
  };

  function hz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
  function tone(type, n, t, dur, vol, dest, slideTo) {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(hz(n), t);
    if (slideTo != null) o.frequency.exponentialRampToValueAtTime(hz(slideTo), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + dur + 0.02);
  }
  var noiseBuf = null;
  function noise(t, dur, vol, hp, dest) {
    if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate); var d = noiseBuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    var s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noiseBuf; f.type = 'highpass'; f.frequency.value = hp || 1000;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest || master); s.start(t); s.stop(t + dur + 0.02);
  }

  /* Battle theme: an original 8-bar loop in A minor, 150 bpm. Each bar: 8 eighth notes (0 = rest). */
  var BPM = 150, E = 60 / BPM / 2;
  var LEAD = [
    [69, 0, 72, 74, 76, 0, 74, 72], [71, 0, 67, 69, 71, 72, 71, 67],
    [69, 0, 72, 74, 76, 79, 77, 76], [74, 0, 0, 72, 74, 0, 0, 0],
    [76, 0, 77, 76, 74, 0, 72, 74], [76, 0, 72, 0, 69, 0, 72, 74],
    [77, 76, 74, 72, 71, 72, 74, 71], [69, 0, 0, 0, 64, 0, 68, 0]];
  var BASS = [[45, 57], [43, 55], [41, 53], [43, 55], [45, 57], [41, 53], [38, 50], [40, 52]];
  function scheduleBar(t, b) {
    var lead = LEAD[b % 8], bass = BASS[b % 8];
    for (var i = 0; i < 8; i++) {
      if (lead[i]) tone('square', lead[i], t + i * E, E * 0.9, 0.18, musicGain);
      tone('triangle', bass[i % 2], t + i * E, E * 0.85, 0.5, musicGain);
      if (i % 4 === 0) tone('sine', 36, t + i * E, 0.12, 0.6, musicGain, 24);      // kick
      if (i % 4 === 2) noise(t + i * E, 0.09, 0.35, 1800, musicGain);              // snare
      noise(t + i * E + E / 2, 0.03, 0.08, 7000, musicGain);                       // hat
    }
  }
  function pump() {
    if (!playing) return;
    while (nextBar < ac.currentTime + 0.6) { scheduleBar(nextBar, bar++); nextBar += E * 8; }
    loopTimer = setTimeout(pump, 150);
  }
  S.music = function (on) {
    if (!ac) return;
    if (on && !playing) { playing = true; bar = 0; nextBar = ac.currentTime + 0.1; musicGain.gain.setValueAtTime(0.22, ac.currentTime); pump(); }
    if (!on && playing) { playing = false; clearTimeout(loopTimer); musicGain.gain.setTargetAtTime(0.0001, ac.currentTime, 0.05);
      setTimeout(function () { if (!playing && musicGain) musicGain.gain.value = 0.22; }, 400); }
  };

  /* Effects */
  S.sfx = function (name) {
    if (!ac || S.muted()) return;
    var t = ac.currentTime + 0.01;
    switch (name) {
      case 'stroke': tone('square', 84, t, 0.04, 0.06); break;
      case 'miss': tone('square', 50, t, 0.12, 0.12, null, 45); break;
      case 'hit': tone('square', 76, t, 0.08, 0.2, null, 64); noise(t, 0.15, 0.4, 600); break;
      case 'crit': [72, 76, 79, 84].forEach(function (n, i) { tone('square', n, t + i * 0.05, 0.08, 0.18); }); noise(t + 0.2, 0.25, 0.5, 400); break;
      case 'hurt': noise(t, 0.3, 0.6, 300); tone('sawtooth', 52, t, 0.25, 0.15, null, 40); break;
      case 'block': tone('triangle', 88, t, 0.12, 0.35); tone('square', 95, t + 0.06, 0.15, 0.12); break;
      case 'alert': tone('square', 81, t, 0.07, 0.15); tone('square', 81, t + 0.12, 0.07, 0.15); break;
      case 'select': tone('square', 79, t, 0.05, 0.12); break;
      case 'win': [72, 76, 79, 84, 0, 79, 84].forEach(function (n, i) { if (n) tone('square', n, t + i * 0.12, 0.14, 0.2); tone('triangle', n ? n - 24 : 60, t + i * 0.12, 0.12, 0.3); }); break;
      case 'lose': [69, 68, 67, 66, 64].forEach(function (n, i) { tone('triangle', n, t + i * 0.18, 0.2, 0.35); }); break;
      case 'appear': tone('square', 60, t, 0.35, 0.15, null, 84); noise(t + 0.3, 0.2, 0.3, 900); break;
    }
  };
  window.SOUND = S;
})();
