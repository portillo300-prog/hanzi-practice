/* Adventures, level 3 = 他是谁 (Lesson 3 放学了): a secret guest is coming this afternoon. Then the drawing comes alive! */
(window.ADV_LEVELS = window.ADV_LEVELS || {}).l3 = function (G) {
  'use strict';
  var K = window.ADV_KIT(G), Z = K.Z, ui = G.D.ui, say = K.say, FX = G.FX, HERO = 262, BAG = 'o_schoolbag hero_magnify o_pencil a_hen';
  K.start('dong_wave dong_jump yun_wave yun_draw boy_wink boy_thumbs mama_explain a_hen a_duck hero_hmm hero_magnify o_schoolbag');

  async function part1() {
    K.part(1); G.room('r_class'); K.bag(BAG, 0);
    G.addHero(400, 550, HERO); G.person('dong', 640, 535, { flip: true });
    await G.stageCard(1, ui.fangxue, 'Ding-ding! School is out. Something nice happens today…');
    await K.go('Talk to ' + Z('dong'), 'dong', [500, 550], function () { return say('dong L3_01 dong_jump'); });
    await G.write('w3_fang', 'School is OUT'); await G.write('w3_jin', 'TODAY');
    await K.order('Put the days in order!', [{ img: 'o_schoolbag', zh: ui.xq4 }, { img: 'o_schoolbag', zh: ui.xq5 }, { img: 'o_star', zh: ui.xq6 }], 'Look at the number: 4, 5, 6 👀');
    await G.write('w3_xing', 'Friday: first character'); await G.write('w3_qi', 'Friday: middle character');
    G.room('r_living'); G.addHero(480, 550, HERO); G.person('mama6', 220, 480, {}); G.setGoal('Home! 🏠'); K.bag(BAG, 1);
    await K.go('Talk to ' + Z('mama'), 'mama6', [370, 540], function () { return G.build('b3a'); });
    await K.sort('Before lunch or after lunch?', [{ zh: ui.zaoshang, bin: 0 }, { zh: ui.xiawu, bin: 1 }], [{ zh: ui.shang, en: 'before noon' }, { zh: ui.xia, en: 'after noon' }], 'Look at the first character! 👀');
    await G.write('w3_wu', 'This AFTERNOON'); await say('hero L3_03'); await G.write('w3_shei', 'WHO is it?'); return K.won(2);
  }

  async function part2() {
    K.part(2); G.room('r_living'); K.bag(BAG, 1);
    G.addHero(500, 550, HERO); G.person('mama6', 220, 480, {}); G.person('gege6', 820, 510, { flip: true, img: 'boy_wink' });
    await G.stageCard(2, ui.tashishei, 'It is a secret! Collect clues about the guest.');
    await say('gege6 L3_04 boy_wink'); await G.write('w3_wen', 'To ASK. A mouth at the door!'); await G.write('w3_ting', 'To LISTEN');
    await K.go('Ask ' + Z('mama') + ' for a clue', 'mama6', [370, 540], function () { return say('hero L3_05', 'mama6 L3_06 mama_explain'); });
    await G.write('w3_gao', 'To TELL: first half'); await G.write('w3_su', 'To TELL: second half');
    await K.ask('Clue 1: what does the guest have on her head?', [{ label: 'A hat', img: 'o_hat' }, { label: 'A flower', img: 'd_flowers', ok: true }, { label: 'A star', img: 'o_star' }]);
    await K.go('Ask ' + Z('gege') + ' for a clue', 'gege6', [670, 550], function () { return say('hero L3_07', 'gege6 L3_08 boy_wink'); });
    await K.choose('Clue 1: a flower. Clue 2: she likes to draw. <b>Who is it?</b>', [{ img: 'dong_wave', zh: ui.dong }, { img: 'yun_wave', zh: ui.yunyun, ok: true }, { img: 'miao_wave', zh: ui.miao }], 1, function () { return 'Look at the hair. Is there a flower? 👀'; });
    await say('hero L3_09'); return K.won(3);
  }

  async function part3() {
    K.part(3); G.room('r_living'); K.bag(BAG, 2);
    G.addHero(420, 550, HERO); G.setGoal('Knock, knock! 🚪'); 
    await G.stageCard(3, ui.pengyou, 'Your friend is here!');
    var y = G.person('yunb', 805, 330, { flip: true }); FX.ding(); await G.wait(500); await K.slide(y, 650, 535, 1300); G.setGoal('');
    await say('yunb L3_10', 'hero L3_11'); await G.write('w3_peng', 'FRIEND: two moons side by side'); await G.write('w3_you', 'FRIEND: second half');
    await say('yunb L3_12'); G.ents.yunb.flip = false; G.place(G.ents.yunb); K.look('yunb', 'yun_draw'); await G.build('b3b');
    await K.two(['xian', '<b>xiān</b> = first', 'xianji', 'First draw a chicken.'], ['zai', '<b>zài</b> = then, after that', 'zaiya', 'Then draw a duck.']);
    await K.order('What does ' + Z('yunyun') + ' draw first? What comes next?', [{ img: 'a_hen', zh: ui.ji }, { img: 'a_duck', zh: ui.ya }], 'First… then… Look at the sentence you built! 👀');
    await G.write('w3_xian', 'FIRST'); await G.write('w3_ji', 'A little CHICKEN'); await G.write('w3_zai', 'THEN'); K.bag(BAG, 3); return K.won(4);
  }

  async function part4() {
    K.part(4); G.room('r_living'); K.bag(BAG, 3);
    G.addHero(330, 550, HERO); G.person('yunb', 130, 530, { img: 'yun_draw' }); G.person('gege6', 880, 500, { flip: true });
    await G.stageCard(4, ui.zhege, 'Wait… did the drawing just move?!');
    G.ent('hen', { img: 'a_hen', x: 230, y: 565, h: 92, cls: 'adv-npc' }); FX.confetti({ x: 0.25, y: 0.7, n: 40 }); G.pose('hero_wow', 1500);
    await say('hero L3_14'); await K.chase('hen', [[720, 565], [330, 570], [600, 480]], 'Catch the ' + Z('ji') + '!', true);
    await say('yunb L3_15 yun_wave'); await G.write('w3_hua', 'LISTEN to me!'); await K.slide(G.ents.hen, 430, 570, 900); await say('hero L3_16');
    await K.ask('What does the chicken do now?', [{ label: 'It runs away' }, { label: 'It listens', ok: true }, { label: 'It flies' }]);
    await G.write('w3_xin', 'What a HAPPY day!'); await say('yunb L3_17 yun_wave'); await G.build('b3c');
    await say('yunb L3_19 yun_wave', 'hero L3_20');
    await K.ask('When will you see her again?', [{ label: 'On Saturday' }, { label: 'On Monday', ok: true }, { label: 'On Friday' }]);
    K.bag(BAG, 4); await K.party(['yunb', 'gege6', 'hen']);
    return G.finish({ emoji: '🐔', title: G.T(ui.pengyou) + '！', accent: '#f2b632', line: 'You solved the mystery guest, drew with your friend and caught a runaway chicken!' });
  }
  G.run([part1, part2, part3, part4]);
};
