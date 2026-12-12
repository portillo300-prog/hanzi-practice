/* Adventures: lines, people and writing tasks. Level 5 = 云云的生日 (Lesson 5 买东西).
   Every Chinese line has s (simplified), t (traditional), py (tone numbers) and en (shown only when she taps "EN").
   Audio: adv/audio/<line id>.m4a when it exists (ADV.audio lists them); otherwise the app's own clips by text. */
window.ADV = {
  people: {
    hero: { s: '我', t: '我', py: 'wo3', h: 128 },
    mama: { s: '妈妈', t: '媽媽', py: 'ma1 ma5', h: 168, img: 'mama_stand', talk: 'mama_talk' },
    baba: { s: '爸爸', t: '爸爸', py: 'ba4 ba5', h: 174, img: 'baba_map', talk: 'baba_fist' },
    gege: { s: '哥哥', t: '哥哥', py: 'ge1 ge5', h: 138, img: 'boy_stand', talk: 'boy_cheer' },
    jiejie: { s: '姐姐', t: '姐姐', py: 'jie3 jie5', h: 150, img: 'jie_stand', talk: 'jie_stand' },
    yun: { s: '云云', t: '雲雲', py: 'yun2 yun2', h: 118, img: 'yun_stand', talk: 'yun_hug' },
    cook: { s: '面包叔叔', t: '麵包叔叔', py: 'mian4 bao1 shu1 shu5', h: 168, img: 'cook_stand', talk: 'cook_tray' },
    fruit: { s: '水果爷爷', t: '水果爺爺', py: 'shui3 guo3 ye2 ye5', h: 166, img: 'fruit_thumb', talk: 'fruit_basket' },
    toy: { s: '玩具叔叔', t: '玩具叔叔', py: 'wan2 ju4 shu1 shu5', h: 172, img: 'toy_wave', talk: 'toy_hold' }
  },
  lines: {
    L5_01: { s: '今天是云云的生日！', t: '今天是雲雲的生日！', py: 'jin1 tian1 shi4 yun2 yun2 de5 sheng1 ri4', en: "Today is Yunyun's birthday!" },
    L5_02: { s: '我们给云云买东西，好不好？', t: '我們給雲雲買東西，好不好？', py: 'wo3 men5 gei3 yun2 yun2 mai3 dong1 xi5 hao3 bu4 hao3', en: "Let's buy things for Yunyun, OK?" },
    L5_03: { s: '好！', t: '好！', py: 'hao3', en: 'OK!' },
    L5_04: { s: '我们买蛋糕、面包、水果、玩具和生日卡。', t: '我們買蛋糕、麵包、水果、玩具和生日卡。', py: 'wo3 men5 mai3 dan4 gao1 mian4 bao1 shui3 guo3 wan2 ju4 he2 sheng1 ri4 ka3', en: "We'll buy cake, bread, fruit, a toy and a birthday card." },
    L5_05: { s: '不好了！', t: '不好了！', py: 'bu4 hao3 le5', en: 'Oh no!' },
    L5_06: { s: '谢谢你！', t: '謝謝你！', py: 'xie4 xie5 ni3', en: 'Thank you!' },
    L5_07: { s: '你好！你买什么？', t: '你好！你買什麼？', py: 'ni3 hao3 ni3 mai3 shen2 me5', en: 'Hello! What would you like to buy?' },
    L5_08: { s: '给你！', t: '給你！', py: 'gei3 ni3', en: 'Here you go!' },
    L5_09: { s: '谢谢！', t: '謝謝！', py: 'xie4 xie5', en: 'Thanks!' },
    L5_10: { s: '妈妈给云云买了蛋糕和水果。', t: '媽媽給雲雲買了蛋糕和水果。', py: 'ma1 ma5 gei3 yun2 yun2 mai3 le5 dan4 gao1 he2 shui3 guo3', en: 'Mom bought cake and fruit for Yunyun.' },
    L5_11: { s: '爸爸给云云买了面包和玩具。', t: '爸爸給雲雲買了麵包和玩具。', py: 'ba4 ba5 gei3 yun2 yun2 mai3 le5 mian4 bao1 he2 wan2 ju4', en: 'Dad bought bread and a toy for Yunyun.' },
    L5_12: { s: '哥哥和姐姐给云云一张生日卡。', t: '哥哥和姐姐給雲雲一張生日卡。', py: 'ge1 ge5 he2 jie3 jie5 gei3 yun2 yun2 yi4 zhang1 sheng1 ri4 ka3', en: 'Big brother and big sister give Yunyun a birthday card.' },
    L5_13: { s: '云云，祝你生日快乐！', t: '雲雲，祝你生日快樂！', py: 'yun2 yun2 zhu4 ni3 sheng1 ri4 kuai4 le4', en: 'Happy birthday, Yunyun!' },
    L5_14: { s: '谢谢！今天我六岁了！', t: '謝謝！今天我六歲了！', py: 'xie4 xie5 jin1 tian1 wo3 liu4 sui4 le5', en: "Thank you! Today I'm six!" },
    L5_15: { s: '我们一起唱生日歌！', t: '我們一起唱生日歌！', py: 'wo3 men5 yi4 qi3 chang4 sheng1 ri4 ge1', en: "Let's sing the birthday song together!" },
    L5_16: { s: '云云来了！', t: '雲雲來了！', py: 'yun2 yun2 lai2 le5', en: 'Yunyun is coming!' }
  },
  /* writing tasks: word, which character is blank, picture, English clue */
  write: {
    dan: { s: '蛋糕', t: '蛋糕', py: 'dan4 gao1', b: 0, img: 'i_cake', en: 'cake' },
    bao: { s: '面包', t: '麵包', py: 'mian4 bao1', b: 1, img: 'i_bread', en: 'bread' },
    guo: { s: '水果', t: '水果', py: 'shui3 guo3', b: 1, img: 'i_fruit', en: 'fruit' },
    ju: { s: '玩具', t: '玩具', py: 'wan2 ju4', b: 1, img: 'i_car', en: 'toy' },
    ka: { s: '生日卡', t: '生日卡', py: 'sheng1 ri4 ka3', b: 2, img: 'i_card', en: 'birthday card' },
    mai: { s: '买', t: '買', py: 'mai3', b: 0, img: 'i_bag', en: 'to buy' },
    shui: { s: '水果', t: '水果', py: 'shui3 guo3', b: 0, img: 'i_fruit', en: 'fruit' },
    wang: { s: '王', t: '王', py: 'wang2', b: 0, img: null, en: '干 + 一 = ?' },
    wan: { s: '玩具', t: '玩具', py: 'wan2 ju4', b: 0, img: 'i_bear', en: 'toy' },
    gei: { s: '给', t: '給', py: 'gei3', b: 0, img: 'i_gift', en: 'to give; for' },
    zhang: { s: '一张', t: '一張', py: 'yi4 zhang1', b: 1, img: 'i_card', en: 'one (card)' },
    ka2: { s: '生日卡', t: '生日卡', py: 'sheng1 ri4 ka3', b: 2, img: 'i_card', en: 'birthday card' },
    sui: { s: '六岁', t: '六歲', py: 'liu4 sui4', b: 1, img: 'i_cake', en: 'six years old' }
  },
  words: {
    cake: { s: '蛋糕', t: '蛋糕', py: 'dan4 gao1', img: 'i_cake' },
    bread: { s: '面包', t: '麵包', py: 'mian4 bao1', img: 'i_bread' },
    milk: { s: '牛奶', t: '牛奶', py: 'niu2 nai3', img: 'i_milk' },
    fruit: { s: '水果', t: '水果', py: 'shui3 guo3', img: 'i_fruit' },
    car: { s: '玩具', t: '玩具', py: 'wan2 ju4', img: 'i_car' },
    bear: { s: '玩具', t: '玩具', py: 'wan2 ju4', img: 'i_bear' },
    card: { s: '生日卡', t: '生日卡', py: 'sheng1 ri4 ka3', img: 'i_card' }
  },
  /* sentence builder tiles (stage 3) */
  build: {
    mama: { line: 'L5_10', tiles: [['妈妈', '媽媽'], ['给', '給'], ['云云', '雲雲'], ['买了', '買了'], ['蛋糕', '蛋糕'], ['和', '和'], ['水果', '水果']] },
    baba: { line: 'L5_11', tiles: [['爸爸', '爸爸'], ['给', '給'], ['云云', '雲雲'], ['买了', '買了'], ['面包', '麵包'], ['和', '和'], ['玩具', '玩具']] },
    kids: { line: 'L5_12', tiles: [['哥哥', '哥哥'], ['和', '和'], ['姐姐', '姐姐'], ['给', '給'], ['云云', '雲雲'], ['一张', '一張'], ['生日卡', '生日卡']] }
  },
  audio: {"L5_01":1,"L5_02":1,"L5_03":1,"L5_04":1,"L5_05":1,"L5_06":1,"L5_07":1,"L5_08":1,"L5_09":1,"L5_10":1,"L5_11":1,"L5_12":1,"L5_13":1,"L5_14":1,"L5_15":1,"L5_16":1}
};
