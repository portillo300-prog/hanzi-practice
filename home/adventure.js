/* Adventures: walk around a small world, talk to people, write characters to solve problems.
   Tap the ground to walk; tap a person or a ✨ thing to go there. Level 5 (云云的生日) lives in this file;
   every other level is its own file (adventure-l6.js ...) that registers window.ADV_LEVELS.<id> = function (G) {...}; the list is ADV.levels.
   Saves at the start of every stage (adv.l5 / adv.l6 = { stage, finished, ... }). No fail states: a wrong try just says "Look again!". */
(window.HANZI_MODS = window.HANZI_MODS || []).push(function (A) {
  'use strict';
  var D = window.ADV; if (!D) return;
  var FX = A.FX, $ = A.$, app = A.app, STROKES = window.STROKES || {};
  var W = 1000, H = 620, IMG = 'adv/img/', AUD = 'adv/audio/';

  function T(o) { return A.script() === 't' ? (o.t || o.s) : o.s; }
  function wait(ms) { return new Promise(function (r) { A.later(r, ms); }); }
  function img(n) { return IMG + n + '.png'; }
  function load(id) { return A.store.get('adv.' + id, null) || { stage: 1, finished: false, toy: 'car', plays: 0 }; }
  function level(id) { return D.levels.filter(function (l) { return l.id === id; })[0]; }

  A.registerGame({ id: 'adventure', name: 'Adventures', icon: '🗺️', tag: 'Walk, talk and write in a story!', order: 5, earnText: 'earn up to ⭐ 60 each' }, function (p) {
    if (p[0] && level(p[0])) return play(level(p[0]), p[1] === 'new');
    menu();
  });

  /* ---------------- menu ---------------- */
  function menu() {
    app.innerHTML =
      '<div class="screen adv-menu"><div class="topbar"><button class="btn" data-go="#/games">‹ Games</button>' + A.walletPill() + '</div>' +
      '<div class="hero small"><div class="bigemoji">🗺️</div><h1 class="gh">Adventures</h1>' +
      '<p class="shophint">Walk around, talk to people, and write characters to help them!</p></div><div class="adv-levels">' +
      D.levels.map(function (l) {
        var s = load(l.id), started = s.stage > 1 && !s.finished;
        return '<div class="adv-card"><img class="adv-card-pic" src="' + img(l.pic) + '" alt="">' +
          '<div class="adv-card-txt"><div class="adv-card-zh">' + A.row(T(l)) + '</div>' +
          '<div class="adv-card-py">' + A.pinyinHTML(l.py, null, 'sm') + '</div>' +
          '<div class="adv-card-en">Lesson ' + l.lesson + ' · ' + l.en + (s.finished ? ' · ⭐ done!' : '') + '</div>' +
          '<div class="adv-card-go"><button class="btn primary" data-play="' + l.id + (s.finished ? '/new' : '') + '">▶ ' + (started ? 'Continue (part ' + s.stage + ' of 4)' : s.finished ? 'Play again' : 'Start') + '</button>' +
          (started ? '<button class="btn" data-play="' + l.id + '/new">Start over</button>' : '') + '</div></div></div>';
      }).join('') + '</div><p class="adv-more">More lessons are coming!</p></div>';
    Array.prototype.forEach.call(app.querySelectorAll('[data-play]'), function (b) { b.onclick = function () { FX.pop(); A.go('#/g/adventure/' + b.getAttribute('data-play')); }; });
  }

  /* ---------------- play ---------------- */
  function play(lv, fresh) {
    var st = load(lv.id);
    function save(s) { A.store.set('adv.' + lv.id, s); }
    if (fresh) { st.stage = 1; st.finished = false; save(st); }
    var alive = true, busy = false, ents = {}, hero, goals = [], heroAnim = null, writer = null, carry = null, onWalk = null;
    var bounds = { x0: 40, x1: W - 40, y0: 345, y1: H - 12 }, speed = 0.24;   // a level may change these (rooms, bigger people)

    app.innerHTML =
      '<div class="adv" id="adv">' +
      '<div class="adv-top"><button class="btn" id="advquit">✕</button><div class="adv-goal" id="advgoal"></div><div class="adv-bag" id="advbag"></div>' + A.soundBtn() + '</div>' +
      '<div class="adv-vp" id="advvp"><div class="adv-stage" id="advstage">' +
      '<div class="adv-sky"></div><div class="adv-walk"></div><div class="adv-path"></div><div class="adv-room" id="advroom" hidden></div></div></div>' +
      '<div class="adv-talk" id="advtalk" hidden></div>' +
      '<div class="adv-modal" id="advmodal" hidden></div></div>';
    A.bindTop(function () {});
    var stage = $('advstage'), vp = $('advvp');
    $('advquit').onclick = function () { A.go('#/g/adventure'); };
    A.onLeave(function () { alive = false; stopWriter(); if (heroAnim) cancelAnimationFrame(heroAnim); window.removeEventListener('resize', fit); });
    var scale = 1;
    function fit() {
      var w = vp.clientWidth, h = vp.clientHeight;
      scale = Math.min(w / W, h / H);
      stage.style.transform = 'translate(' + ((w - W * scale) / 2) + 'px,' + ((h - H * scale) / 2) + 'px) scale(' + scale + ')';
    }
    window.addEventListener('resize', fit); fit();

    // preload every picture so walking frames never flash
    ['walk_1', 'walk_2', 'walk_3', 'walk_4', 'walk_5', 'walk_6', 'walk_7', 'front_1', 'front_2', 'front_3', 'front_4', 'back_1', 'back_2', 'back_3', 'back_4',
     'hero_stand', 'hero_wave', 'hero_cheer', 'hero_think', 'hero_jump', 'hero_wow', 'hero_star', 'hero_point', 'hero_magnify'].forEach(function (n) { var i = new Image(); i.src = img(n); });

    /* ---------- world entities ---------- */
    function depth(y) { return 0.86 + 0.26 * Math.max(0, Math.min(1, (y - 330) / 270)); }
    function ent(id, o) {
      var e = { id: id, x: o.x, y: o.y, h: o.h, flip: !!o.flip, flat: !!o.flat, tap: o.tap || null };
      var el = document.createElement('div'); el.className = 'adv-ent' + (o.cls ? ' ' + o.cls : ''); el.setAttribute('data-id', id);
      el.innerHTML = '<img draggable="false" alt="" src="' + img(o.img) + '" style="height:' + o.h + 'px">' + (o.extra || '');
      e.el = el; e.im = el.firstChild; stage.appendChild(el); ents[id] = e; place(e); return e;
    }
    function place(e) {
      var d = e.flat ? 1 : depth(e.y);
      e.el.style.transform = 'translate(' + e.x + 'px,' + e.y + 'px) scale(' + (e.flip ? -d : d) + ',' + d + ')';
      e.el.style.zIndex = Math.round(e.y);
    }
    function setImg(e, n) { if (e && e.im) e.im.src = img(n); }
    function remove(id) { var e = ents[id]; if (e && e.el.parentNode) e.el.parentNode.removeChild(e.el); delete ents[id]; }

    function building(id, im, x, sign) {
      var e = ent(id, { img: im, x: x, y: 300, h: 222, flat: true, cls: 'adv-bld', extra: sign ? '<div class="adv-sign ' + id + '">' + A.row(T(sign)) + '</div>' : '' });
      return e;
    }
    function world() {
      building('home', 'b_home', 128);
      building('bakery', 'b_bakery', 374, { s: '面包', t: '麵包' });
      building('fruitstand', 'b_fruit', 624, { s: '水果', t: '水果' });
      building('toys', 'b_toys', 874, { s: '玩具', t: '玩具' });
      ent('tree', { img: 'd_tree', x: 22, y: 318, h: 150 });
      ent('blossom', { img: 'd_blossom', x: 990, y: 320, h: 150 });
      ent('lamp', { img: 'd_lamp', x: 252, y: 340, h: 150 });
      ent('mailbox', { img: 'd_mailbox', x: 748, y: 345, h: 92 });
      ent('bench', { img: 'd_bench', x: 520, y: 600, h: 70 });
      ent('flowers', { img: 'd_flowers', x: 70, y: 600, h: 76 });
      ent('hedge', { img: 'd_hedge', x: 930, y: 612, h: 62 });
      hero = ent('hero', { img: 'hero_stand', x: 300, y: 470, h: D.people.hero.h, cls: 'adv-hero' });
    }
    function person(id, x, y, o) {
      var P = D.people[id]; o = o || {};
      var e = ent(id, { img: o.img || P.img, x: x, y: y, h: o.h || P.h, flip: o.flip, cls: 'adv-npc', tap: o.tap });
      return e;
    }

    /* ---------- walking ---------- */
    var FR = { side: ['walk_2', 'walk_3', 'walk_4', 'walk_5', 'walk_6', 'walk_7'], front: ['front_1', 'front_2', 'front_3', 'front_4'], back: ['back_1', 'back_2', 'back_3', 'back_4'] };
    var walkDone = null, heroPose = null;
    function clampXY(x, y) { return { x: Math.max(bounds.x0, Math.min(bounds.x1, x)), y: Math.max(bounds.y0, Math.min(bounds.y1, y)) }; }
    function walkTo(x, y) {
      var p = clampXY(x, y);
      if (heroAnim) cancelAnimationFrame(heroAnim);
      if (walkDone) { var r = walkDone; walkDone = null; r(false); }
      heroPose = null;
      return new Promise(function (resolve) {
        walkDone = resolve;
        var sx = hero.x, sy = hero.y, dx = p.x - sx, dy = p.y - sy, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 6) { walkDone = null; standFacing(dx); return resolve(true); }
        var dir = Math.abs(dx) > Math.abs(dy) * 0.7 ? 'side' : (dy > 0 ? 'front' : 'back');
        var frames = FR[dir], t0 = performance.now(), dur = dist / speed;
        hero.flip = carry ? dx < 0 : dir === 'side' && dx < 0;
        function step(now) {
          if (!alive) return;
          var k = Math.min(1, (now - t0) / dur);
          hero.x = sx + dx * k; hero.y = sy + dy * k;
          if (carry) { setImg(hero, carry.img); var gy = hero.y; hero.y -= Math.abs(Math.sin((now - t0) / 120)) * 9; place(hero); hero.y = gy; }
          else { setImg(hero, frames[Math.floor((now - t0) / 105) % frames.length]); place(hero); }
          if (onWalk) onWalk(hero);
          if (k < 1) { heroAnim = requestAnimationFrame(step); return; }
          heroAnim = null; standFacing(dx);
          if (walkDone) { var r = walkDone; walkDone = null; r(true); }
        }
        heroAnim = requestAnimationFrame(step);
      });
    }
    function standFacing(dx) { if (!carry) hero.flip = false; setImg(hero, carry ? carry.img : 'hero_stand'); place(hero); }
    function pose(n, ms) {
      setImg(hero, n); heroPose = n;
      if (ms) A.later(function () { if (heroPose === n && !heroAnim) setImg(hero, 'hero_stand'); }, ms);
    }

    /* ---------- goals: things with a bouncing arrow; tap = walk there, then act ---------- */
    function clearGoals() { goals.forEach(function (g) { if (g.mark && g.mark.parentNode) g.mark.parentNode.removeChild(g.mark); }); goals = []; }
    function goal(id, spot, fn) {
      var e = ents[id]; if (!e) throw new Error('adventure goal without a thing on the map: ' + id);
      var m = document.createElement('div'); m.className = 'adv-mark'; m.textContent = '👇';
      m.style.transform = 'translate(' + e.x + 'px,' + (e.y - (e.mh != null ? e.mh : e.flat ? 222 : e.h * depth(e.y)) - 8) + 'px)';
      stage.appendChild(m);
      goals.push({ id: id, spot: spot, fn: fn, mark: m });
    }
    function dropGoal(id) { goals = goals.filter(function (g) { if (g.id === id) { if (g.mark.parentNode) g.mark.parentNode.removeChild(g.mark); return false; } return true; }); }

    stage.addEventListener('pointerdown', function (ev) {
      if (busy || !alive) return;
      var r = stage.getBoundingClientRect(), x = (ev.clientX - r.left) / scale, y = (ev.clientY - r.top) / scale;
      var hit = ev.target.closest ? ev.target.closest('.adv-ent,.adv-mark') : null, g = null;
      if (hit && hit.classList.contains('adv-mark')) { goals.forEach(function (q) { if (q.mark === hit) g = q; }); }
      else if (hit) { var id = hit.getAttribute('data-id'); goals.forEach(function (q) { if (q.id === id) g = q; }); }
      if (g) {
        busy = true;
        walkTo(g.spot[0], g.spot[1]).then(function (arrived) {
          if (!arrived || !alive) { busy = false; return; }
          return Promise.resolve(g.fn()).then(function () { busy = false; });
        });
        return;
      }
      if (hit && hit.getAttribute('data-id') && ents[hit.getAttribute('data-id')] && ents[hit.getAttribute('data-id')].el.classList.contains('adv-npc')) { bump(hit); return; }
      walkTo(x, y);
    });
    function bump(el) { el.classList.remove('adv-bump'); void el.offsetWidth; el.classList.add('adv-bump'); FX.pop(); }

    /* ---------- top bar ---------- */
    function setGoal(html) { $('advgoal').innerHTML = html; $('advgoal').classList.remove('adv-flash'); void $('advgoal').offsetWidth; $('advgoal').classList.add('adv-flash'); }
    var bag = [];
    function showBag() {
      $('advbag').innerHTML = bag.map(function (b) { return '<span class="adv-chip' + (b.got ? ' got' : '') + '"><img src="' + img(b.img) + '" alt="">' + (b.got ? '<i>✓</i>' : '') + '</span>'; }).join('');
    }

    /* ---------- voice ---------- */
    function sayLine(id, force, who) {
      var L = D.lines[id];
      /* each speaker has a voice of their own kind; a line said by several people has one clip per speaker (L5_07.cook) */
      if (who && D.audio[id + '.' + who]) return FX.clip(AUD + id + '.' + who + '.m4a', force, false);
      if (D.audio[id]) return FX.clip(AUD + id + '.m4a', force, false);
      return A.say({ s: L.s.replace(/[，。！？、,.!?]/g, '') }, force);
    }

    /* a word: the narrator's clip when there is one (W-<codepoints>), else the app's own sounds */
    function sayWord(s, force) {
      var k = 'W-' + Array.from(s).map(function (c) { return c.charCodeAt(0).toString(16); }).join('');
      return D.audio[k] ? FX.clip(AUD + k + '.m4a', force, false) : A.say({ s: s }, force);
    }

    /* ---------- talking ---------- */
    function talk(seq) {
      return seq.reduce(function (p, item) { return p.then(function () { return alive ? talkOne(item) : null; }); }, Promise.resolve());
    }
    function talkOne(it) {
      var L = D.lines[it.line], P = D.people[it.who], who = it.who, box = $('advtalk');
      var e = ents[who];
      if (who === 'hero') pose('hero_wave', 1600);
      else if (e) { if (P.talk) setImg(e, P.talk); e.el.classList.add('adv-talking'); }
      box.hidden = false;
      box.innerHTML =
        '<div class="adv-talk-in">' +
        '<div class="adv-face"><img src="' + img(who === 'hero' ? 'hero_wave' : (P.talk || P.img)) + '" alt=""></div>' +
        '<div class="adv-say">' +
        '<div class="adv-name">' + (who === 'hero' ? '我' : A.row(T(P))) + '</div>' +
        '<div class="adv-zh">' + lineRow(T(L)) + '</div>' +
        '<div class="adv-py">' + A.pinyinHTML(L.py, null, 'sm') + '</div>' +
        '<div class="adv-en" hidden>' + A.esc(L.en) + '</div></div>' +
        '<div class="adv-btns"><button class="btn adv-hear" aria-label="Hear it">🔊</button><button class="btn adv-enb">EN</button>' +
        '<button class="btn primary adv-next">Next ▶</button></div></div>';
      sayLine(it.line, false, who);
      return new Promise(function (resolve) {
        box.querySelector('.adv-hear').onclick = function () { sayLine(it.line, true, who); };
        box.querySelector('.adv-enb').onclick = function () { var en = box.querySelector('.adv-en'); en.hidden = !en.hidden; };
        box.querySelector('.adv-next').onclick = function () {
          FX.pop(); box.hidden = true;
          if (e && who !== 'hero') { setImg(e, it.keep || P.img); e.el.classList.remove('adv-talking'); }
          resolve();
        };
      });
    }
    function narrate(html, btn) {   // an English note in the talk box (instructions)
      var box = $('advtalk'); box.hidden = false;
      box.innerHTML = '<div class="adv-talk-in adv-note"><div class="adv-face"><img src="' + img('hero_star') + '" alt=""></div><div class="adv-say adv-notetxt">' + html + '</div>' +
        '<div class="adv-btns"><button class="btn primary adv-next">' + (btn || 'OK ▶') + '</button></div></div>';
      return new Promise(function (resolve) { box.querySelector('.adv-next').onclick = function () { FX.pop(); box.hidden = true; resolve(); }; });
    }

    /* ---------- modals ---------- */
    // a sentence that may wrap on narrow phones: punctuation stays with the character before it
    function lineRow(s) { return '<span class="wordrow">' + (s.match(/[^，。！？、][，。！？、]*/g) || [s]).map(function (u) { return '<span class="adv-u">' + Array.from(u).map(A.glyph).join('') + '</span>'; }).join('') + '</span>'; }
    function modal(html, cls) { var m = $('advmodal'); m.hidden = false; m.className = 'adv-modal ' + (cls || ''); m.innerHTML = '<div class="adv-card2">' + html + '</div>'; return m; }
    function closeModal() { var m = $('advmodal'); m.hidden = true; m.innerHTML = ''; }

    // a "did you really read it?" check: wrong answers just say "Look again!"
    function check(q, opts) {
      var m = modal('<div class="adv-q-face"><img src="' + img('hero_think') + '" alt=""></div><div class="adv-q-title">Did you really read it?</div>' +
        '<div class="adv-q">' + q + '</div><div class="adv-opts">' + opts.map(function (o, i) {
          return '<button class="adv-opt" data-i="' + i + '">' + (o.img ? '<img src="' + img(o.img) + '" alt="">' : '') + '<span>' + o.label + '</span></button>';
        }).join('') + '</div><div class="adv-q-msg" id="advqmsg"></div>', 'adv-check');
      return new Promise(function (resolve) {
        Array.prototype.forEach.call(m.querySelectorAll('.adv-opt'), function (b) {
          b.onclick = function () {
            var o = opts[+b.getAttribute('data-i')];
            if (o.ok) { FX.ding(); b.classList.add('ok'); A.later(function () { closeModal(); resolve(); }, 700); }
            else { FX.oops(); b.classList.add('no'); $('advqmsg').textContent = 'Look again! 👀'; A.later(function () { b.classList.remove('no'); }, 600); }
          };
        });
      });
    }

    function stopWriter() { if (writer) { try { writer.cancelQuiz(); } catch (e) { /* ignore */ } writer = null; } }
    // write one character of a word (the blank), checked stroke by stroke
    function write(key, note) {
      var w = D.write[key], word = Array.from(T(w)), py = w.py.split(' '), ch = word[w.b];
      var m = modal(
        '<div class="adv-w-top">' + (w.img ? '<img class="adv-w-pic" src="' + img(w.img) + '" alt="">' : '') +
        '<div><div class="adv-w-word">' + word.map(function (c, i) { return i === w.b ? '<span class="adv-slot" id="advslot"></span>' : '<span class="adv-fix">' + A.glyph(c) + '</span>'; }).join('') + '</div>' +
        '<div class="adv-w-py">' + A.pinyinHTML(py[w.b], null, '') + '</div><div class="adv-w-en">' + A.esc(note || w.en) + '</div></div></div>' +
        '<div class="adv-w-board board" id="advboard"></div>' +
        '<div class="adv-w-tools"><button class="btn" id="advpeek">💡 Peek</button><span class="hint" id="hint"></span></div>', 'adv-write');
      var box = $('advboard'); box.setAttribute('data-ch', ch);
      var short = window.innerHeight < 520 && window.innerWidth > window.innerHeight;   // a phone held sideways: board beside the word (adventure.css)
      var size = short ? Math.max(180, Math.min(300, window.innerHeight - 76, Math.floor(window.innerWidth * 0.45))) : Math.min(300, Math.max(200, Math.floor(Math.min(window.innerWidth * 0.62, window.innerHeight * 0.45))));
      box.style.width = size + 'px'; box.style.height = size + 'px';
      return new Promise(function (resolve) {
        if (typeof HanziWriter === 'undefined' || !STROKES[ch]) { closeModal(); return resolve(); }
        stopWriter();
        var me = writer = HanziWriter.create(box, ch, {
          width: size - 4, height: size - 4, padding: Math.round(size * 0.07), showOutline: false, showCharacter: false,
          strokeColor: A.cssVar('--stroke'), outlineColor: A.cssVar('--outline-c'), highlightColor: A.cssVar('--hl'),
          highlightCompleteColor: A.cssVar('--hlc'), drawingColor: A.cssVar('--draw'),
          drawingWidth: Math.max(10, Math.round(size * 0.035)), strokeAnimationSpeed: 1, delayBetweenStrokes: 250,
          charDataLoader: function (c, ok, fail) { if (STROKES[c]) ok(STROKES[c]); else fail(); }
        });
        $('advpeek').onclick = function () { if (writer) { writer.showOutline(); A.later(function () { if (writer) writer.hideOutline(); }, 1800); } };
        me.quiz({
          leniency: 1.5, showHintAfterMisses: 2, markStrokeCorrectAfterMisses: 4, highlightOnComplete: true,
          onMistake: function () { A.hint(A.nudgeHTML()); },
          onCorrectStroke: function () { A.hint(''); FX.tink(); },
          onComplete: function () {
            if (writer !== me || !alive) return;
            writer = null;
            $('advslot').innerHTML = A.glyph(ch); $('advslot').classList.add('done');
            FX.ding(); FX.confetti({ x: 0.5, y: 0.45, n: 40 }); A.showPraise(FX.praise(), false);
            sayWord(w.s, false);
            A.later(function () { closeModal(); pose('hero_cheer', 1400); resolve(); }, 1500);
          }
        });
      });
    }

    // pick pictures: opts [{img, zh?, ok}] ; need = how many right ones
    function pick(title, opts, need, wrongMsg) {
      var got = 0;
      var m = modal('<div class="adv-q-title">' + title + '</div><div class="adv-opts big">' + opts.map(function (o, i) {
        return '<button class="adv-opt" data-i="' + i + '"><img src="' + img(o.img) + '" alt="">' + (o.zh ? '<span class="adv-optzh">' + A.row(T(o.zh)) + '</span>' : '') + '</button>';
      }).join('') + '</div><div class="adv-q-msg" id="advqmsg"></div>', 'adv-pick');
      return new Promise(function (resolve) {
        var picked = [];
        Array.prototype.forEach.call(m.querySelectorAll('.adv-opt'), function (b) {
          b.onclick = function () {
            if (b.classList.contains('ok')) return;
            var o = opts[+b.getAttribute('data-i')];
            if (o.zh) sayWord(o.zh.s, false);
            if (o.ok) { FX.ding(); b.classList.add('ok'); got++; picked.push(o); if (got >= need) A.later(function () { closeModal(); resolve(picked); }, 800); }
            else { FX.oops(); b.classList.add('no'); $('advqmsg').innerHTML = wrongMsg ? wrongMsg(o) : 'Look again! 👀'; A.later(function () { b.classList.remove('no'); }, 600); }
          };
        });
      });
    }

    // listening: three 🔊 buttons, find the one that says the word
    function listen(targetKey, otherKeys) {
      var keys = A.shuffle([targetKey].concat(otherKeys));
      var target = D.words[targetKey];
      var m = modal('<div class="adv-q-title">Listen! Which one says <b>' + A.row(T(target)) + '</b>?</div>' +
        '<img class="adv-l-pic" src="' + img(target.img) + '" alt="">' +
        '<div class="adv-opts">' + keys.map(function (k, i) {
          return '<div class="adv-lrow"><button class="btn adv-lplay" data-k="' + k + '">🔊 ' + (i + 1) + '</button><button class="btn primary adv-lpick" data-k="' + k + '">This one!</button></div>';
        }).join('') + '</div><div class="adv-q-msg" id="advqmsg"></div>', 'adv-listen');
      return new Promise(function (resolve) {
        Array.prototype.forEach.call(m.querySelectorAll('.adv-lplay'), function (b) { b.onclick = function () { A.say({ s: D.words[b.getAttribute('data-k')].s }, true); }; });
        Array.prototype.forEach.call(m.querySelectorAll('.adv-lpick'), function (b) {
          b.onclick = function () {
            if (b.getAttribute('data-k') === targetKey) { FX.ding(); b.classList.add('ok'); A.later(function () { closeModal(); resolve(); }, 700); }
            else { FX.oops(); $('advqmsg').textContent = 'Listen again! 👂'; }
          };
        });
      });
    }

    // sentence builder: tap the tiles in order
    function build(key) {
      var B = D.build[key], L = D.lines[B.line], tiles = B.tiles.map(function (t, i) { return { s: t[0], t: t[1], i: i }; });
      var order = A.shuffle(tiles.slice()), next = 0;
      var m = modal('<div class="adv-q-title">Make the sentence! Tap the pieces in order.</div>' +
        '<div class="adv-b-line" id="advline">' + tiles.map(function (t) { return '<span class="adv-b-slot"></span>'; }).join('') + '</div>' +
        '<div class="adv-b-hint">' + A.esc(L.en) + '</div>' +
        '<div class="adv-b-tiles">' + order.map(function (t) { return '<button class="adv-tile" data-i="' + t.i + '">' + A.row(T(t)) + '</button>'; }).join('') + '</div>' +
        '<div class="adv-q-msg" id="advqmsg"></div>', 'adv-build');
      return new Promise(function (resolve) {
        Array.prototype.forEach.call(m.querySelectorAll('.adv-tile'), function (b) {
          b.onclick = function () {
            var i = +b.getAttribute('data-i');
            if (T(tiles[i]) === T(tiles[next])) i = next;          // two tiles with the same text (e.g. 和) are both fine
            if (i === next) {
              FX.tink(); b.disabled = true; b.classList.add('used');
              m.querySelectorAll('.adv-b-slot')[next].innerHTML = A.row(T(tiles[next]));
              m.querySelectorAll('.adv-b-slot')[next].classList.add('done');
              next++;
              if (next >= tiles.length) { FX.ding(); FX.confetti({ x: 0.5, y: 0.35, n: 50 }); sayLine(B.line, false); A.later(function () { closeModal(); resolve(); }, 2600); }
            } else { FX.oops(); b.classList.add('no'); A.later(function () { b.classList.remove('no'); }, 500); $('advqmsg').textContent = 'Not yet! Who or what comes next?'; }
          };
        });
      });
    }

    function lesson(html) {
      var m = modal('<div class="adv-lesson">' + html + '</div><div class="startrow"><button class="btn primary big" id="advok">Got it! ▶</button></div>', 'adv-lessoncard');
      return new Promise(function (resolve) { $('advok').onclick = function () { FX.pop(); closeModal(); resolve(); }; });
    }

    function stageCard(n, title, en) {
      var m = modal('<div class="adv-part">Part ' + n + ' of 4</div><div class="adv-part-zh">' + A.row(T(title)) + '</div><div class="adv-part-en">' + en + '</div>' +
        '<div class="startrow"><button class="btn primary big" id="advok">Let\'s go! ▶</button></div>', 'adv-partcard');
      return new Promise(function (resolve) { $('advok').onclick = function () { FX.pop(); closeModal(); resolve(); }; });
    }

    function gather(ids) {   // resolves when every goal in ids has been done (each goal's fn returns a promise)
      return new Promise(function (resolve) {
        var left = ids.length;
        ids.forEach(function (g) {
          goal(g.id, g.spot, function () {
            return Promise.resolve(g.fn()).then(function () { dropGoal(g.id); left--; if (left === 0) A.later(resolve, 300); });
          });
        });
      });
    }

    // go to one thing, then do something there
    function go(id, spot, fn) { return new Promise(function (r) { goal(id, spot, function () { dropGoal(id); return Promise.resolve(fn ? fn() : null).then(r); }); }); }

    /* ---------- rooms (levels that happen inside a house) ---------- */
    function room(name) {
      clearGoals(); Object.keys(ents).forEach(remove); carry = null; onWalk = null;
      var R = $('advroom'); R.hidden = false; R.style.backgroundImage = "url('" + IMG + name + ".jpg')";
    }
    function addHero(x, y, h) { hero = ent('hero', { img: 'hero_stand', x: x, y: y, h: h, cls: 'adv-hero' }); return hero; }
    // an invisible place on the background (shelf, box) that can be tapped, with a Chinese label
    function zone(id, x, y, w, h, label, ly) {
      var el = document.createElement('div'); el.className = 'adv-ent adv-zone'; el.setAttribute('data-id', id);
      el.innerHTML = '<div class="adv-zonebox" style="width:' + w + 'px;height:' + h + 'px"></div>' + (label ? '<div class="adv-label" style="bottom:' + (ly || 0) + 'px">' + A.row(T(label)) + '</div>' : '');
      var e = { id: id, x: x, y: y, h: h, mh: h, flat: true, el: el, im: null }; stage.appendChild(el); ents[id] = e; place(e); return e;
    }
    function setCarry(c) {   // c = { img: hero picture, thing: small picture held in her hands }
      carry = c; var old = hero.el.querySelector('.adv-held'); if (old) old.parentNode.removeChild(old);
      if (c && c.thing) { var i = document.createElement('div'); i.className = 'adv-held'; i.innerHTML = '<img alt="" src="' + img(c.thing) + '">'; hero.el.appendChild(i); }
      hero.flip = false; setImg(hero, c ? c.img : 'hero_stand'); place(hero);
    }

    function finish(o) {
      var first = !st.finished;
      st.finished = true; st.stage = 1; st.plays = (st.plays || 0) + 1; save(st);
      var pay = first ? 30 : 10;
      A.earn(pay);
      if (first && A.earnGold) A.earnGold(1);
      if (A.addKibble) A.addKibble(first ? 3 : 1);
      return A.showWin({
        emoji: o.emoji, title: o.title, accent: o.accent, stars: 3,
        lines: [o.line, 'You earned ⭐ ' + pay + (first ? ', a super star 🌟' : '') + ' and 🥣 kibble for your pet!'],
        primary: { label: '🗺️ Adventures', fn: function () { A.go('#/g/adventure'); } },
        secondary: { label: '🐶 My pet', fn: function () { A.go('#/pet'); } }
      });
    }
    function run(stages) {   // start at the saved part, then play on to the end
      stages.reduce(function (p, f, i) { return i + 1 < st.stage ? p : p.then(function () { return alive ? f() : null; }); }, Promise.resolve())
        .catch(function (e) { if (window.console) console.error('adventure', e); });
    }

    if (lv.id !== 'l5') {   // the other levels get the same tools
      return window.ADV_LEVELS[lv.id]({
        A: A, D: D, FX: FX, $: $, T: T, st: st, save: save, stage: stage, ents: ents, bounds: bounds, wait: wait, img: img,
        setSpeed: function (v) { speed = v; }, alive: function () { return alive; }, hero: function () { return hero; },
        ent: ent, place: place, setImg: setImg, remove: remove, person: person, room: room, addHero: addHero, zone: zone, setCarry: setCarry, pose: pose, walkTo: walkTo,
        goal: goal, dropGoal: dropGoal, clearGoals: clearGoals, go: go, gather: gather, setGoal: setGoal, setBag: function (b) { bag = b; showBag(); }, got: got,
        talk: talk, narrate: narrate, check: check, write: write, pick: pick, listen: listen, build: build, lesson: lesson, stageCard: stageCard, modal: modal, closeModal: closeModal,
        finish: finish, run: run, sayWord: sayWord, onWalk: function (f) { onWalk = f; }
      });
    }

    /* ================= LEVEL 5 ================= */
    function setup(stageN) {
      world();
      person('mama', 196, 372, {});
      person('baba', 70, 392, {});
      if (stageN >= 2) shopkeepers();
      if (stageN >= 3) { person('gege', 268, 420, stageN >= 4 ? { img: 'boy_cheer' } : {}); person('jiejie', 350, 470, stageN >= 4 ? {} : { img: 'jie_draw', h: 112 }); }
      bag = [{ k: 'cake', img: 'i_cake' }, { k: 'bread', img: 'i_bread' }, { k: 'fruit', img: 'i_fruit' }, { k: 'toy', img: st.toy === 'bear' ? 'i_bear' : 'i_car' }, { k: 'card', img: 'i_card' }];
      if (stageN >= 3) bag.forEach(function (b) { if (b.k !== 'card') b.got = true; });
      if (stageN >= 2) showBag(); else $('advbag').innerHTML = '';
    }

    function shopkeepers() {
      if (!ents.cook) person('cook', 318, 352);
      if (!ents.fruit) person('fruit', 690, 356, { flip: true });
      if (!ents.toy) person('toy', 935, 354, { flip: true });
    }
    function stage1() {
      st.stage = 1; save(st);
      return stageCard(1, { s: '云云的生日', t: '雲雲的生日' }, 'It\'s a secret… a surprise party! Talk to 妈妈.')
        .then(function () { setGoal('Talk to <b>妈妈</b> 👇'); return new Promise(function (r) { goal('mama', [250, 400], function () { dropGoal('mama'); return talk([{ who: 'mama', line: 'L5_01' }, { who: 'mama', line: 'L5_02' }, { who: 'hero', line: 'L5_03' }]).then(r); }); }); })
        .then(function () { setGoal('Now talk to <b>爸爸</b> 👇'); return new Promise(function (r) { goal('baba', [128, 420], function () { dropGoal('baba'); return talk([{ who: 'baba', line: 'L5_04', keep: 'baba_map' }]).then(r); }); }); })
        .then(function () { return wind(); })
        .then(function () { return talk([{ who: 'baba', line: 'L5_05', keep: 'baba_arms' }]); })
        .then(function () { return narrate('Oh no! The wind blew <b>爸爸</b>\'s shopping list away. It tore into <b>5 pieces</b>!<br>Find every piece and fix it.'); })
        .then(function () { return check('What did the wind blow away?', [{ label: 'Dad\'s list', img: 'i_paper', ok: true }, { label: 'The cake', img: 'i_cake' }, { label: 'A balloon', img: 'i_balloon' }]); })
        .then(function () {
          setGoal('Find the <b>5 pieces</b> of the list ✨');
          var n = 0;
          function piece(id, key) { return { id: id, spot: [ents[id].x, ents[id].y + 6], fn: function () { remove(id); return write(key, 'Fix the list! Write the missing character.').then(function () { n++; setGoal('List pieces: <b>' + n + ' / 5</b> ✨'); }); } }; }
          return gather([piece('p1', 'dan'), piece('p2', 'bao'), piece('p3', 'guo'), piece('p4', 'ju'), piece('p5', 'ka')]);
        })
        .then(function () { return showList(); })
        .then(function () { return talk([{ who: 'baba', line: 'L5_06', keep: 'baba_map' }]); })
        .then(function () { A.earn(10); st.stage = 2; save(st); });
    }
    function wind() {
      var spots = [['p1', 522, 560], ['p2', 252, 392], ['p3', 790, 392], ['p4', 104, 548], ['p5', 905, 560]];
      stage.classList.add('adv-windy'); FX.pop();
      spots.forEach(function (s, i) {
        var e = ent(s[0], { img: 'i_paper', x: 90, y: 330, h: 40, cls: 'adv-piece' });
        A.later(function () { e.x = s[1]; e.y = s[2]; e.el.style.transition = 'transform 1.1s cubic-bezier(.3,1.4,.6,1)'; place(e); }, 120 + i * 160);
      });
      return wait(1700).then(function () { stage.classList.remove('adv-windy'); });
    }
    function showList() {
      var items = ['dan', 'bao', 'guo', 'ju', 'ka'].map(function (k) { return D.write[k]; });
      var m = modal('<div class="adv-q-title">The list is fixed! 📝</div><div class="adv-list">' + items.map(function (w) {
        return '<div class="adv-li"><img src="' + img(w.img) + '" alt=""><span>' + A.row(T(w)) + '</span></div>';
      }).join('') + '</div><div class="startrow"><button class="btn primary big" id="advok">OK ▶</button></div>', 'adv-listcard');
      return new Promise(function (resolve) { $('advok').onclick = function () { FX.pop(); closeModal(); resolve(); }; });
    }

    function stage2() {
      st.stage = 2; save(st);
      shopkeepers(); showBag();
      var shops = 0;
      return stageCard(2, { s: '买东西', t: '買東西' }, 'Go shopping! Buy the things on the list. 哥哥 and 姐姐 will make the card.')
        .then(function () { return check('Where can you buy <b>' + A.row(T({ s: '水果', t: '水果' })) + '</b>?', [{ label: '', img: 'b_bakery' }, { label: '', img: 'b_fruit', ok: true }, { label: '', img: 'b_toys' }]); })
        .then(function () {
          setGoal('Visit the <b>3 shops</b> 👇 (' + shops + ' / 3)');
          function done() { shops++; setGoal('Visit the <b>3 shops</b> 👇 (' + shops + ' / 3)'); }
          return gather([
            { id: 'cook', spot: [372, 400], fn: function () { return bakery().then(done); } },
            { id: 'fruit', spot: [636, 404], fn: function () { return fruitStand().then(done); } },
            { id: 'toys', spot: [860, 360], fn: function () { return toyShop().then(done); } }
          ]);
        })
        .then(function () { return narrate('Great shopping! 🛍️ Now go back home to 妈妈.'); })
        .then(function () { setGoal('Go home to <b>妈妈</b> 👇'); return new Promise(function (r) { goal('mama', [250, 400], function () { dropGoal('mama'); r(); }); }); })
        .then(function () { A.earn(10); st.stage = 3; save(st); });
    }
    function got(k) { bag.forEach(function (b) { if (b.k === k) b.got = true; }); showBag(); FX.ding(); }
    function bakery() {
      return talk([{ who: 'cook', line: 'L5_07' }])
        .then(function () {
          return pick('What is on the list? Tap the <b>2</b> things to buy here.', [
            { img: 'i_cake', zh: D.words.cake, ok: true }, { img: 'i_milk', zh: D.words.milk }, { img: 'i_bread', zh: D.words.bread, ok: true }], 2,
            function () { return A.row(T(D.words.milk)) + ' is not on the list. Look again! 👀'; });
        })
        .then(function () { return write('mai', 'Pay! Write 买 (buy).'); })
        .then(function () { return talk([{ who: 'cook', line: 'L5_08', keep: 'cook_cheer' }, { who: 'hero', line: 'L5_09' }]); })
        .then(function () { got('cake'); got('bread'); });
    }
    function fruitStand() {
      return talk([{ who: 'fruit', line: 'L5_07' }])
        .then(function () { return listen('fruit', ['milk', 'bread']); })
        .then(function () { return write('shui', 'Write the first character of 水果.'); })
        .then(function () { return talk([{ who: 'fruit', line: 'L5_08', keep: 'fruit_basket' }, { who: 'hero', line: 'L5_09' }]); })
        .then(function () { got('fruit'); });
    }
    function toyShop() {
      return narrate('The toy store door is locked! 🔒 The lock has a riddle:<br><span class="adv-riddle">' + A.glyph('干') + ' + 一 = ?</span><br>Add one flat stroke (一) to 干.', 'Try it ▶')
        .then(function () { return write('wang', 'Write the answer!'); })
        .then(function () { return narrate('The door opens! 🔓 Look: ' + A.glyph('王') + ' is hiding inside ' + A.glyph('玩') + ' (play)!'); })
        .then(function () { return talk([{ who: 'toy', line: 'L5_07' }]); })
        .then(function () { return pick('Which toy for 云云? Pick one!', [{ img: 'i_car', ok: true }, { img: 'i_bear', ok: true }], 1); })
        .then(function (p) { st.toy = p && p[0] && p[0].img === 'i_bear' ? 'bear' : 'car'; save(st); bag.forEach(function (b) { if (b.k === 'toy') b.img = 'i_' + st.toy; }); })
        .then(function () { return write('wan', 'Pay! Write 玩 (with 王 inside).'); })
        .then(function () { return talk([{ who: 'toy', line: 'L5_08' }, { who: 'hero', line: 'L5_09' }]); })
        .then(function () { got('toy'); });
    }

    function stage3() {
      st.stage = 3; save(st);
      if (!ents.gege) { person('gege', 268, 420, {}); person('jiejie', 350, 470, { img: 'jie_draw', h: 112 }); }
      return stageCard(3, { s: '给云云', t: '給雲雲' }, 'Give everything to the right person!')
        .then(function () { return lesson('<div class="adv-l-big">' + A.row(T({ s: '给', t: '給' })) + ' <span class="adv-l-py">' + A.pinyinHTML('gei3', null, 'sm') + '</span></div>' +
          '<p><b>给</b> + a person + an action = do it <b>for</b> that person.</p>' +
          '<p class="adv-l-ex">' + A.row(T({ s: '妈妈给云云买蛋糕', t: '媽媽給雲雲買蛋糕' })) + '<br><i>Mom buys a cake <b>for</b> Yunyun.</i></p>'); })
        .then(function () { return check('In <b>' + A.row(T({ s: '妈妈给云云买蛋糕', t: '媽媽給雲雲買蛋糕' })) + '</b>, who gets the cake?', [{ label: '妈妈', img: 'mama_stand' }, { label: '云云', img: 'yun_stand', ok: true }, { label: '爸爸', img: 'baba_stand' }]); })
        .then(function () { return write('gei', 'Write 给 (for / give).'); })
        .then(function () {
          setGoal('Give the things to <b>妈妈</b>, <b>爸爸</b> and <b>姐姐</b> 👇');
          return gather([
            { id: 'mama', spot: [250, 400], fn: function () { return build('mama').then(function () { setImg(ents.mama, 'mama_bag'); }); } },
            { id: 'baba', spot: [128, 430], fn: function () { return build('baba').then(function () { setImg(ents.baba, 'baba_fist'); }); } },
            { id: 'jiejie', spot: [410, 500], fn: function () {
              return narrate('姐姐 is drawing the birthday card! Help her write on it.')
                .then(function () { return write('zhang', 'Write 张 (for flat things like cards).'); })
                .then(function () { return write('ka2', 'Write 卡 (card).'); })
                .then(function () { got('card'); setImg(ents.jiejie, 'jie_stand'); ents.jiejie.h = 150; ents.jiejie.im.style.height = '150px'; return build('kids'); })
                .then(function () { setImg(ents.gege, 'boy_cheer'); });
            } }
          ]);
        })
        .then(function () { A.earn(10); st.stage = 4; save(st); });
    }

    function stage4() {
      st.stage = 4; save(st);
      if (!ents.gege) { person('gege', 268, 420, { img: 'boy_cheer' }); person('jiejie', 350, 470, {}); }
      return stageCard(4, { s: '生日快乐！', t: '生日快樂！' }, 'Everything is ready. Shh… here she comes!')
        .then(function () {
          setGoal('Surprise! 🎉');
          var cake = ent('cake', { img: 'i_cake', x: 470, y: 440, h: 64 });
          var y = person('yun', 1040, 470, { flip: true, img: 'yun_run' });
          return talk([{ who: 'mama', line: 'L5_16' }]).then(function () {
            y.el.style.transition = 'transform 2.2s linear'; y.x = 560; place(y); return wait(2300);
          }).then(function () { setImg(y, 'yun_stand'); y.flip = false; y.el.style.transition = ''; place(y); });
        })
        .then(function () { return talk([{ who: 'mama', line: 'L5_13' }, { who: 'yun', line: 'L5_14', keep: 'yun_hug' }]); })
        .then(function () { return write('sui', 'Write 岁 on the cake: 六岁 = six years old!'); })
        .then(function () { return talk([{ who: 'baba', line: 'L5_15' }]); })
        .then(function () { pose('hero_jump'); ['mama', 'baba', 'gege', 'jiejie', 'yun'].forEach(function (k) { if (ents[k]) ents[k].el.classList.add('adv-party'); }); FX.confetti({ x: 0.5, y: 0.3, n: 120 }); return song(); })
        .then(function () { return finish({ emoji: '🎂', title: T({ s: '生日快乐，云云！', t: '生日快樂，雲雲！' }), accent: '#ef6f8a', line: 'You fixed the list, went shopping, and made the party happen!' }); });
    }

    // "Happy Birthday" melody (public domain), played with a soft triangle wave
    function song() {
      var notes = [[67, .75], [67, .25], [69, 1], [67, 1], [72, 1], [71, 2], [67, .75], [67, .25], [69, 1], [67, 1], [74, 1], [72, 2],
                   [67, .75], [67, .25], [79, 1], [76, 1], [72, 1], [71, 1], [69, 2], [77, .75], [77, .25], [76, 1], [72, 1], [74, 1], [72, 2.5]];
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC || !FX.soundOn()) return wait(1500);
      var ac; try { ac = new AC(); } catch (e) { return wait(1500); }
      var t = ac.currentTime + 0.1, beat = 0.42;
      notes.forEach(function (n) {
        var o = ac.createOscillator(), g = ac.createGain(), f = 440 * Math.pow(2, (n[0] - 69) / 12), d = n[1] * beat;
        o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + d * 0.95);
        o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d); t += d;
      });
      return wait((t - ac.currentTime) * 1000 + 300).then(function () { try { ac.close(); } catch (e) { /* ignore */ } });
    }

    /* ---------- start ---------- */
    setup(st.stage);
    run([stage1, stage2, stage3, stage4]);
  }
});
