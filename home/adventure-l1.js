/* Adventures, level 1 = 我的本领 (Lesson 1): talent day at the Chinese school. Everyone has a talent... what is mine? */
(window.ADV_LEVELS = window.ADV_LEVELS || {}).l1 = function (G) {
  'use strict';
  var K = window.ADV_KIT(G), Z = K.Z, ui = G.D.ui, say = K.say, FX = G.FX, HERO = 262, BAG = 'dong_run o_note o_pencil o_trophy';
  K.start('dong_wave dong_run dong_jump dong_shy lao_stand lao_explain lao_clap yun_wave yun_draw hero_sing hero_sad hero_star');

  async function part1() {
    K.part(1); G.room('r_yard'); K.bag(BAG, 0);
    G.addHero(300, 550, HERO); G.person('dong', 650, 530, { flip: true }); G.person('lao', 850, 500, { flip: true });
    await G.stageCard(1, ui.xuexiao, 'It is talent day at the Chinese school!');
    await K.go('A new boy! Go and say hi', 'dong', [500, 545], function () { return say('dong L1_01', 'dong L1_02'); });
    await G.write('w1_zai', 'AT the Chinese school'); await G.write('w1_huan', 'What do you like?'); await G.build('b1a');
    await K.go('Now listen to the ' + Z('laoshi'), 'lao', [720, 560], function () { return say('lao L1_04'); });
    await G.write('w1_ben', 'A talent: first half'); await G.write('w1_ling', 'A talent: second half');
    await say('dong L1_05'); K.look('dong', 'dong_run'); G.ents.dong.flip = true; await K.slide(G.ents.dong, 160, 530, 900); G.ents.dong.flip = false; await K.slide(G.ents.dong, 480, 530, 900); K.look('dong', 'dong_wave');
    await K.ask('What is ' + Z('dong') + '\'s talent?', [{ label: 'Running', img: 'dong_run', ok: true }, { label: 'Drawing', img: 'yun_draw' }, { label: 'Singing', img: 'hero_sing' }]);
    await G.write('w1_pao', 'He can RUN!'); G.pose('hero_think', 2000); await say('hero L1_06'); return K.won(2);
  }

  async function part2() {
    K.part(2); G.room('r_class'); K.bag(BAG, 1);
    G.addHero(420, 550, HERO); G.person('lao', 180, 500, {}); G.person('dong', 640, 535, {}); G.person('yunb', 840, 525, { flip: true });
    await G.stageCard(2, ui.dushu, 'Maybe your talent is reading? Try the class rhyme!');
    await say('lao L1_07 lao_book'); await G.write('w1_du', 'READ the rhyme');
    await say('lao L1_08 lao_book', 'hero L1_09');
    await K.order('Act it out! Tap the 4 actions in the order of the rhyme.', [{ img: 'dong_run', zh: ui.pao }, { img: 'hero_jump', zh: ui.tiao }, { img: 'hero_sing', zh: ui.chang }, { img: 'dong_jump', zh: ui.xiao }], '一起跑来一起跳，一起唱来一起笑！');
    await G.write('w1_tiao', 'JUMP!'); await G.write('w1_ge', 'Sing a SONG'); await G.write('w1_xiao', 'And LAUGH together'); G.pose('hero_sing', 1500);
    await K.two(['xihuan', '<b>xǐhuan</b> + what you do = I like doing it', 'ilikeread', 'I like to read rhymes.'], ['jiao', '<b>jiāo</b> + who + what = to teach someone something', 'teachme', 'You teach me to write.']);
    await say('lao L1_10 lao_clap'); return K.won(3);
  }

  async function part3() {
    K.part(3); G.room('r_class'); K.bag(BAG, 2); 
    G.addHero(480, 550, HERO); G.person('dong', 220, 535, { img: 'dong_shy' }); G.person('yunb', 800, 525, { flip: true });
    await G.stageCard(3, ui.jiao, 'Two friends need a little help…');
    await K.go('What is wrong with ' + Z('dong') + '?', 'dong', [370, 550], function () { return say('dong L1_11 dong_shy', 'hero L1_12'); });
    await G.write('w1_xie', 'Show him how to WRITE'); await G.write('w1_han', 'Chinese characters: first half'); await G.write('w1_zi', 'Chinese characters: second half');
    await say('dong L1_13 dong_jump');
    await K.go('Now ' + Z('yunyun') + ' needs you', 'yunb', [650, 550], function () { return say('yunb L1_15'); });
    await G.build('b1b'); await G.write('w1_hua', 'To DRAW'); K.look('yunb', 'yun_draw'); await G.wait(900); await say('yunb L1_17');
    await K.ask('What did you do for your two friends?', [{ label: 'I ran with them' }, { label: 'I taught them', ok: true }, { label: 'I gave them toys' }], 'Think back!');
    await G.write('w1_jiao', 'You were TEACHING them!'); await say('dong L1_14 dong_jump'); return K.won(4);
  }

  async function part4() {
    K.part(4); G.room('r_stage'); K.bag(BAG, 3);
    G.addHero(420, 540, HERO); G.person('lao', 190, 510, {}); G.person('dong', 680, 535, { flip: true }); G.person('yunb', 860, 530, { flip: true });
    await G.stageCard(4, ui.benling, 'It is your turn on the stage. But what is your talent?');
    G.pose('hero_sad', 2500); await say('hero L1_18', 'dong L1_19', 'yunb L1_20');
    await K.ask('What did your friends say about you?', [{ label: 'You run fast' }, { label: 'You sing well' }, { label: 'You taught them things', ok: true }]);
    await G.build('b1c');
    await K.choose('Give the prize! What is <b>your</b> talent?', [{ img: 'dong_run', zh: ui.pao }, { img: 'lao_explain', zh: ui.jiao, ok: true }, { img: 'o_note', zh: ui.chang }], 1, function () { return 'What did you do for Dongdong and Yunyun? 👀'; });
    await G.write('w1_yi', 'And LATER, when you grow up?'); G.pose('hero_star', 2500); await say('hero L1_22'); K.bag(BAG, 4); await K.party(['dong', 'yunb', 'lao']);
    return G.finish({ emoji: '🏆', title: G.T(ui.benling) + '！', accent: '#e8a33d', line: 'You read the rhyme, helped two friends and found your talent: teaching others!' });
  }
  G.run([part1, part2, part3, part4]);
};
