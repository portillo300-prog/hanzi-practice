/* Adventures: tools shared by levels 1-4 and 7-9 (tap marks, put in order, sort, slide). Each level file calls window.ADV_KIT(G). */
window.ADV_KIT = function (G) {
  'use strict';
  var A = G.A, FX = G.FX, $ = G.$, D = G.D, img = G.img, K = {};
  function each(list, f) { Array.prototype.forEach.call(list, f); }
  K.Z = function (k) { return '<b class="adv-zt">' + A.esc(G.T(D.ui[k])) + '</b>'; };
  K.start = function (names) {
    G.setSpeed(0.3); G.bounds.x0 = 70; G.bounds.x1 = 930; G.bounds.y0 = 430; G.bounds.y1 = 575;
    names.split(' ').forEach(function (n) { var i = new Image(); i.src = img(n); });
  };
  K.bag = function (imgs, done) { G.setBag(imgs.split(' ').map(function (n, i) { return { img: n, got: i < done }; })); };
  K.part = function (n) { G.st.stage = n; G.save(G.st); G.setGoal(''); };
  K.won = function (n) { A.earn(10); K.part(n); return G.wait(500); };
  // say('baba6 L7_01', 'gege6 L7_02 boy_wink') = who, line, picture to keep afterwards
  K.say = function () { return G.talk(Array.prototype.map.call(arguments, function (x) { var p = x.split(' '); return { who: p[0], line: p[1], keep: p[2] }; })); };
  K.slide = function (e, x, y, ms) { e.el.style.transition = ''; G.place(e); void e.el.offsetWidth; e.el.style.transition = 'transform ' + ms + 'ms linear'; e.x = x; e.y = y; G.place(e); return G.wait(ms + 60).then(function () { e.el.style.transition = ''; }); };
  K.look = function (who, n) { G.setImg(G.ents[who], n); };
  K.ask = function (q, opts, title) { var p = G.check(q, A.shuffle(opts.slice())); if (title) $('advmodal').querySelector('.adv-q-title').textContent = title; return p; };
  K.choose = function (q, opts, need, msg) { return G.pick(q, A.shuffle(opts.slice()), need || 1, msg); };
  K.go = function (goal, id, spot, fn) { G.setGoal(goal + ' 👇'); return G.go(id, spot, async function () { if (fn) await fn(); G.setGoal(''); }); };
  K.party = function (ids) { G.pose('hero_jump'); ids.forEach(function (k) { G.ents[k].el.classList.add('adv-party'); }); FX.confetti({ x: 0.5, y: 0.3, n: 120 }); return G.wait(1800); };
  // tap every mark on a picture
  K.spots = function (title, pic, pts, emoji, after) {
    var m = G.modal('<div class="adv-q-title">' + title + '</div><div class="adv-sewbox adv-spotbox"><img id="advspot" src="' + img(pic) + '" alt="">' +
      pts.map(function (p) { return '<button class="adv-patch" aria-label="Tap here" style="left:' + p[0] + '%;top:' + p[1] + '%"></button>'; }).join('') + '</div><div class="adv-q-msg" id="advqmsg"></div>', 'adv-sewcard');
    return new Promise(function (resolve) {
      var n = 0;
      each(m.querySelectorAll('.adv-patch'), function (b) {
        b.onclick = function () {
          if (b.classList.contains('done')) return;
          b.classList.add('done'); b.textContent = emoji; n++; FX.ding(); $('advqmsg').textContent = n + ' / ' + pts.length;
          if (n === pts.length) A.later(function () { if (after) $('advspot').src = img(after); FX.confetti({ x: 0.5, y: 0.45, n: 60 }); A.later(function () { G.closeModal(); resolve(); }, 1300); }, 500);
        };
      });
    });
  };
  // tap pictures in the right order: items = [{ img, zh }] in that order
  K.order = function (title, items, hint) {
    var mix = A.shuffle(items.map(function (o, i) { return i; }));
    if (mix.every(function (x, i) { return x === i; })) mix.reverse();
    var m = G.modal('<div class="adv-q-title">' + title + '</div><div class="adv-o-line">' + items.map(function (o, i) { return '<span class="adv-o-slot">' + (i + 1) + '</span>'; }).join('') + '</div><div class="adv-b-tiles">' +
      mix.map(function (i) { return '<button class="adv-tile adv-o-tile" data-i="' + i + '"><img src="' + img(items[i].img) + '" alt="">' + (items[i].zh ? '<span>' + A.row(G.T(items[i].zh)) + '</span>' : '') + '</button>'; }).join('') +
      '</div><div class="adv-q-msg" id="advqmsg"></div>', 'adv-order');
    return new Promise(function (resolve) {
      var next = 0;
      each(m.querySelectorAll('.adv-tile'), function (b) {
        b.onclick = function () {
          var i = +b.getAttribute('data-i');
          if (i !== next) { FX.oops(); b.classList.add('no'); $('advqmsg').textContent = hint; A.later(function () { b.classList.remove('no'); }, 500); return; }
          FX.tink(); b.disabled = true; b.classList.add('used'); $('advqmsg').textContent = '';
          var s = m.querySelectorAll('.adv-o-slot')[next]; s.innerHTML = '<img src="' + img(items[i].img) + '" alt="">'; s.classList.add('done');
          if (items[i].zh) G.sayWord(items[i].zh.s, false);
          if (++next === items.length) { FX.ding(); FX.confetti({ x: 0.5, y: 0.4, n: 60 }); A.later(function () { G.closeModal(); resolve(); }, 1500); }
        };
      });
    });
  };
  // one thing at a time: which group does it belong to? items = [{ img, zh, bin }], bins = [{ zh, en, img }]
  K.sort = function (title, items, bins, hint) {
    var list = A.shuffle(items.slice()), i = 0;
    return new Promise(function (resolve) {
      (function show() {
        var o = list[i];
        var m = G.modal('<div class="adv-q-title">' + title + ' <span class="adv-part">' + (i + 1) + ' / ' + list.length + '</span></div><div class="adv-s-item">' + (o.img ? '<img src="' + img(o.img) + '" alt="">' : '') + (o.zh ? '<span class="adv-optzh">' + A.row(G.T(o.zh)) + '</span>' : '') + '</div>' +
          '<div class="adv-opts big">' + bins.map(function (b, k) { return '<button class="adv-opt" data-i="' + k + '">' + (b.img ? '<img src="' + img(b.img) + '" alt="">' : '') + '<span class="adv-optzh">' + A.row(G.T(b.zh)) + '</span>' + (b.en ? '<span>' + b.en + '</span>' : '') + '</button>'; }).join('') + '</div><div class="adv-q-msg" id="advqmsg"></div>', 'adv-sort');
        var used = false;
        each(m.querySelectorAll('.adv-opt'), function (b) {
          b.onclick = function () {
            if (used) return; var k = +b.getAttribute('data-i');
            if (k !== o.bin) { FX.oops(); b.classList.add('no'); $('advqmsg').textContent = hint || 'Look again! 👀'; A.later(function () { b.classList.remove('no'); }, 600); return; }
            used = true; FX.ding(); b.classList.add('ok'); G.sayWord(bins[k].zh.s, false);
            A.later(function () { if (++i < list.length) return show(); G.closeModal(); resolve(); }, 1000);
          };
        });
      })();
    });
  };
  K.two = function (a, b) {   // explanation card with two halves: [key, text, example key, English]
    return G.lesson('<div class="adv-l-two">' + [a, b].map(function (x) { return '<div><div class="adv-l-mid">' + K.Z(x[0]) + '</div><p>' + x[1] + '</p><p class="adv-l-ex">' + K.Z(x[2]) + '<br><i>' + x[3] + '</i></p></div>'; }).join('') + '</div>');
  };
  // run away and be caught: no hurry, no way to lose
  K.chase = async function (id, spots, first, run) {
    var e = G.ents[id];
    for (var i = 0; i < spots.length; i++) {
      var s = spots[i]; e.flip = run ? s[0] > e.x : s[0] < e.x; G.place(e); await K.slide(e, s[0], s[1], 850);
      await K.go(i === 0 ? first : i === spots.length - 1 ? 'One more time!' : 'So close! Try again!', id, [s[0] < 500 ? s[0] + 120 : s[0] - 120, s[1] - 4], function () { FX.pop(); });
    }
  };
  return K;
};
