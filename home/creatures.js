/* 美食图鉴 Food Dex: the food creatures you can catch and battle with (art made in Canva, our own designs).
   Beat a rival in the memory battle and it joins you. Pick any creature you've caught as your partner. */
(function () {
  'use strict';
  var C = [
    { id: 'xlb', s: '小笼', t: '小籠', food: { s: '小笼包', t: '小籠包', py: 'xiǎolóngbāo', en: 'soup dumpling' }, hp: 40, starter: true,
      move: { s: '汤汁喷射', t: '湯汁噴射', py: 'tāngzhī pēnshè', en: 'Soup Splash' },
      fact: 'From Shanghai and the towns around it. The soup inside starts as jellied broth that melts in the steamer, so bite a small hole and sip first.' },
    { id: 'chuan', s: '串串', t: '串串', food: { s: '羊肉串', t: '羊肉串', py: 'yángròu chuàn', en: 'lamb skewer' }, hp: 38,
      move: { s: '孜然火焰', t: '孜然火焰', py: 'zīrán huǒyàn', en: 'Cumin Blaze' },
      fact: 'Uyghur cooks in Xinjiang made these famous, and now they sizzle at night markets all over China, dusted with cumin and chili.' },
    { id: 'bao', s: '大包', t: '大包', food: { s: '包子', t: '包子', py: 'bāozi', en: 'steamed bun' }, hp: 46,
      move: { s: '蒸汽压顶', t: '蒸氣壓頂', py: 'zhēngqì yādǐng', en: 'Steam Press' },
      fact: 'Fluffy steamed buns filled with pork, vegetables or sweet bean paste. People grab two on the way to work and eat them walking.' },
    { id: 'hulu', s: '糖糖', t: '糖糖', food: { s: '糖葫芦', t: '糖葫蘆', py: 'tánghúlu', en: 'candied hawthorns' }, hp: 36,
      move: { s: '糖衣闪光', t: '糖衣閃光', py: 'tángyī shǎnguāng', en: 'Sugar Flash' },
      fact: 'A winter street snack from Beijing: hawthorn berries on a stick in a glassy sugar shell that cracks when you bite.' },
    { id: 'yue', s: '饼爷', t: '餅爺', food: { s: '月饼', t: '月餅', py: 'yuèbing', en: 'mooncake' }, hp: 48,
      move: { s: '月光一击', t: '月光一擊', py: 'yuèguāng yì jī', en: 'Moonlight Strike' },
      fact: 'Shared at the Mid-Autumn Festival under the full moon. Some hide a salted egg yolk inside, round and gold like a little moon.' },
    { id: 'youtiao', s: '条哥', t: '條哥', food: { s: '油条', t: '油條', py: 'yóutiáo', en: 'fried dough stick' }, hp: 40,
      move: { s: '金脆双击', t: '金脆雙擊', py: 'jīn cuì shuāng jī', en: 'Golden Double Crunch' },
      fact: 'Two strips of dough fried together. In Chapter 1 the street sellers call them out at dawn, right after Zhiyuan leaves.' },
    { id: 'doujiang', s: '浆浆', t: '漿漿', food: { s: '豆浆', t: '豆漿', py: 'dòujiāng', en: 'soy milk' }, hp: 44,
      move: { s: '暖心一碗', t: '暖心一碗', py: 'nuǎnxīn yì wǎn', en: 'Heartwarming Bowl' },
      fact: 'Fresh soy milk, sweet in the south and often salty in the north. Its best friend is a youtiao dipped right in.' },
    { id: 'huoguo', s: '锅锅', t: '鍋鍋', food: { s: '火锅', t: '火鍋', py: 'huǒguō', en: 'hotpot' }, hp: 50,
      move: { s: '鸳鸯沸腾', t: '鴛鴦沸騰', py: 'yuānyang fèiténg', en: 'Twin Boil' },
      fact: 'Everyone cooks together at the table. The split pot is called 鸳鸯锅, a "mandarin duck pot", after a bird couple known for staying together.' }
  ];
  // creatures that later chapters will bring (shown as locked slots so the collection has somewhere to grow)
  var COMING = ['饺子', '粽子', '汤圆', '煎饼果子', '麻婆豆腐', '奶茶', '烤鸭', '芒果'];
  C.forEach(function (c) { c.front = 'mon/' + c.id + '.png'; c.back = 'mon/' + c.id + '-back.png'; });
  var RIVALS = ['chuan', 'bao', 'hulu', 'yue', 'youtiao', 'doujiang', 'huoguo'];
  window.CREATURES = { list: C, coming: COMING, rivals: RIVALS,
    byId: function (id) { return C.filter(function (c) { return c.id === id; })[0]; } };
})();
