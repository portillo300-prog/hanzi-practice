/* Adventures, level 4 = 找朋友 (Lesson 4 讲礼貌): a bump in the schoolyard, a lonely new girl, and the polite words that fix it. */
(window.ADV_LEVELS = window.ADV_LEVELS || {}).l4 = function (G) {
  'use strict';
  var K = window.ADV_KIT(G), Z = K.Z, ui = G.D.ui, say = K.say, FX = G.FX, HERO = 262, BAG = 'miao_wave o_pen o_note o_star', P = G.D.people;
  K.start('miao_wave miao_lonely miao_happy lao_stand lao_explain lao_clap dong_wave dong_jump yun_wave hero_shy o_pen o_hand');
  function mood(n) { P.miao.img = P.miao.talk = n; if (G.ents.miao) K.look('miao', n); }

  async function part1() {
    K.part(1); mood('miao_lonely'); G.room('r_yard'); K.bag(BAG, 0);
    G.addHero(200, 550, HERO); G.person('miao', 640, 540, { flip: true });
    await G.stageCard(1, ui.dbq, 'You run into the schoolyard and… oh no!');
    await K.go('Run across the yard!', 'miao', [540, 555], function () { FX.oops(); G.stage.classList.add('adv-shake'); G.pose('hero_shy'); return K.slide(G.ents.miao, 700, 540, 700); }); G.stage.classList.remove('adv-shake');
    await K.choose('Bump! You ran into her. What do you say?', [{ img: 'i_gift', zh: ui.xiexie }, { img: 'hero_shy', zh: ui.dbq, ok: true }, { img: 'hero_wave', zh: ui.zaijian }], 1, function () { return 'You bumped into her. Say sorry! 👀'; });
    await say('hero L4_01'); await G.write('w4_dui', 'SORRY: first character'); await G.write('w4_qi', 'SORRY: last character');
    mood('miao_wave'); await say('miao L4_02'); await G.write('w4_mei', 'IT\'S OK: first character'); await G.write('w4_guan', 'IT\'S OK: middle character'); await G.write('w4_xi', 'IT\'S OK: last character');
    mood('miao_lonely'); await say('hero L4_03', 'miao L4_04');
    await K.ask('Why is ' + Z('miao') + ' sad?', [{ label: 'She has no friends', ok: true }, { label: 'She is hungry' }, { label: 'She lost her hat' }]);
    await G.write('w4_zuo', 'Let\'s BE friends!'); await G.build('b4a'); mood('miao_happy'); await say('miao L4_06'); return K.won(2);
  }

  async function part2() {
    K.part(2); mood('miao_wave'); G.room('r_class'); K.bag(BAG, 1);
    G.addHero(480, 550, HERO); G.person('miao', 680, 540, { flip: true }); G.person('lao', 190, 500, {});
    await G.stageCard(2, ui.limao, 'Show your new friend the classroom. Remember your polite words!');
    await K.go('Say hello to the ' + Z('laoshi'), 'lao', [340, 550], function () { return say('lao L4_07'); });
    await G.write('w4_qing', 'PLEASE sit down'); await say('miao L4_08'); await G.write('w4_xie', 'THANK you!');
    await G.narrate(Z('miao') + ' has no pen! What can you do?');
    await K.go('Give her your pen', 'miao', [550, 555], function () { return say('hero L4_09', 'miao L4_10'); });
    await G.write('w4_yong', 'She can USE your pen');
    await K.sort('Which polite words fit?', [{ img: 'o_pen', bin: 0 }, { img: 'hero_shy', bin: 1 }, { img: 'i_gift', bin: 0 }], [{ zh: ui.xiexie, en: 'Someone gives you something' }, { zh: ui.dbq, en: 'You made a mistake' }], 'Is it a present, or a mistake? 👀');
    await K.two(['dbq', '<b>duìbuqǐ</b> = I\'m sorry', 'mgx', 'The answer: It\'s OK.'], ['xiexie', '<b>xièxie</b> = thank you', 'bukeqi', 'The answer: You\'re welcome.']);
    await G.write('w4_ji', 'REMEMBER your polite words!'); K.bag(BAG, 2); return K.won(3);
  }

  async function part3() {
    K.part(3); mood('miao_wave'); G.room('r_yard'); K.bag(BAG, 2);
    G.addHero(380, 555, HERO); G.person('miao', 200, 540, {}); G.person('yunb', 620, 535, { flip: true }); G.person('dong', 820, 540, { flip: true });
    await G.stageCard(3, ui.zhaopy, 'Recess! There is a song for finding friends.');
    await say('yunb L4_11'); await G.write('w4_pai', 'CLAP your hands');
    await K.spots('Clap to the beat! Tap all 4 marks.', 'lao_clap', [[14, 22], [86, 22], [14, 66], [86, 66]], '👏');
    await say('yunb L4_12'); await G.build('b4b'); await G.write('w4_la', 'HOLD hands'); await say('miao L4_14'); await G.write('w4_zhe', 'We are singING');
    await K.order('Remember the song game! What did you do?', [{ img: 'lao_clap', zh: ui.paishou }, { img: 'yun_hug', zh: ui.lashou }], 'What did you do first, clap or hold hands? 👀');
    mood('miao_happy'); ['miao', 'yunb', 'dong'].forEach(function (k) { G.ents[k].el.classList.add('adv-party'); }); await G.wait(1500); K.bag(BAG, 3); return K.won(4);
  }

  async function part4() {
    K.part(4); mood('miao_happy'); G.room('r_yard'); K.bag(BAG, 3);
    G.addHero(450, 555, HERO); G.person('miao', 640, 540, { flip: true }); G.person('lao', 190, 505, {}); G.person('yunb', 840, 535, { flip: true });
    await G.stageCard(4, ui.zaijian, 'The day is almost over. How does your new friend feel now?');
    await say('miao L4_15');
    await K.ask('What changed for ' + Z('miao') + '?', [{ label: 'Now she has a pet' }, { label: 'Now she is hungry' }, { label: 'Now she has friends', ok: true }]);
    await say('lao L4_16 lao_clap'); await G.write('w4_hai', 'You are good CHILDREN');
    await say('miao L4_17'); await G.write('w4_zai', 'See you AGAIN!'); await G.build('b4c');
    await K.ask('When will you all meet again?', [{ label: 'Tomorrow', ok: true }, { label: 'Next year' }, { label: 'Tonight' }]);
    K.bag(BAG, 4); await K.party(['miao', 'yunb', 'lao']);
    return G.finish({ emoji: '🤝', title: G.T(ui.pengyou) + '！', accent: '#4fb3a5', line: 'You said sorry, shared your pen, played the friend song and made a new friend!' });
  }
  P.miao.img = P.miao.talk = 'miao_wave';
  G.run([part1, part2, part3, part4]);
};
