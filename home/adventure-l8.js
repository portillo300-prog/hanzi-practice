/* Adventures, level 8 = 月亮跟我走 (Lesson 8 月亮为什么跟人走): the moon moves when she moves. Three tests, one dream, one answer. */
(window.ADV_LEVELS = window.ADV_LEVELS || {}).l8 = function (G) {
  'use strict';
  var K = window.ADV_KIT(G), Z = K.Z, ui = G.D.ui, say = K.say, FX = G.FX, HERO = 262, BAG = 'o_moon hero_magnify o_star o_earth';
  K.start('hero_up hero_moon hero_brain baba_up baba_clap o_moon o_star o_earth d_tree d_mailbox d_bench');
  var moon;
  function mx(x) { return Math.max(90, Math.min(910, x + 60)); }
  function night(hx, dx) {   // the moon keeps next to the hero wherever she walks
    G.room('r_night'); moon = G.ent('moon', { img: 'o_moon', x: mx(hx), y: 150, h: 100, flat: true, cls: 'adv-moon' });
    G.addHero(hx, 540, HERO); G.person('baba6', dx, 500, {}); G.onWalk(function (h) { moon.x = mx(h.x); G.place(moon); });
  }

  async function part1() {
    K.part(1); K.bag(BAG, 0); night(330, 160); G.ent('mailbox', { img: 'd_mailbox', x: 860, y: 500, h: 130 }); G.ent('bench', { img: 'd_bench', x: 640, y: 480, h: 95 });
    await G.stageCard(1, ui.yueliang, 'A walk at night with Dad. Something in the sky is acting strange…');
    G.pose('hero_up', 1500); await say('hero L8_01', 'baba6 L8_02 baba_up'); await G.write('w8_liang', 'What a bright MOON!');
    await K.go('Walk to the mailbox. <b>Keep an eye on the moon!</b>', 'mailbox', [760, 530]);
    await K.ask('What did the moon do when you walked?', [{ label: 'It stayed behind' }, { label: 'It moved with me!', ok: true }, { label: 'It fell down' }], 'What did you see?');
    await G.write('w8_ye', 'I walk. The moon ALSO walks!'); await G.build('b8a');
    await K.go('Go back to ' + Z('baba') + '. Is it still coming?', 'baba6', [310, 535]);
    await G.write('w8_gen', 'It is FOLLOWING me!');
    await K.two(['gen', '<b>gēn</b> = to follow, to go with', 'genbaba', 'I go with Dad.'], ['ye', '<b>yě</b> = also, too', 'yezou', 'The moon walks too.']);
    await G.write('w8_wei', 'WHY? First character'); await G.write('w8_shen', 'WHY? Middle character'); await G.build('b8b');
    await say('baba6 L8_05'); return K.won(2);
  }

  async function part2() {
    K.part(2); K.bag(BAG, 1); night(420, 200); G.ent('tree', { img: 'd_tree', x: 760, y: 560, h: 330, flat: true }); G.ents.tree.mh = 330;
    await G.stageCard(2, ui.kanyikan, 'Be a scientist! Do 3 tests with the moon.');
    await G.narrate('<b>Test 1: Stop!</b> Stand still and count: 1… 2… 3…', 'I am standing still ▶'); await G.wait(1200);
    await say('hero L8_06'); await G.write('w8_ting', 'STOP for a moment!');
    await K.go('<b>Test 2: Hide!</b> Go behind the ' + Z('tree'), 'tree', [760, 545], function () { return say('hero L8_07'); });
    await G.write('w8_na', 'WHERE are you, moon?');
    await K.go('Come out to ' + Z('baba') + ' and look up!', 'baba6', [350, 540], function () { G.pose('hero_up', 1500); return say('hero L8_08'); });
    await say('baba6 L8_09'); await G.write('w8_wang', '<b>Test 3:</b> walk TOWARD the other side'.replace(/<[^>]+>/g, ''));
    G.onWalk(null); G.ents.baba6.flip = true; K.slide(G.ents.baba6, 110, 500, 1500); K.slide(moon, 500, 120, 1500);
    await K.go('<b>Test 3:</b> Dad walks left. You walk right!', 'tree', [900, 574]); G.ents.baba6.flip = false; G.place(G.ents.baba6);
    await say('hero L8_10', 'baba6 L8_11 baba_up', 'hero L8_12');
    await K.ask('You are far apart. Who can still see the moon?', [{ label: 'Only me', img: 'hero_up' }, { label: 'Only Dad', img: 'baba_up' }, { label: 'Both of us!', img: 'o_moon', ok: true }], 'What do you think?');
    await G.write('w8_dou', 'We can BOTH see it'); return K.won(3);
  }

  async function part3() {
    K.part(3); K.bag(BAG, 2); night(520, 260);
    await G.stageCard(3, ui.yueliangchuan, 'Dad knows the secret. And then… a dream!');
    await say('baba6 L8_13 baba_up'); await G.write('w8_hen', 'VERY high'); await G.write('w8_yuan', 'Very FAR');
    await K.ask('Why can you see the moon everywhere?', [{ label: 'It is very high and far away', ok: true }, { label: 'It is on a string' }, { label: 'It likes you best' }]);
    G.pose('hero_brain', 1500); await say('hero L8_14'); await G.write('w8_ming', 'Now I UNDERSTAND! Sun + moon = bright');
    await G.narrate('That night you close your eyes… 💤');
    G.room('r_sky'); G.ent('boat', { img: 'hero_moon', x: 400, y: 400, h: 330, flat: true, cls: 'adv-npc' }); G.addHero(-300, 560, HERO); G.setGoal('You are sailing on the moon! 🌙');
    await say('hero L8_15'); await G.write('w8_wan', 'A CURVED moon'); await G.write('w8_chuan', 'A little BOAT');
    await K.spots('Catch the stars as you sail by! Tap all 5.', 'hero_moon', [[72, 12], [90, 30], [94, 58], [8, 90], [52, 6]], '⭐');
    var earth = G.ent('earth', { img: 'o_earth', x: 810, y: 800, h: 190, flat: true, cls: 'adv-spin' }); await say('hero L8_16'); await K.slide(earth, 810, 432, 1600);
    await say('hero L8_17'); await G.write('w8_qiu', 'It is the EARTH! It is round, like a ball.'); await say('hero L8_18'); return K.won(4);
  }

  async function part4() {
    K.part(4); K.bag(BAG, 4); night(430, 230);
    await G.stageCard(4, ui.mingbai, 'The next night. Dad has one last question.');
    await say('baba6 L8_19');
    await K.ask('What does Dad ask?', [{ label: 'Is the moon round?' }, { label: 'Does the moon follow people?', ok: true }, { label: 'Is the moon cold?' }]);
    await K.sort('True or not true?', [{ zh: ui.henyuan, img: 'o_moon', bin: 0 }, { zh: ui.genwo, img: 'hero_up', bin: 1 }], [{ zh: ui.dui, en: 'True: the moon IS this' }, { zh: ui.budui, en: 'Not true: it only looks like it' }], 'Think of what Dad told you! 🧠');
    await G.write('w8_jue', 'It just FEELS like it follows me'); await G.build('b8c');
    await say('baba6 L8_21 baba_clap'); await K.party(['baba6']);
    return G.finish({ emoji: '🌙', title: G.T(ui.mingbai) + '！', accent: '#5b6fe0', line: 'You did 3 moon tests, sailed the moon boat and found out why the moon seems to follow you!' });
  }
  G.run([part1, part2, part3, part4]);
};
