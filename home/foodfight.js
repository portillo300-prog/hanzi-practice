/* Food Fight (the same food creatures as Dad's app 风知道): write your words from memory to help your food buddy win.
   Kid version: no timers, two tries per word, simplified or traditional both count, any size and stroke order.
   Words come from her lessons (one or two characters). Win a battle and the rival joins your Food Friends.
   Save keys: hanzi.ffdex, hanzi.ffpartner, hanzi.ffwins. Uses hw.js (handwriting check), creatures.js, foodfight-audio.js. */
(window.HANZI_MODS = window.HANZI_MODS || []).push(function (A) {
  'use strict';
  if (!window.CREATURES || !window.HW) return;
  var app = A.app, store = A.store, esc = A.esc, CR = window.CREATURES, SND = window.SOUND;
  var timers = [], writers = [], G = null, lessonPick = 'all';

  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function clearAll() { timers.forEach(clearTimeout); timers = []; writers.forEach(function (w) { try { w.cancelQuiz(); } catch (e) {} }); writers = []; }
  function snd(n) { if (SND) SND.sfx(n); }
  function T() { return A.script() === 't'; }
  function nm(o) { return T() ? o.t : o.s; }
  function dex() { var d = store.get('ffdex', ['xlb']); if (d.indexOf('xlb') < 0) d.unshift('xlb'); return d; }
  function $(id) { return document.getElementById(id); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function pyMarks(py) {
    var M = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', v: 'ǖǘǚǜ' };
    return String(py || '').split(' ').map(function (s) {
      var m = /^([a-zü:]+?)([1-5])$/i.exec(s); if (!m) return s;
      var b = m[1].replace('u:', 'v').replace('ü', 'v'), t = +m[2]; if (t === 5) return b.replace('v', 'ü');
      var k = b.indexOf('a') >= 0 ? 'a' : b.indexOf('e') >= 0 ? 'e' : b.indexOf('ou') >= 0 ? 'o' : (function () { for (var i = b.length - 1; i >= 0; i--) if ('iouv'.indexOf(b[i]) >= 0) return b[i]; return ''; })();
      return k ? b.replace(k, M[k][t - 1]).replace('v', 'ü') : b;
    }).join(' ');
  }
  function plainEn(en) { return String(en || '').split(/[;(]/)[0].trim(); }

  /* her words: lesson words of one or two characters, plus lesson characters, only ones the app can check */
  function wordsFor(pick) {
    var out = [], seen = {};
    A.lessons.forEach(function (L) {
      if (pick !== 'all' && L.id !== pick) return;
      (L.words || []).concat(L.characters || []).forEach(function (w) {
        var s = w.s, t = w.t || w.s;
        if (!s || Array.from(s).length > 2 || seen[s]) return;
        if (!Array.from(s).every(function (c, i) { return window.STROKES[c] || window.STROKES[Array.from(t)[i]]; })) return;
        seen[s] = 1; out.push({ s: s, t: t, py: w.py, en: plainEn(w.en) });
      });
    });
    return out;
  }

  var INTRO = {
    chuan: 'A sizzling lamb skewer hops onto the grill!',
    bao: 'A big grumpy steamed bun rolls off its steamer!',
    hulu: 'A sparkly stick of candied hawthorns bounces in!',
    yue: 'Old Master Mooncake lifts his lantern!',
    youtiao: 'A golden fried dough stick flexes its muscles!',
    doujiang: 'A smiley bowl of soy milk floats over!',
    huoguo: 'A bubbly hotpot stomps in, spicy side first!'
  };

  A.registerGame({ id: 'food', name: 'Food Fight', icon: '🥟', tag: 'Write your words to win food friends!', order: 12, earnText: 'earn up to ⭐ 20' }, function (p) {
    if (p[0] === 'play') return start();
    if (p[0] === 'friends') return friends(p[1]);
    intro();
  });
  A.onLeave && A.onLeave(function () { clearAll(); if (SND) SND.music(false); });

  function top(back) {
    return '<div class="topbar"><button class="btn" data-go="' + back + '">‹ ' + (back === '#/games' ? 'Games' : 'Back') + '</button><span class="tools">' + A.scriptToggle() + '</span>' + A.walletPill() + '</div>';
  }
  function intro() {
    clearAll();
    var d = dex();
    app.innerHTML = '<div class="screen">' + top('#/games') +
      '<div class="hero small"><div class="bigemoji">🥟</div><h1 class="gh">Food Fight</h1>' +
      '<p class="shophint">Write your Chinese words from memory to help your food buddy win. No rush, take your time! Win, and the other food joins your friends.</p></div>' +
      '<div class="ff-pick"><b>Which words?</b><div class="ff-lessons">' +
        '<button class="ff-l on" data-l="all">All my words</button>' +
        A.lessons.map(function (L) { return '<button class="ff-l" data-l="' + esc(L.id) + '">Lesson ' + esc(String(L.number)) + '</button>'; }).join('') +
      '</div></div>' +
      '<div class="ff-cta"><button class="btn big" id="ffgo">▶ Start the fight</button><button class="btn" data-go="#/g/food/friends">🍱 My food friends (' + d.length + '/' + CR.list.length + ')</button></div>' +
      '</div>';
    app.querySelectorAll('.ff-l').forEach(function (b) {
      b.onclick = function () { app.querySelectorAll('.ff-l').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); lessonPick = b.getAttribute('data-l'); };
    });
    $('ffgo').onclick = function () { A.go('#/g/food/play'); };
    A.bindTop(intro);
  }

  function friends(openId) {
    clearAll();
    var have = dex(), partner = store.get('ffpartner', 'xlb');
    app.innerHTML = '<div class="screen ff">' + top('#/g/food') +
      '<h1 class="gh" style="text-align:center">🍱 My food friends · ' + have.length + ' / ' + CR.list.length + '</h1>' +
      '<p class="shophint">Tap a friend to read about it and pick your fighting buddy.</p>' +
      '<div class="dexgrid">' + CR.list.map(function (c) {
        var got = have.indexOf(c.id) >= 0;
        return '<button class="dexcard' + (got ? '' : ' locked') + (c.id === partner ? ' partner' : '') + '" data-dex="' + c.id + '"><img alt="" src="' + c.front + '">' +
          '<span class="zh">' + (got ? esc(nm(c.food)) : '？？') + '</span><span class="en">' + (got ? esc(c.food.en) : 'Win a fight to meet it') + '</span>' +
          (c.id === partner ? '<span class="badge">buddy</span>' : '') + '</button>';
      }).join('') + '</div><div id="ffinfo"></div></div>';
    function info(id) {
      var c = CR.byId(id), got = have.indexOf(id) >= 0, box = $('ffinfo');
      if (!got) { box.innerHTML = '<div class="card dexinfo"><p>You haven\'t met this food yet. Win a fight and it might join you!</p></div>'; return; }
      box.innerHTML = '<div class="card dexinfo"><img alt="" src="' + c.front + '"><div>' +
        '<div style="font-size:26px">' + esc(nm(c.food)) + ' <span style="font-size:15px;color:#6b6156">' + esc(c.food.py) + ' · ' + esc(c.food.en) + '</span></div>' +
        '<p style="margin:6px 0">Its name is <b>' + esc(nm(c)) + '</b>. Its special move: <b>' + esc(nm(c.move)) + '</b> (' + esc(c.move.en) + ').</p>' +
        '<p style="margin:6px 0">' + esc(c.fact.replace(/ In Chapter 1[^.]*\./, '')) + '</p>' +
        '<button class="btn" id="ffmk">' + (id === partner ? '✓ My buddy' : 'Make my buddy') + '</button></div></div>';
      $('ffmk').onclick = function () { store.set('ffpartner', id); A.toast && A.toast(nm(c) + ' is your buddy now!'); friends(id); };
    }
    app.querySelectorAll('[data-dex]').forEach(function (b) { b.onclick = function () { info(b.getAttribute('data-dex')); }; });
    if (openId) info(openId);
    A.bindTop(function () { friends(openId); });
  }

  function start() {
    clearAll();
    var words = wordsFor(lessonPick); if (words.length < 4) words = wordsFor('all');
    var P = CR.byId(store.get('ffpartner', 'xlb')) || CR.byId('xlb'); if (dex().indexOf(P.id) < 0) P = CR.byId('xlb');
    var d = dex(), rid = CR.rivals.filter(function (id) { return d.indexOf(id) < 0; })[0], re = !rid;
    if (!rid) rid = CR.rivals[Math.floor(Math.random() * CR.rivals.length)];
    var F = CR.byId(rid), wins = store.get('ffwins', 0) || 0, flv = 2 + Math.min(8, wins);
    G = { me: 40, meMax: 40, foe: 50 + flv * 5, foeMax: 50 + flv * 5, F: F, P: P, combo: 0, turn: 0, words: words, queue: shuffle(words), busy: true };
    var muted = SND && SND.muted();
    app.innerHTML = '<div class="screen ff">' + top('#/g/food') +
      '<div class="shell"><div class="bezel"><div class="lbl"><span><i class="led"></i>FOOD FIGHT · 美食大战</span><button id="ffmute">' + (muted ? '🔇' : '🔊') + '</button></div>' +
        '<div class="lcd"><div class="arena"><div class="plat foe"></div><div class="plat me"></div>' +
          '<div class="hpbox foe"><b>' + esc(nm(F)) + '</b> <span class="lv">Lv.' + flv + '</span><div class="hpbar"><i id="hpFoe" style="width:100%"></i></div></div>' +
          '<div class="fighter foe" id="foe"><img alt="" src="' + F.front + '"></div>' +
          '<div class="fighter me" id="me"><img alt="" src="' + P.back + '"></div>' +
          '<div class="hpbox me"><b>' + esc(nm(P)) + '</b> <span class="lv">Lv.' + (3 + Math.min(9, wins)) + '</span><div class="hpbar"><i id="hpMe" style="width:100%"></i></div><div class="hpnum" id="hpMeN"></div></div>' +
        '</div><div class="dlg" id="dlg"></div></div></div>' +
        '<div class="pad" id="pad"></div>' +
        '<div class="meta"><span id="combo">combo ×0</span><span>no rush · 简 or 繁 both OK</span></div>' +
      '</div></div>';
    $('ffmute').onclick = function () { if (!SND) return; SND.unlock(); var m = !SND.muted(); SND.setMuted(m); this.textContent = m ? '🔇' : '🔊'; if (!m && G.started) SND.music(true); };
    hp();
    say('<span class="big">' + esc(nm(F.food)) + (re ? ' (again!)' : '') + '</span><br>' + INTRO[F.id] + '<br><span class="small">Help ' + esc(nm(P)) + ' by writing your words. Win, and ' + esc(nm(F)) + ' becomes your friend!</span><button class="start" id="ffstart">▶ Go!</button>');
    $('ffstart').onclick = function () { if (SND) { SND.unlock(); SND.sfx('appear'); SND.music(true); } G.started = true; this.remove(); later(next, 500); };
    A.bindTop(function () { if (G && G.word && !G.busy) ask(G.word); });
  }
  function say(h) { var d = $('dlg'); if (d) d.innerHTML = h; }
  function bar(el, f) { if (!el) return; f = Math.max(0, f); el.style.width = f * 100 + '%'; el.className = f < 0.25 ? 'low' : f < 0.5 ? 'mid' : ''; }
  function hp() { bar($('hpFoe'), G.foe / G.foeMax); bar($('hpMe'), G.me / G.meMax); var n = $('hpMeN'); if (n) n.textContent = Math.max(0, G.me) + '/' + G.meMax; var c = $('combo'); if (c) c.textContent = 'combo ×' + G.combo; }
  function anim(id, cls) { var el = $(id); if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); later(function () { el.classList.remove(cls); }, 500); }
  function dmg(c) { return c <= 1 ? 5 : c === 2 ? 10 : 20; }

  function next() {
    if (G.foe <= 0) return win(); if (G.me <= 0) return lose();
    if (!G.queue.length) G.queue = shuffle(G.words);
    G.word = G.queue.shift(); G.turn++; ask(G.word);
  }
  function ask(w) {
    clearAll(); G.busy = false;
    var chars = Array.from(T() ? w.t : w.s), S = Array.from(w.s), Tt = Array.from(w.t);
    say('<div class="clue">✏️ Write: ' + esc(w.en) + '</div><div class="clue-en">' + esc(pyMarks(w.py)) + ' <button class="ffhear" id="ffhear">🔊</button></div>' +
      '<div class="clue-meta">' + chars.length + ' character' + (chars.length > 1 ? 's' : '') + ' · write it any way you like, then tap ✓ Check</div>');
    $('ffhear').onclick = function () { if (A.say) A.say(w, true); };
    var pad = $('pad'); pad.innerHTML = '';
    var row = document.createElement('div'); row.className = 'wrow n' + chars.length; pad.appendChild(row);
    var pads = chars.map(function () { var b = document.createElement('div'); b.className = 'wbox'; row.appendChild(b); return { box: b, p: HW.pad(b, function () { snd('stroke'); b.classList.remove('bad'); }) }; });
    var ctl = document.createElement('div'); ctl.className = 'wctl';
    ctl.innerHTML = '<button class="wclear" id="wclear">↺ Clear</button><button class="wcheck" id="wcheck">✓ Check</button>';
    pad.appendChild(ctl);
    var tries = 0;
    $('wclear').onclick = function () { pads.forEach(function (q) { q.p.clear(); q.box.classList.remove('bad'); }); };
    $('wcheck').onclick = function () {
      if (G.busy) return;
      if (pads.some(function (q) { return !q.p.strokes().length; })) { snd('miss'); return; }
      var bad = [];
      pads.forEach(function (q, i) { var ok = HW.check(q.p.strokes(), [S[i], Tt[i]], { maxD: 0.15, topN: 4 }).ok; q.box.classList.toggle('bad', !ok); if (!ok) bad.push(i); });
      if (!bad.length) { G.busy = true; pads.forEach(function (q) { q.box.classList.add('done'); }); return hit(w); }
      tries++; snd('miss');
      if (tries >= 2) { G.busy = true; return miss(w); }
      say('<div class="clue">Almost! Try once more.</div><div class="clue-en">' + esc(w.en) + ' · ' + esc(pyMarks(w.py)) + '</div><div class="clue-meta">The red box doesn\'t look right yet. Clear it and write it again.</div>');
    };
  }
  function hit(w) {
    G.combo++; var d = dmg(G.combo); anim('me', 'lunge-me');
    later(function () { G.foe -= d; anim('foe', 'flash'); hp(); snd(d >= 20 ? 'crit' : 'hit'); }, 180);
    if (A.say) try { A.say(w, false, true); } catch (e) {}
    say('<span class="big">' + esc(T() ? w.t : w.s) + ' ✓</span><br>' + (G.combo >= 3 ? 'Combo ×' + G.combo + '! ' : 'Yes! ') + esc(nm(G.P)) + ' uses ' + esc(nm(G.P.move)) + ' for ' + d + '!');
    later(function () { if (G.foe <= 0) return win(); if (G.turn % 3 === 0) foeTurn(); else next(); }, 1900);
  }
  function miss(w) {
    G.combo = 0; hp(); G.queue.push(w);
    var z = T() ? w.t : w.s, pad = $('pad'); pad.innerHTML = '';
    var row = document.createElement('div'); row.className = 'wrow n' + Array.from(z).length; pad.appendChild(row);
    Array.from(z).forEach(function (ch) {
      var b = document.createElement('div'); b.className = 'wbox'; row.appendChild(b);
      if (window.HanziWriter && window.STROKES[ch]) {
        var wr = HanziWriter.create(b, ch, { width: b.clientWidth || 150, height: b.clientWidth || 150, padding: 10, strokeColor: '#1d2340', showOutline: true, strokeAnimationSpeed: 1.2, delayBetweenStrokes: 150,
          charDataLoader: function (c, done) { done(window.STROKES[c]); } });
        writers.push(wr); wr.animateCharacter();
      } else b.textContent = ch;
    });
    if (A.say) try { A.say(w, false, true); } catch (e) {}
    say('<span class="big">It\'s ' + esc(z) + '</span><br>' + esc(pyMarks(w.py)) + ' · ' + esc(w.en) + '. Watch how it\'s written. It will come back later!');
    later(foeTurn, 3200);
  }
  function foeTurn() {
    clearAll(); G.busy = true;
    var w = G.words[Math.floor(Math.random() * G.words.length)];
    var opts = shuffle([w].concat(shuffle(G.words.filter(function (x) { return x !== w && x.en !== w.en; })).slice(0, 2)));
    var z = T() ? w.t : w.s;
    snd('alert'); anim('foe', 'lunge-foe'); $('pad').innerHTML = '';
    say('<span class="big">' + esc(nm(G.F)) + ' attacks!</span> Block it: what does <b>' + esc(z) + '</b> mean?<div class="opts">' +
      opts.map(function (o, i) { return '<button data-k="' + i + '">' + esc(o.en) + '</button>'; }).join('') + '</div>');
    $('dlg').querySelectorAll('[data-k]').forEach(function (b) {
      b.onclick = function () {
        var ok = opts[+b.getAttribute('data-k')] === w;
        if (ok) { snd('block'); say('<span class="big">Blocked! 🛡</span> ' + esc(z) + ' = ' + esc(w.en)); }
        else { G.me -= 8; anim('me', 'shake'); hp(); snd('hurt'); say('<span class="big">Ouch!</span> ' + esc(z) + ' means ' + esc(w.en) + '.'); }
        later(next, 1800);
      };
    });
  }
  function win() {
    clearAll(); $('pad').innerHTML = '';
    if (SND) { SND.music(false); SND.sfx('win'); }
    var d = dex(), isNew = d.indexOf(G.F.id) < 0; if (isNew) { d.push(G.F.id); store.set('ffdex', d); }
    store.set('ffwins', (store.get('ffwins', 0) || 0) + 1);
    if (A.earn) A.earn(isNew ? 20 : 10);
    say('<span class="big">You won! 🎉</span><br>' + (isNew ? '<img class="caught" alt="" src="' + G.F.front + '">' + esc(nm(G.F.food)) + ' is your new food friend! ' + d.length + ' / ' + CR.list.length : esc(nm(G.F)) + ' says good game!') +
      '<div class="opts"><button id="ffagain">Fight again</button><button id="fffr">🍱 My food friends</button></div>');
    $('ffagain').onclick = function () { start(); }; $('fffr').onclick = function () { A.go('#/g/food/friends'); };
  }
  function lose() {
    clearAll(); $('pad').innerHTML = '';
    if (SND) { SND.music(false); SND.sfx('lose'); }
    say('<span class="big">Nice try!</span><br>' + esc(nm(G.P)) + ' needs a little rest. Practice your words and fight again!<div class="opts"><button id="ffagain">Try again</button><button id="ffback">Back</button></div>');
    $('ffagain').onclick = function () { start(); }; $('ffback').onclick = function () { A.go('#/g/food'); };
  }
});
