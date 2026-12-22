/* Adventures, level 2 = 这是谁的书 (Lesson 2 我长大了): things all over the classroom floor, and a letter with no name on it. */
(window.ADV_LEVELS = window.ADV_LEVELS || {}).l2 = function (G) {
  'use strict';
  var K = window.ADV_KIT(G), Z = K.Z, ui = G.D.ui, say = K.say, FX = G.FX, HERO = 262, BAG = 'o_redbook o_pen o_letter o_bookrow';
  K.start('dong_wave dong_shy dong_jump lao_stand lao_explain lao_clap yun_wave o_redbook o_pen o_notebook o_letter o_pencil o_books');

  async function part1() {
    K.part(1); G.room('r_class'); K.bag(BAG, 0);
    G.addHero(420, 545, HERO); G.person('lao', 170, 500, {}); G.person('dong', 860, 520, { flip: true });
    var floor = [['f1', 'o_redbook', 560, 565, 58], ['f2', 'o_pen', 690, 555, 56], ['f3', 'o_notebook', 320, 572, 58]];
    floor.forEach(function (f) { G.ent(f[0], { img: f[1], x: f[2], y: f[3], h: f[4], cls: 'adv-thing' }); });
    await G.stageCard(1, ui.jiaoshi, 'Who made this mess in the classroom?');
    await say('dong L2_01'); await G.write('w2_jiao', 'The classroom: first half'); await G.write('w2_shi', 'The classroom: second half'); await G.write('w2_li', 'IN the classroom');
    await say('lao L2_02', 'hero L2_03'); await G.write('w2_dou', 'They are ALL on the floor'); await G.write('w2_qing', 'PLEASE… may I ask?');
    G.setGoal('Pick up the <b>3 things</b> 👇'); var n = 0;
    await G.gather(floor.map(function (f) { return { id: f[0], spot: [f[2] - 40, f[3] - 6], fn: function () { G.remove(f[0]); FX.pop(); n++; G.setGoal('Picked up: <b>' + n + ' / 3</b>'); } }; }));
    await K.two(['zhe', '<b>zhè</b> = this (close to me)', 'thisb', 'This is a book.'], ['na', '<b>nà</b> = that (over there)', 'thatb', 'That is a book.']);
    return K.won(2);
  }

  async function part2() {
    K.part(2); G.room('r_class'); K.bag(BAG, 0);
    G.addHero(400, 550, HERO); G.person('lao', 160, 500, {}); G.person('dong', 610, 535, {}); G.person('yunb', 860, 525, { flip: true });
    await G.stageCard(2, ui.shuide, 'Be a detective. Find the owner of each thing!');
    await K.go('You have a red book. Ask ' + Z('dong'), 'dong', [470, 550], function () { return say('hero L2_04', 'dong L2_05'); });
    await G.write('w2_bu', 'NOT his!'); await K.go('Ask ' + Z('yunyun'), 'yunb', [735, 555], function () { return G.build('b2a'); });
    await say('yunb L2_07'); await G.write('w2_shu', 'Her red BOOK'); await G.write('w2_ma', 'The word that makes a question'); K.bag(BAG, 1);
    await K.go('Now the black pen. Ask ' + Z('dong'), 'dong', [470, 550], function () { return say('hero L2_08'); });
    await G.write('w2_na', 'THAT is…?'); await G.build('b2b');
    await K.choose('So who gets the black pen?', [{ img: 'yun_wave', zh: ui.yunyun }, { img: 'dong_wave', zh: ui.dong }, { img: 'lao_stand', zh: ui.laoshi, ok: true }], 1, function () { return 'Not hers, he said. Whose is it? 👀'; });
    await G.write('w2_ta', 'Not HERS'); await K.go('Give it back to the ' + Z('laoshi'), 'lao', [310, 550], function () { return say('lao L2_10'); });
    await G.write('w2_bi', 'The teacher\'s black PEN'); K.bag(BAG, 2); return K.won(3);
  }

  async function part3() {
    K.part(3); G.room('r_class'); K.bag(BAG, 2);
    G.addHero(420, 550, HERO); G.person('yunb', 720, 530, { flip: true }); G.ent('nb', { img: 'o_notebook', x: 560, y: 565, h: 66, cls: 'adv-thing' });
    await G.stageCard(3, ui.xin2, 'One notebook is left, and there is a letter inside!');
    await say('hero L2_11', 'yunb L2_12'); await G.write('w2_ben', 'A notebook: first half'); await G.write('w2_zi', 'A notebook: second half');
    await K.go('Open the notebook', 'nb', [500, 560], function () { G.setImg(G.ents.nb, 'o_letter'); FX.pop(); return G.wait(700); });
    await G.narrate('A letter fell out, with <b>no name</b>. Read it. Who wrote it?');
    await say('hero L2_13', 'hero L2_14');
    await K.ask('What did the writer do before?', [{ label: 'Threw books and pens around', img: 'o_books', ok: true }, { label: 'Drew pictures', img: 'yun_draw' }, { label: 'Lost a hat', img: 'o_hat' }]);
    await say('hero L2_15', 'hero L2_16'); await G.write('w2_hai', 'I ALSO want to…'); await say('hero L2_17'); await G.write('w2_xin', 'Don\'t worry! Put your HEART at rest');
    await K.choose('Clue: books and pens were on the floor today too. It is not ' + Z('yunyun') + '\'s notebook. Who wrote the letter?', [{ img: 'lao_stand', zh: ui.laoshi }, { img: 'yun_wave', zh: ui.yunyun }, { img: 'dong_shy', zh: ui.dong, ok: true }], 1, function () { return 'A child who used to throw things around… 👀'; });
    K.bag(BAG, 3); return K.won(4);
  }

  async function part4() {
    K.part(4); G.room('r_class'); K.bag(BAG, 3);
    G.addHero(420, 550, HERO); G.person('dong', 640, 535, { img: 'dong_shy', flip: true }); G.person('yunb', 860, 525, { flip: true }); G.person('lao', 180, 500, {});
    await G.stageCard(4, ui.shoushi2, 'Bring the notebook back, and be a good friend.');
    await K.go('Talk to ' + Z('dong'), 'dong', [500, 550], function () { return say('hero L2_18', 'dong L2_19 dong_shy'); });
    await K.ask('How does ' + Z('dong') + ' feel?', [{ label: 'Hungry' }, { label: 'Sorry about the mess', ok: true }, { label: 'Angry at you' }], 'What do you think?');
    await say('hero L2_20');
    await K.sort('Tidy up together! Where does it go?', [{ img: 'o_redbook', bin: 0 }, { img: 'o_pencil', bin: 1 }, { img: 'o_books', bin: 0 }, { img: 'o_pen', bin: 1 }], [{ zh: ui.shu }, { zh: ui.bi }], 'Can you read it, or write with it? 👀');
    K.look('dong', 'dong_jump'); K.bag(BAG, 4); await say('yunb L2_21', 'lao L2_22'); await G.write('w2_jiang', 'TELL everyone!'); await G.build('b2c');
    await K.party(['dong', 'yunb', 'lao']);
    return G.finish({ emoji: '📕', title: G.T({ s: '你真的长大了！', t: '你真的長大了！' }), accent: '#d9534f', line: 'You found every owner, solved the letter mystery and helped Dongdong tidy up!' });
  }
  G.run([part1, part2, part3, part4]);
};
