/* Adventures, level 9 = 小好奇 (Lesson 9 为什么): Yunyun's little brother asks why, why, why. Then it gets dark... */
(window.ADV_LEVELS = window.ADV_LEVELS || {}).l9 = function (G) {
  'use strict';
  var K = window.ADV_KIT(G), Z = K.Z, ui = G.D.ui, say = K.say, FX = G.FX, HERO = 262, BAG = 'o_leafboat a_bird o_flash o_notebook', P = G.D.people;
  K.start('didi_ask didi_point didi_cry didi_jump yun_wave lao_stand lao_explain lao_clap o_leafboat o_flash a_bird a_fish a_dog hero_up');
  function mood(n) { P.didi.img = P.didi.talk = n; if (G.ents.didi) K.look('didi', n); }

  async function part1() {
    K.part(1); mood('didi_ask'); G.room('r_park'); K.bag(BAG, 0);
    G.addHero(500, 550, HERO); G.person('yunb', 200, 510, {}); G.person('didi', 340, 540, {});
    await G.stageCard(1, ui.xhq, 'Someone at the park has a LOT of questions.');
    await K.go('Talk to ' + Z('yunyun'), 'yunb', [500, 550], function () { return say('yunb L9_01'); });
    await G.write('w9_di', 'Her little BROTHER'); await say('didi L9_02');
    await K.ask('What does ' + Z('liangliang') + ' want to know?', [{ label: 'Why river water flows', ok: true }, { label: 'Why rivers are blue' }, { label: 'Where the fish are' }]);
    await G.write('w9_he', 'A RIVER'); await say('hero L9_03');
    await K.choose('Test it! Where do you put the leaf boat so it sails a long way?', [{ img: 'o_leafboat', zh: ui.di }, { img: 'o_leafboat', zh: ui.gao, ok: true }], 1, function () { return 'From the low place it cannot go far. Try the other one!'; });
    var leaf = G.ent('leaf', { img: 'o_leafboat', x: 225, y: 130, h: 40, flat: true }); G.setGoal('Watch the leaf boat! 🍃'); mood('didi_point');
    await K.slide(leaf, 330, 250, 1300); await K.slide(leaf, 480, 300, 1300); await K.slide(leaf, 700, 325, 1500);
    await G.write('w9_liu', 'The water FLOWS'); await G.write('w9_dong', 'and MOVES');
    await K.two(['cdao', '<b>cóng… dào…</b> = from… to…', 'shuicong', 'Water flows from high to low.'], ['weishenme', '<b>Why…?</b> goes before what happens', 'whyfish', 'Why can\'t fish fly?']);
    await G.write('w9_cong', 'FROM high to low'); await G.write('w9_di2', 'From high to LOW'); await G.build('b9a');
    mood('didi_jump'); await say('didi L9_05'); return K.won(2);
  }

  async function part2() {
    K.part(2); mood('didi_ask'); G.room('r_park'); K.bag(BAG, 1);
    G.addHero(560, 550, HERO); G.person('didi', 380, 545, {}); G.person('yunb', 210, 510, {}); G.ent('bird', { img: 'a_bird', x: 760, y: 190, h: 74, flat: true, cls: 'adv-npc' }); G.ent('fish', { img: 'a_fish', x: 720, y: 335, h: 42, flat: true, cls: 'adv-npc' });
    await G.stageCard(2, ui.feiyou, 'One question is answered. Here comes the next one!');
    await K.go('Talk to ' + Z('liangliang'), 'didi', [500, 550], function () { return say('didi L9_06'); });
    await G.write('w9_neng', 'Fish CANNOT fly');
    var dog = G.ent('dog', { img: 'a_dog', x: 1080, y: 560, h: 120, flip: true, cls: 'adv-npc' }); await K.slide(dog, 800, 560, 1200);
    await K.sort('Can it fly, or can it swim?', [{ img: 'a_bird', zh: ui.xiaoniao, bin: 0 }, { img: 'a_fish', zh: ui.xiaoyu, bin: 1 }, { img: 'a_dog', zh: ui.xiaogou, bin: 1 }], [{ zh: ui.fei, en: 'fly' }, { zh: ui.you, en: 'swim' }], 'Does it have wings? 👀');
    await G.write('w9_fei', 'Up in the sky: FLY'); await G.write('w9_you', 'In the water: SWIM'); await G.build('b9b');
    mood('didi_jump'); await say('didi L9_08');
    await K.ask('Which animal does he say can swim too?', [{ label: 'The bird', img: 'a_bird' }, { label: 'The puppy', img: 'a_dog', ok: true }, { label: 'The fish', img: 'a_fish' }]);
    return K.won(3);
  }

  async function part3() {
    K.part(3); mood('didi_cry'); G.room('r_dusk'); K.bag(BAG, 2);
    G.addHero(420, 550, HERO); G.person('yunb', 230, 520, {});
    await G.stageCard(3, ui.tianhei, 'The sun is going down, and someone is missing!');
    await say('yunb L9_09'); await G.write('w9_ye', 'It is NIGHT');
    G.person('didi', 850, 500, { flip: true }); G.ent('bush', { img: 'd_hedge', x: 850, y: 545, h: 100 });
    await K.choose('It is dark. What do you need to find him?', [{ img: 'i_cake' }, { img: 'o_flash', ok: true }, { img: 'o_trophy' }]);
    await K.go('Listen… someone is crying 😢', 'bush', [690, 550], function () { G.remove('bush'); return say('didi L9_10 didi_cry'); });
    await G.write('w9_xiang', 'He MISSES home'); await G.write('w9_ji', 'Don\'t WORRY!'); await say('hero L9_11'); await G.write('w9_guang', 'A little LIGHT');
    mood('didi_ask'); await K.ask('Home is down by the lake. Which way does the river water go?', [{ label: 'Up the hill' }, { label: 'Down to the low place', ok: true }, { label: 'It does not move' }], 'Use what you learned!');
    await say('hero L9_12'); G.ents.didi.flip = false; G.place(G.ents.didi);
    var stops = [['s1', 640, 450], ['s2', 810, 470]];
    for (var i = 0; i < stops.length; i++) { var s = stops[i]; G.ent(s[0], { img: 'o_leafboat', x: s[1], y: s[2], h: 44, cls: 'adv-thing' }); await K.go('Follow the river! Tap the leaf', s[0], [s[1] - 40, s[2] + 20], function () { G.remove(s[0]); FX.tink(); }); }
    G.room('r_night'); G.ent('home', { img: 'b_home', x: 800, y: 450, h: 270, flat: true }); G.addHero(500, 555, HERO); mood('didi_jump'); G.person('didi', 350, 550, {}); G.person('yunb', 200, 520, {});
    await say('yunb L9_13'); await G.narrate('You used what you learned: water flows <b>from high to low</b>. It led you home!'); return K.won(4);
  }

  async function part4() {
    K.part(4); mood('didi_ask'); G.room('r_class'); K.bag(BAG, 3);
    G.addHero(740, 550, HERO); G.person('lao', 190, 500, {}); G.person('didi', 560, 548, {}); G.person('yunb', 880, 520, { flip: true });
    await G.stageCard(4, ui.wenti, 'The next day: bring your questions to the teacher!');
    await K.go('Talk to ' + Z('laoshi'), 'lao', [370, 550], function () { return say('lao L9_14'); });
    await say('didi L9_15'); await G.write('w9_shi', 'The TIME when it is dark'); await G.write('w9_guai', 'A STRANGE question… or a great one?');
    await say('lao L9_16 lao_clap', 'lao L9_17');
    await K.choose('When it is dark here, where is the sun?', [{ img: 'o_flash' }, { img: 'o_earth', ok: true }, { img: 'o_moon' }], 1, function () { return 'The teacher said: on the other side of…? 👀'; });
    await G.build('b9c'); await G.write('w9_zhang', 'When you GROW UP');
    await say('didi L9_19', 'lao L9_20 lao_clap'); mood('didi_point'); await say('didi L9_21');
    await K.ask('What does the teacher tell him to do?', [{ label: 'Stop asking' }, { label: 'Ask, think and learn more', ok: true }, { label: 'Go to sleep' }]);
    await say('yunb L9_22'); mood('didi_jump'); K.bag(BAG, 4); await K.party(['didi', 'yunb', 'lao']);
    return G.finish({ emoji: '❓', title: G.T(ui.xhq) + '！', accent: '#6bbf59', line: 'You raced a leaf boat, found Liangliang in the dark and asked the teacher a great question!' });
  }
  G.run([part1, part2, part3, part4]);
};
