/* Adventures, level 7 = 两件宝 (Lesson 7): Dad hid two treasures. Hands alone cannot open the chest... */
(window.ADV_LEVELS = window.ADV_LEVELS || {}).l7 = function (G) {
  'use strict';
  var K = window.ADV_KIT(G), Z = K.Z, ui = G.D.ui, say = K.say, FX = G.FX, HERO = 262, BAG = 'o_hand o_scroll o_robot o_mirror';
  K.start('boy_pull boy_fix boy_thumbs boy_amazed hero_hands hero_brain hero_robot hero_read baba_up baba_clap baba_box o_chest o_chestopen o_mirror o_robot o_scroll d_tree');

  async function part1() {
    K.part(1); G.room('r_living'); K.bag(BAG, 0);
    G.addHero(470, 535, HERO); G.person('baba6', 200, 470, {}); G.person('gege6', 850, 500, { flip: true }); G.ent('chest', { img: 'o_chest', x: 650, y: 560, h: 130 });
    await G.stageCard(1, ui.liangbao, 'Dad has a big old chest, and it is locked! What is inside?');
    await K.go('Talk to ' + Z('baba'), 'baba6', [350, 500], function () { return say('baba6 L7_01'); });
    await G.write('w7_liang', 'How many treasures? TWO!');
    await G.write('w7_jian', 'The counting word for things like treasures');
    await G.write('w7_bao', 'Treasure! Jade under a roof.');
    await say('gege6 L7_02');
    await K.ask('What does ' + Z('gege') + ' want to use?', [{ label: 'His two hands', img: 'o_hand', ok: true }, { label: 'A flashlight', img: 'o_flash' }, { label: 'His robot', img: 'o_robot' }]);
    await G.write('w7_shuang', 'A pair of hands');
    G.setGoal('Watch ' + Z('gege') + '… 💪'); G.ents.gege6.flip = false; K.look('gege6', 'boy_pull'); await K.slide(G.ents.gege6, 780, 545, 700); G.setGoal('');
    G.stage.classList.add('adv-shake'); FX.oops(); await G.wait(800); G.stage.classList.remove('adv-shake');
    await say('gege6 L7_03 boy_amazed', 'baba6 L7_04');
    await K.ask('What does Dad tell you to use?', [{ label: 'A pencil', img: 'o_pencil' }, { label: 'Your brain', img: 'o_brain', ok: true }, { label: 'More hands', img: 'o_hand' }]);
    await G.write('w7_nao', 'Use your BRAIN!');
    await say('hero L7_05', 'baba6 L7_06 baba_up');
    return K.won(2);
  }

  async function part2() {
    K.part(2); G.room('r_park'); K.bag(BAG, 0);
    G.ent('tree', { img: 'd_tree', x: 700, y: 470, h: 330, flat: true }); G.ents.tree.mh = 330; G.addHero(330, 530, HERO); G.person('gege6', 160, 520, {});
    await G.stageCard(2, ui.xiaoshu, 'Dad said: go and ask that little tree. Can a tree talk?');
    await say('gege6 L7_07');
    G.ent('note', { img: 'o_scroll', x: 640, y: 415, h: 62, flat: true, cls: 'adv-thing' });
    await K.go('Something is on the ' + Z('tree') + '!', 'note', [560, 520], function () { return say('hero L7_08'); });
    await G.write('w7_shu', 'What is the riddle about? A little TREE.');
    G.remove('note'); await G.narrate('It is a riddle! Read it line by line. What is it <b>really</b> about?');
    await say('hero L7_09', 'hero L7_10');
    await K.ask('What does this tree NOT have?', [{ label: 'Branches' }, { label: 'Leaves and flowers', ok: true }, { label: 'Anything at all' }]);
    await G.write('w7_mei', 'It does NOT have…'); await G.write('w7_ye', '…any LEAVES');
    await say('hero L7_11', 'hero L7_12');
    await K.choose('It has 5 branches. You write and draw with it. What is it?', [{ img: 'd_flowers' }, { img: 'o_hand', ok: true }, { img: 'o_brain' }], 1, function () { return 'Count to 5! Do you write with it? 👀'; });
    G.pose('hero_hands', 1500); await say('hero L7_13');
    await K.spots('Count the 5 “branches”! Tap every finger.', 'o_hand', [[13, 48], [36, 14], [57, 8], [78, 20], [92, 40]], '⭐');
    await G.write('w7_you', 'Hands can BOTH write AND draw!');
    K.bag(BAG, 2); await G.narrate('Behind the tree is a box from Dad: robot parts! A note says: <b>“This robot has the key.”</b>');
    return K.won(3);
  }

  async function part3() {
    K.part(3); G.room('r_living'); K.bag(BAG, 2);
    G.addHero(420, 540, HERO); G.person('gege6', 700, 500, { flip: true });
    G.ent('p1', { img: 'o_rlegs', x: 560, y: 570, h: 60 }); G.ent('p2', { img: 'o_rhead', x: 850, y: 572, h: 66 });
    await G.stageCard(3, ui.zuogong, 'Build the robot. It has the key!');
    await say('gege6 L7_14'); await G.write('w7_gong', 'Time to WORK!'); await G.write('w7_zuo', 'Work: the second half');
    G.ents.gege6.flip = false; K.look('gege6', 'boy_fix'); G.setGoal('He builds fast. He does not look at the plan… 🔧'); await G.wait(1300); G.stage.classList.add('adv-shake'); FX.oops(); await G.wait(700); G.stage.classList.remove('adv-shake');
    await say('gege6 L7_15 boy_fix');
    await K.ask('Why did it go wrong?', [{ label: 'He has no hands' }, { label: 'He did not stop to think', ok: true }, { label: 'It is too late at night' }], 'What do you think?'); G.setGoal('');
    G.pose('hero_brain', 1500); await say('hero L7_16'); await G.write('w7_si', 'Stop and THINK'); await G.write('w7_kao', 'To think: the second half');
    await K.order('Think first! Build it from the ground up.', [{ img: 'o_rlegs' }, { img: 'o_rbody' }, { img: 'o_rarms' }, { img: 'o_rhead' }], 'Think! What must be there first to hold it up? 🧠');
    G.remove('p1'); G.remove('p2'); K.bag(BAG, 3); G.setCarry({ img: 'hero_robot' }); await G.wait(700);
    await say('gege6 L7_18 boy_thumbs'); G.setCarry(null); G.pose('hero_robot');
    await G.write('w7_de', 'You did it WELL!');
    await G.build('b7a');
    return K.won(4);
  }

  async function part4() {
    K.part(4); G.room('r_living'); K.bag(BAG, 3);
    G.addHero(400, 540, HERO); G.person('baba6', 180, 470, {}); G.person('gege6', 865, 500, { flip: true }); G.ent('chest', { img: 'o_chest', x: 640, y: 560, h: 130 }); G.ent('robot', { img: 'o_robot', x: 300, y: 575, h: 110 });
    await G.stageCard(4, ui.dakai, 'The robot gives you the key. Open the chest!');
    await say('baba6 L7_19');
    await K.go('Open it!', 'chest', [520, 545], function () { K.look('chest', 'o_chestopen'); FX.ding(); FX.confetti({ x: 0.6, y: 0.5, n: 60 }); return G.wait(900); });
    G.ent('mirror', { img: 'o_mirror', x: 640, y: 470, h: 130, flat: true, cls: 'adv-thing' });
    await K.ask('What is in the chest?', [{ label: 'Gold', img: 'o_star' }, { label: 'A mirror', img: 'o_mirror', ok: true }, { label: 'Toys', img: 'i_car' }], 'Look inside!');
    await K.go('Look in the mirror. Who do you see?', 'mirror', [520, 545], function () { G.pose('hero_wow', 1500); return say('hero L7_20'); });
    await say('baba6 L7_21 baba_clap');
    await K.sort('Which treasure does this work?', [{ zh: ui.wash, img: 'hero_wash', bin: 0 }, { zh: ui.sikao, img: 'hero_brain', bin: 1 }, { zh: ui.gong, img: 'boy_fix', bin: 0 }, { zh: ui.xiang, img: 'hero_think', bin: 1 }], [{ zh: ui.shuangshou, img: 'o_hand' }, { zh: ui.danao, img: 'o_brain' }], 'Is it making something, or thinking? 👀');
    await say('gege6 L7_23 boy_thumbs');
    await K.two(['zuobuhao', 'Hands <b>without</b> a brain', 'noBrain', 'use hands, not the brain'], ['zuodehao', 'Hands <b>and</b> a brain', 'withBrain', 'use hands and the brain']);
    await G.write('w7_wan', 'Now you can do ALL things. (It really means 10,000!)');
    await G.build('b7b'); K.bag(BAG, 4); await K.party(['baba6', 'gege6']);
    return G.finish({ emoji: '🧠', title: G.T(ui.liangbao) + '！', accent: '#f0a23c', line: 'You solved the riddle, built the robot and found your two treasures: your hands and your brain!' });
  }
  G.run([part1, part2, part3, part4]);
};
