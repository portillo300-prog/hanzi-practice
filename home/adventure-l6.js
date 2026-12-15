/* Adventures, level 6 = 我会做的事 (Lesson 6): "You're too little!" "No, I can do it!"
   Part 1 living room (promise), part 2 messy bedroom (carry things), part 3 kitchen (wash, feed the cat), part 4 living room (the torn hat). */
(window.ADV_LEVELS = window.ADV_LEVELS || {}).l6 = function (G) {
  'use strict';
  var A = G.A, FX = G.FX, $ = G.$, D = G.D, st = G.st, ents = G.ents, img = G.img;
  function Z(k) { return '<span class="adv-zt">' + A.esc(G.T(D.ui[k])) + '</span>'; }   // plain bold text: thin glyph shapes are hard to read when small
  G.setSpeed(0.3); G.bounds.x0 = 70; G.bounds.x1 = 930; G.bounds.y0 = 400; G.bounds.y1 = 560;
  var HERO = 262;
  ['hero_books', 'hero_clothes', 'hero_catch', 'hero_wash', 'hero_feed', 'hero_cat', 'hero_mad', 'boy_wink', 'boy_amazed', 'boy_thumbs', 'mama_basket', 'mama_explain', 'miao_wave', 'miao_sad', 'miao_happy', 'cat_sit', 'cat_run', 'cat_hungry', 'cat_sorry', 'baba_clap'].forEach(function (n) { var i = new Image(); i.src = img(n); });

  function bag(done) {
    G.setBag([{ k: 'room', img: 'o_bookrow' }, { k: 'wash', img: 'o_shirt' }, { k: 'cat', img: 'o_bowlfull' }, { k: 'hat', img: 'o_hat' }].map(function (b, i) { b.got = i < done; return b; }));
  }
  function part(n) { st.stage = n; G.save(st); }
  function won(n) { A.earn(10); st.stage = n; G.save(st); return G.wait(500); }
  function slide(e, x, y, ms) { e.el.style.transition = 'transform ' + ms + 'ms linear'; e.x = x; e.y = y; G.place(e); return G.wait(ms + 60).then(function () { e.el.style.transition = ''; }); }

  /* ---------- part 1: "You are too little!" ---------- */
  function part1() {
    part(1); G.room('r_living'); bag(0);
    G.addHero(490, 520, HERO); G.person('mama6', 250, 470, {}); G.person('gege6', 735, 465, { flip: true });
    return G.stageCard(1, D.ui.ican, 'A friend is coming today, and the house is not ready! Talk to 妈妈.')
      .then(function () { G.setGoal('Talk to <b>' + Z('mama') + '</b> 👇'); return G.go('mama6', [400, 500], function () { return G.talk([{ who: 'mama6', line: 'L6_01' }, { who: 'mama6', line: 'L6_02' }]); }); })
      .then(function () { return G.check('Who is coming over today?', [{ label: Z('miao'), img: 'miao_wave', ok: true }, { label: Z('yun'), img: 'yun_stand' }, { label: Z('yeye'), img: 'grandpa_stand' }]); })
      .then(function () { return G.narrate('So many chores! Help <b>' + Z('mama') + '</b> start her list.'); })
      .then(function () { return G.write('w6_shi', 'Mom\'s list: things to do'); })
      .then(function () { return G.talk([{ who: 'hero', line: 'L6_03' }]); })
      .then(function () { G.setGoal('<b>' + Z('gege') + '</b> is smiling… What does he want? 👇'); return G.go('gege6', [590, 500], function () { return G.talk([{ who: 'gege6', line: 'L6_04', keep: 'boy_wink' }]); }); })
      .then(function () { return G.check('What did <b>' + Z('gege') + '</b> say?', [{ label: 'You can do it!' }, { label: 'You are little. You can\'t!', ok: true }, { label: 'Let\'s go and play!' }]); })
      .then(function () { return G.write('w6_ke', 'He said: "BUT you are little!" Write the first part of "but".'); })
      .then(function () {
        return G.lesson('<div class="adv-l-two"><div><div class="adv-l-mid">' + Z('hui') + '</div><p><b>' + Z('hui') + '</b> + an action = I <b>can</b> (I learned how).</p><p class="adv-l-ex">' + Z('iwash') + '<br><i>I can wash clothes.</i></p></div>' +
          '<div><div class="adv-l-mid">' + Z('bie') + '</div><p><b>' + Z('bie') + '</b> + an action = <b>don\'t</b>!</p><p class="adv-l-ex">' + Z('dontsay') + '<br><i>Don\'t say I\'m little.</i></p></div></div>');
      })
      .then(function () { return G.write('w6_hui', 'Answer him: I CAN do it!'); })
      .then(function () { return G.write('w6_bie', 'Now tell him: DON\'T say that!'); })
      .then(function () { G.pose('hero_mad'); return G.talk([{ who: 'hero', line: 'L6_05' }]); })
      .then(function () { G.setImg(ents.gege6, 'boy_amazed'); G.setGoal('Go and tell <b>' + Z('mama') + '</b> what you can do 👇'); return G.go('mama6', [400, 500], function () { return G.talk([{ who: 'mama6', line: 'L6_06' }, { who: 'hero', line: 'L6_07' }]); }); })
      .then(function () {
        return G.pick('You made a promise! Tap the <b>2</b> chores you said you can do.', [
          { img: 'o_toybox', zh: D.ui.room, ok: true }, { img: 'i_bag', zh: D.ui.shop }, { img: 'o_tub', zh: D.ui.wash, ok: true }], 2, function () { return 'You did not say that one. Look again! 👀'; });
      })
      .then(function () { return won(2); });
  }

  /* ---------- part 2: carry everything to its place ---------- */
  var THINGS = {
    book: { hero: 'hero_books', place: 'shelf' }, toy: { hero: 'hero_catch', place: 'box' }, clothes: { hero: 'hero_clothes', place: 'mama6' }
  };
  function part2() {
    part(2); G.room('r_bed'); bag(0);
    G.addHero(380, 520, HERO); G.person('mama6', 235, 455, { img: 'mama_basket' }); G.person('gege6', 530, 418, { img: 'boy_wink' });
    G.zone('shelf', 712, 333, 190, 300, D.ui.book, 248); ents.shelf.mh = 215; G.zone('box', 905, 343, 150, 130, D.ui.toy, 118);
    var floor = [['t1', 'book', 'o_books', 392, 548, 74], ['t2', 'toy', 'i_bear', 600, 560, 84], ['t3', 'clothes', 'o_clothes', 745, 556, 78],
                 ['t4', 'book', 'o_books', 850, 580, 70], ['t5', 'toy', 'i_car', 100, 560, 58], ['t6', 'clothes', 'o_shirtdirty', 250, 566, 74]];
    floor.forEach(function (f) { G.ent(f[0], { img: f[2], x: f[3], y: f[4], h: f[5], cls: 'adv-thing' }); });
    var left = floor.slice(), placed = { book: 0, toy: 0, clothes: 0 };
    function count() { G.setGoal('Tidy up! Tap a thing on the floor. <b>' + (6 - left.length) + ' / 6</b>'); }
    function round() {   // pick up one thing, bring it to the right place
      return new Promise(function (resolve) {
        G.clearGoals(); count();
        left.forEach(function (f) {
          G.goal(f[0], [f[3] < 180 ? f[3] + 90 : f[3] - 80, f[4] - 14], function () {
            var kind = f[1], th = THINGS[kind];
            G.clearGoals(); G.remove(f[0]); left = left.filter(function (q) { return q !== f; });
            FX.pop(); G.setCarry({ img: th.hero, thing: kind === 'toy' ? f[2] : null });
            A.say(D.ui[kind], false);
            G.setGoal('Where does it go? Read the signs: <b>' + Z('book') + '</b>, <b>' + Z('toy') + '</b> or <b>' + Z('clothes') + '</b>?');
            [['shelf', [640, 420]], ['box', [820, 420]], ['mama6', [385, 480]]].forEach(function (p) {
              G.goal(p[0], p[1], function () {
                if (p[0] !== th.place) { FX.oops(); G.setGoal('Not here! Read the sign again 👀 You are holding: <b>' + Z(kind) + '</b>'); return; }
                G.clearGoals(); G.setCarry(null); FX.ding(); placed[kind]++;
                if (kind === 'book') G.ent('in' + f[0], { img: 'o_bookrow', x: 712, y: placed.book === 1 ? 257 : 194, h: 54, flat: true, cls: 'adv-still' });
                if (kind === 'toy') G.ent('in' + f[0], { img: f[2], x: placed.toy === 1 ? 880 : 934, y: 252, h: f[2] === 'i_bear' ? 74 : 52, flat: true, cls: 'adv-still' });
                return afterPlace(6 - left.length).then(resolve);
              });
            });
          });
        });
      });
    }
    function afterPlace(n) {   // a little writing every now and then, not after every toy
      if (n === 2) return G.write('w6_shou', 'You are doing it! Write: to tidy up');
      if (n === 4) return G.write('w6_shi2', 'Almost done! Write the other half.');
      return Promise.resolve();
    }
    function rounds() { return left.length ? round().then(rounds) : Promise.resolve(); }
    return G.stageCard(2, D.ui.room, 'Your promise number 1. Oh no… look at that room!')
      .then(function () { return G.talk([{ who: 'hero', line: 'L6_08' }, { who: 'gege6', line: 'L6_09', keep: 'boy_wink' }, { who: 'hero', line: 'L6_10' }]); })
      .then(function () { return G.narrate('Tap a thing to <b>pick it up</b>. Then read the signs and bring it to the right place!'); })
      .then(rounds)
      .then(function () { G.setGoal('All tidy! ✨'); bag(1); G.pose('hero_cheer', 1500); FX.confetti({ x: 0.5, y: 0.4, n: 60 }); return G.wait(900); })
      .then(function () { return G.narrate('Make a sign for your door! The second character is a riddle:<br><span class="adv-riddle">' + Z('men') + ' + ' + Z('ri') + ' = ?</span><br>A sun (' + Z('ri') + ') peeks through the door (' + Z('men') + ').', 'Try it ▶'); })
      .then(function () { return G.write('w6_fang', 'The door sign: my ROOM'); })
      .then(function () { return G.write('w6_jian', 'The riddle! Put the sun inside the door.'); })
      .then(function () { return G.build('room6'); })
      .then(function () { G.setImg(ents.gege6, 'boy_amazed'); return G.talk([{ who: 'gege6', line: 'L6_11', keep: 'boy_amazed' }]); })
      .then(function () { return won(3); });
  }

  /* ---------- part 3: wash, then feed ---------- */
  function scrub() {   // rub the mud off with a finger
    var m = G.modal('<div class="adv-q-title">Rub the mud off! 🫧</div><div class="adv-scrub" id="advscrub"><img src="' + img('o_shirtclean') + '" alt=""><img class="adv-mud" src="' + img('o_shirtdirty') + '" alt=""></div>' +
      '<div class="adv-bar"><i id="advbar"></i></div>', 'adv-scrubcard');
    return new Promise(function (resolve) {
      var box = $('advscrub'), p = 0, last = null, since = 99, done = false;
      function rub(x, y, d) {
        if (done) return;
        p = Math.min(1, p + d / 1700); since += d;
        m.querySelector('.adv-mud').style.opacity = String(1 - p); $('advbar').style.width = Math.round(p * 100) + '%';
        if (since > 45) { since = 0; var r = box.getBoundingClientRect(), b = document.createElement('span'); b.className = 'adv-bubble'; b.textContent = '🫧'; b.style.left = (x - r.left) + 'px'; b.style.top = (y - r.top) + 'px'; box.appendChild(b); A.later(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 900); FX.tink(); }
        if (p >= 1) { done = true; FX.ding(); FX.confetti({ x: 0.5, y: 0.45, n: 50 }); A.later(function () { G.closeModal(); resolve(); }, 1300); }
      }
      box.addEventListener('pointerdown', function (e) { last = [e.clientX, e.clientY]; try { box.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } rub(e.clientX, e.clientY, 60); });
      box.addEventListener('pointermove', function (e) { if (!last) return; var d = Math.sqrt(Math.pow(e.clientX - last[0], 2) + Math.pow(e.clientY - last[1], 2)); last = [e.clientX, e.clientY]; rub(e.clientX, e.clientY, d); });
      ['pointerup', 'pointercancel'].forEach(function (n) { box.addEventListener(n, function () { last = null; }); });
    });
  }
  function part3() {
    part(3); G.room('r_kitchen'); bag(1);
    G.addHero(520, 520, HERO); G.person('mama6', 215, 470, { img: 'mama_basket' });
    G.ent('tub', { img: 'o_tub', x: 745, y: 470, h: 120 });
    var cat;
    return G.stageCard(3, D.ui.wash, 'Your promise number 2. And someone small is getting hungry…')
      .then(function () { G.setGoal('Talk to <b>' + Z('mama') + '</b> 👇'); return G.go('mama6', [385, 505], function () { return G.talk([{ who: 'mama6', line: 'L6_12', keep: 'mama_basket' }, { who: 'hero', line: 'L6_13' }]); }); })
      .then(function () {
        G.setGoal('Bring the dirty shirt to the water 👇'); G.setCarry({ img: 'hero_clothes' });
        return G.go('tub', [640, 505], function () { G.setCarry(null); G.remove('tub'); G.pose('hero_wash'); return G.write('w6_xi', 'Write: to WASH clothes').then(function () { G.pose('hero_wash'); return scrub(); }); });
      })
      .then(function () { G.pose('hero_cheer', 1500); bag(2); return G.write('w6_hai', 'You tidied your room, and you can ALSO wash!'); })
      .then(function () {
        G.setGoal('What is that sound? 👂'); cat = G.ent('cat', { img: 'cat_run', x: 1080, y: 545, h: 112, flip: true, cls: 'adv-npc' });
        return slide(cat, 800, 545, 1300).then(function () { cat.flip = false; G.place(cat); G.setImg(cat, 'cat_hungry'); cat.h = 128; cat.im.style.height = '128px'; });
      })
      .then(function () { return G.write('w6_mao1', 'Who is here? Write: CAT'); })
      .then(function () { G.setGoal('Go and see what the <b>' + Z('mao1') + '</b> wants 👇'); return G.go('cat', [680, 530], function () {
        return G.pick('The bowl is empty! What does the ' + Z('mao1') + ' need?', [{ img: 'o_hat' }, { img: 'o_bowlfull', ok: true }, { img: 'o_shirt' }], 1); }); })
      .then(function () { return G.talk([{ who: 'hero', line: 'L6_14' }]); })
      .then(function () { return G.write('w6_e', 'The cat is HUNGRY!'); })
      .then(function () { return G.build('cat6'); })
      .then(function () { G.remove('cat'); G.pose('hero_feed'); bag(3); G.setGoal('Yum, yum! 😋'); return G.wait(1800); })
      .then(function () { return G.narrate('The cat is happy! Its fur is so soft.<br><b>' + Z('mao1') + '</b> (cat) and <b>' + Z('mao2') + '</b> (fur) sound almost the same!'); })
      .then(function () { return G.write('w6_mao2', 'Pet the cat! Write: fur'); })
      .then(function () { return G.talk([{ who: 'mama6', line: 'L6_16', keep: 'mama_explain' }]); })
      .then(function () { return won(4); });
  }

  /* ---------- part 4: the torn hat ---------- */
  function sew() {   // tap the three marks to put flowers over the hole
    var m = G.modal('<div class="adv-q-title">Fix the hat! Tap the 3 marks to sew on flowers. 🪡</div><div class="adv-sewbox"><img id="advhat" src="' + img('o_hattorn') + '" alt="">' +
      [[64, 74], [75, 84], [86, 68]].map(function (p) { return '<button class="adv-patch" aria-label="Sew here" style="left:' + p[0] + '%;top:' + p[1] + '%"></button>'; }).join('') + '</div>', 'adv-sewcard');
    return new Promise(function (resolve) {
      var n = 0;
      Array.prototype.forEach.call(m.querySelectorAll('.adv-patch'), function (b) {
        b.onclick = function () {
          if (b.classList.contains('done')) return;
          b.classList.add('done'); b.textContent = '🌸'; FX.ding(); n++;
          if (n === 3) A.later(function () { $('advhat').src = img('o_hat'); m.querySelector('.adv-sewbox').classList.add('fixed'); FX.confetti({ x: 0.5, y: 0.45, n: 60 }); A.later(function () { G.closeModal(); resolve(); }, 1700); }, 700);
        };
      });
    });
  }
  function chase() {   // it hops away twice; the third time she catches it (no hurry, no way to lose)
    var spots = [[840, 548], [150, 552], [520, 440]], i = 0, cat = ents.cat;
    function next() {
      var s = spots[i]; G.setImg(cat, 'cat_run'); cat.flip = s[0] < cat.x; G.place(cat);
      return slide(cat, s[0], s[1], 850).then(function () {
        G.setGoal(i === 0 ? 'Catch the <b>' + Z('mao1') + '</b>! 👇' : i === 1 ? 'So close! It ran away again 😹' : 'One more time! 👇');
        return G.go('cat', [s[0] < 500 ? s[0] + 130 : s[0] - 130, s[1] - 6], function () { FX.pop(); if (++i < 3) G.pose('hero_wow', 900); });
      }).then(function () { return i < 3 ? next() : null; });
    }
    return next();
  }
  function part4() {
    part(4); G.room('r_living'); bag(3);
    G.addHero(430, 525, HERO); G.person('gege6', 190, 465, { img: 'boy_thumbs' });
    var miao, cat;
    return G.stageCard(4, D.ui.coming, 'Ding-dong! Your friend is at the door.')
      .then(function () { G.setGoal('Say hello to <b>' + Z('miao') + '</b>!'); miao = G.person('miao', 805, 300, { flip: true }); FX.ding(); return G.wait(700); })
      .then(function () { return slide(miao, 690, 500, 1200); })
      .then(function () { return G.talk([{ who: 'miao', line: 'L6_17' }, { who: 'hero', line: 'L6_18' }]); })
      .then(function () { G.setGoal('Uh-oh… 🐾'); cat = G.ent('cat', { img: 'cat_run', x: -80, y: 552, h: 112, cls: 'adv-npc' }); return slide(cat, 800, 540, 1500); })
      .then(function () { FX.oops(); miao.im.src = img('miao_sad'); D.people.miao.talk = D.people.miao.img = 'miao_sad'; G.stage.classList.add('adv-shake'); return G.wait(700); })
      .then(function () { G.stage.classList.remove('adv-shake'); return G.talk([{ who: 'miao', line: 'L6_20', keep: 'miao_sad' }]); })
      .then(function () { return G.check('What happened?', [{ label: 'Torn by the cat', img: 'o_hattorn', ok: true }, { label: 'Wet', img: 'o_tub' }, { label: 'Hungry cat', img: 'cat_hungry' }]); })
      .then(function () { return G.write('w6_po', 'The hat is TORN!'); })
      .then(function () { return G.write('w6_gan', 'Quick! CHASE the cat!'); })
      .then(chase)
      .then(function () { G.remove('cat'); G.pose('hero_cat'); return G.write('w6_bao4', 'You got it! Hold it in your arms.'); })
      .then(function () { cat = G.ent('cat', { img: 'cat_sorry', x: 330, y: 555, h: 118, cls: 'adv-npc' }); G.setGoal('Go back to <b>' + Z('miao') + '</b> 👇'); return G.go('miao', [555, 525], function () { return G.talk([{ who: 'hero', line: 'L6_21' }]); }); })
      .then(function () { return G.check('Your cat tore her hat. What is the kind thing to do?', [{ label: 'Go and play' }, { label: 'Fix the hat for her', ok: true }, { label: 'Say: it was not me!' }]); })
      .then(sew)
      .then(function () { D.people.miao.talk = D.people.miao.img = 'miao_happy'; G.setImg(miao, 'miao_happy'); bag(4); return G.talk([{ who: 'miao', line: 'L6_22', keep: 'miao_happy' }]); })
      .then(function () { G.person('baba6', 885, 440, { flip: true }); return G.talk([{ who: 'gege6', line: 'L6_23', keep: 'boy_thumbs' }]); })
      .then(function () { return G.build('end6'); })
      .then(function () { return G.talk([{ who: 'baba6', line: 'L6_24' }]); })
      .then(function () {
        G.pose('hero_jump'); ['gege6', 'miao', 'baba6'].forEach(function (k) { ents[k].el.classList.add('adv-party'); }); FX.confetti({ x: 0.5, y: 0.3, n: 120 });
        return G.wait(1800);
      })
      .then(function () {
        var m = G.modal('<div class="adv-q-title">' + Z('list') + '</div><div class="adv-list adv-list6">' + [['o_bookrow', 'room'], ['o_shirt', 'wash'], ['o_bowlfull', 'feed'], ['o_hat', 'sorry']].map(function (r) {
          return '<div class="adv-li"><img src="' + img(r[0]) + '" alt=""><span>' + Z(r[1]) + '</span></div>'; }).join('') + '</div><div class="adv-q">' + Z('alot') + '</div><div class="startrow"><button class="btn primary big" id="advok">OK ▶</button></div>', 'adv-listcard');
        return new Promise(function (r) { $('advok').onclick = function () { FX.pop(); G.closeModal(); r(m); }; });
      })
      .then(function () { return G.finish({ emoji: '🧹', title: G.T({ s: '我会做的事真不少！', t: '我會做的事真不少！' }), accent: '#7c8cf0', line: 'You tidied the room, washed the clothes, fed the cat and fixed the hat!' }); });
  }

  D.people.miao.talk = D.people.miao.img = 'miao_wave';   // back to the happy face when the level is played again
  G.run([part1, part2, part3, part4]);
};
