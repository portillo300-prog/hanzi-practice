/* Pet: an animated pomeranian. Readings earn kibble (🥣) that keeps it fed; stars buy treats that make it dance, jump and spin;
   a big saving goal lets her adopt more dogs. No fail states: the dog is never sad, only cheerfully "hungry".
   Save key: hanzi.pet. All CSS classes start with pt-. */
(window.HANZI_MODS = window.HANZI_MODS || []).push(function (A) {
  'use strict';
  var FX = A.FX, app = A.app, store = A.store;
  function esc(s) { return A.esc(s); }

  /* ---------------- the dogs (same chibi shape, different fur) ---------------- */
  var PETS = {
    sunset: { name: 'Sunset orange', fur: '#e8832e', dark: '#d26d1a', chest: '#fff0d8', mask: '#ffd9a8', ear: '#ffb0a0', blush: '#ff8f7a', price: 150 },
    honey:  { name: 'Honey cream',   fur: '#eec88a', dark: '#dcae68', chest: '#fff6e6', mask: '#fbe6c4', ear: '#ffb7a8', blush: '#ff9d8a', price: 150 },
    choco:  { name: 'Chocolate',     fur: '#8a5a3c', dark: '#6f452b', chest: '#f3dcc0', mask: '#e0b78e', ear: '#e8a79a', blush: '#f09a88', price: 150 },
    black:  { name: 'Black and tan', fur: '#4a3a38', dark: '#362a28', chest: '#f0d2a8', mask: '#d9a066', ear: '#c98a8a', blush: '#e8907e', price: 150 },
    snow:   { name: 'Snow white',    fur: '#ffffff', dark: '#e3e8f0', chest: '#f7f9fc', mask: '#f1f3f8', ear: '#ffc2d1', blush: '#ffa3b8', price: 250 },
    candy:  { name: 'Cotton candy',  fur: '#f7a8d0', dark: '#e98fbd', chest: '#fff0f7', mask: '#ffd6ea', ear: '#ffc2de', blush: '#ff8fb8', price: 350 },
    catorange: { kind: 'cat', name: 'Orange tabby cat', fur: '#f0a458', dark: '#d9803a', chest: '#fff1dc', stripe: '#c8702a', ear: '#ffb3b3', iris: '#8bd17c', price: 150 },
    catgray:   { kind: 'cat', name: 'Gray cat', fur: '#aab3bd', dark: '#8d97a3', chest: '#eef1f4', stripe: '#7d8793', ear: '#ffc0c8', iris: '#ffcf5a', price: 200 },
    catblack:  { kind: 'cat', name: 'Black cat', fur: '#3d3d48', dark: '#2a2a33', chest: '#4d4d59', stripe: null, ear: '#c98a98', iris: '#ffe066', price: 200 },
    koala:     { kind: 'koala', name: 'Koala', fur: '#a9b0b8', dark: '#8b929b', chest: '#eef0f2', ear: '#ffd3dc', price: 250 },
    panda:     { kind: 'panda', name: 'Panda', fur: '#ffffff', price: 400 },
    uniwhite:  { kind: 'unicorn', name: 'White unicorn', fur: '#ffffff', dark: '#e6dff2', chest: '#fff4fa', ear: '#ffc6dd', mane: ['#ff9ec4', '#ffc27a', '#fff08a', '#9ee6b0', '#8fd0ff', '#c4a6ff'], price: 500 },
    unililac:  { kind: 'unicorn', name: 'Lilac unicorn', fur: '#e9dcff', dark: '#cdb8f2', chest: '#f7f0ff', ear: '#ffc6dd', mane: ['#ff9ec4', '#ffc27a', '#fff08a', '#9ee6b0', '#8fd0ff', '#c4a6ff'], price: 600 },
    capybara:  { kind: 'capybara', name: 'Capybara', fur: '#b98355', dark: '#9a6a40', chest: '#e6c593', snout: '#a06f45', nose: '#4a3224', ear: '#e8a98f', price: 250 },
    peacock:   { kind: 'peacock', name: 'Blue peacock', fur: '#2f93d6', dark: '#1f6fb0', chest: '#8fd8ee', face: '#f2fbff', beak: '#ffb02e', crest: '#3fcab8', price: 300 },
    dragonred: { kind: 'dragon', name: 'Red dragon', fur: '#e5483f', dark: '#c1352e', chest: '#ffe08a', belly: '#e9b84a', mane: '#ffb347', horn: '#fff0c4', whisker: '#ffd966', price: 400 },
    dragonjade: { kind: 'dragon', name: 'Jade dragon', fur: '#3fbf8c', dark: '#2a9a6c', chest: '#fff3b0', belly: '#e3c75a', mane: '#86e3b8', horn: '#fffbe0', whisker: '#ffe27a', price: 400 },
    zrat:     { kind: 'rat', name: 'Little rat', fur: '#b9bec8', dark: '#9aa0ab', chest: '#f1f2f5', ear: '#ffc2cc', price: 150 },
    zox:      { kind: 'ox', name: 'Ox', fur: '#f3e2c7', dark: '#d9c39a', chest: '#fff4e2', ear: '#f7b9b0', patch: '#8a5a3c', snout: '#f7b9b0', horn: '#fff4d6', hornLine: '#cdb27f', price: 250 },
    ztiger:   { kind: 'tiger', name: 'Tiger', fur: '#f59a3a', dark: '#d97a1e', chest: '#fff3e0', stripe: '#3a2a20', price: 400 },
    zrabbit:  { kind: 'rabbit', name: 'Rabbit', fur: '#ffffff', dark: '#e3dcea', chest: '#fdf6fb', ear: '#ffc2d6', price: 200 },
    zsnake:   { kind: 'snake', name: 'Snake', fur: '#7ccf6a', dark: '#5aa94a', chest: '#f3f7c8', price: 300 },
    zhorse:   { kind: 'horse', name: 'Horse', fur: '#c4855a', dark: '#9a603a', chest: '#f0d2b0', ear: '#f2b8a0', mane: '#5a3b26', snout: '#f0d2b0', price: 350 },
    zsheep:   { kind: 'sheep', name: 'Sheep', fur: '#ffffff', dark: '#6b5a52', chest: '#fff', face: '#f6e3cf', horn: '#e9c89a', hornLine: '#b98a52', price: 200 },
    zmonkey:  { kind: 'monkey', name: 'Monkey', fur: '#9a6a44', dark: '#7a5034', chest: '#f3d2b0', face: '#f3d2b0', price: 250 },
    zrooster: { kind: 'rooster', name: 'Rooster', fur: '#fff6d6', dark: '#f2d47a', chest: '#fffbea', comb: '#ff4d4d', beak: '#ffb02e', t1: '#e8483f', t2: '#3fbf8c', t3: '#f59a3a', price: 200 },
    zpig:     { kind: 'pig', name: 'Pig', fur: '#ffc2d1', dark: '#f28aa5', chest: '#ffe0e8', snout: '#ff9fb6', price: 200 }
  };
  var COLORS = PETS;
  var SECTIONS = [{ title: '🐶 Dogs', keys: ['sunset', 'honey', 'choco', 'black', 'snow', 'candy'] }, { title: '🐱 Cats', keys: ['catorange', 'catgray', 'catblack'] },
                  { title: '🐨 Special friends', keys: ['koala', 'capybara', 'peacock', 'panda', 'dragonred', 'dragonjade', 'uniwhite', 'unililac'] },
                  { title: '🧧 Chinese zodiac friends', keys: ['zrat', 'zox', 'ztiger', 'zrabbit', 'zsnake', 'zhorse', 'zsheep', 'zmonkey', 'zrooster', 'zpig'] }];
  var ORDER = SECTIONS.reduce(function (a, x) { return a.concat(x.keys); }, []);
  var STARTERS = ['sunset', 'honey', 'choco'];     // the free first pets are dogs
  var NAMES = ['Mochi', 'Bao', 'Dumpling', 'Peach', 'Biscuit', 'Boba', 'Pudding', 'Nugget', 'Sesame', 'Mango', 'Cookie', 'Panda'];

  /* ---------------- foods: kibble comes from readings; treats are bought with stars; each treat gets its own trick ---------------- */
  var FOODS = [
    { id: 'carrot', e: '🥕', name: 'Carrot', price: 5, trick: 'wiggle', full: 8, love: 2 },
    { id: 'bone', e: '🦴', name: 'Bone', price: 8, trick: 'chew', full: 10, love: 3 },
    { id: 'sausage', e: '🌭', name: 'Sausage', price: 15, trick: 'spin', full: 12, love: 4 },
    { id: 'drumstick', e: '🍗', name: 'Drumstick', price: 20, trick: 'dance', full: 12, love: 5 },
    { id: 'steak', e: '🥩', name: 'Steak', price: 30, trick: 'jump', full: 15, love: 6 },
    { id: 'cupcake', e: '🧁', name: 'Pup-cake', price: 45, trick: 'party', full: 10, love: 8 },
    { id: 'cake', e: '🍰', name: 'Cake', price: 60, trick: 'flip', full: 10, love: 10 }
  ];
  var SPECIAL = {
    cat: { id: 'fish', e: '🐟', name: 'Fish', price: 25, trick: 'dance', full: 12, love: 8, fav: 'cat' },
    koala: { id: 'eucalyptus', e: '🌿', name: 'Eucalyptus', price: 30, trick: 'spin', full: 12, love: 9, fav: 'koala' },
    panda: { id: 'bamboo', e: '🎋', name: 'Bamboo', price: 35, trick: 'jump', full: 14, love: 10, fav: 'panda' },
    unicorn: { id: 'rainbow', e: '🌈', name: 'Rainbow treat', price: 60, trick: 'flip', full: 10, love: 14, fav: 'unicorn' },
    capybara: { id: 'watermelon', e: '🍉', name: 'Watermelon', price: 30, trick: 'chew', full: 12, love: 9, fav: 'capybara' },
    peacock: { id: 'grapes', e: '🍇', name: 'Grapes', price: 35, trick: 'dance', full: 12, love: 10, fav: 'peacock' },
    dragon: { id: 'chili', e: '🌶️', name: 'Chili pepper', price: 40, trick: 'jump', full: 12, love: 11, fav: 'dragon' },
    rat: { id: 'cheese', e: '🧀', name: 'Cheese', price: 25, trick: 'chew', full: 12, love: 8, fav: 'rat' },
    ox: { id: 'hay', e: '🌾', name: 'Fresh hay', price: 30, trick: 'chew', full: 14, love: 9, fav: 'ox' },
    tiger: { id: 'meatbun', e: '🥟', name: 'Dumpling', price: 40, trick: 'jump', full: 12, love: 11, fav: 'tiger' },
    rabbit: { id: 'lettuce', e: '🥬', name: 'Lettuce', price: 25, trick: 'wiggle', full: 12, love: 8, fav: 'rabbit' },
    snake: { id: 'egg', e: '🥚', name: 'Egg', price: 35, trick: 'spin', full: 12, love: 10, fav: 'snake' },
    horse: { id: 'apple', e: '🍎', name: 'Apple', price: 30, trick: 'jump', full: 12, love: 9, fav: 'horse' },
    sheep: { id: 'clover', e: '🍀', name: 'Clover', price: 25, trick: 'dance', full: 12, love: 8, fav: 'sheep' },
    monkey: { id: 'banana', e: '🍌', name: 'Banana', price: 30, trick: 'flip', full: 12, love: 9, fav: 'monkey' },
    rooster: { id: 'corn', e: '🌽', name: 'Corn', price: 25, trick: 'dance', full: 12, love: 8, fav: 'rooster' },
    pig: { id: 'sweetpotato', e: '🍠', name: 'Sweet potato', price: 30, trick: 'party', full: 14, love: 9, fav: 'pig' }
  };
  var SPECIALS = Object.keys(SPECIAL).map(function (k) { return SPECIAL[k]; });
  var ALLFOODS = FOODS.concat(SPECIALS);
  function kindOf(d) { var c = PETS[d && d.color]; return (c && c.kind) || 'dog'; }
  function foodById(id) { return ALLFOODS.filter(function (f) { return f.id === id; })[0]; }
  var KIBBLE = { id: 'kibble', e: '🥣', name: 'Kibble', trick: 'chew', full: 30, love: 1 };

  /* little Chinese the dog "says" (flavor words, shown with pinyin) */
  var SAY = {
    woof: { s: '汪汪', t: '汪汪', py: 'wang1 wang1', en: 'woof woof' },
    meow: { s: '喵喵', t: '喵喵', py: 'miao1 miao1', en: 'meow meow' },
    hello: { s: '你好', t: '你好', py: 'ni3 hao3', en: 'hello' },
    cheer: { s: '加油', t: '加油', py: 'jia1 you2', en: 'you can do it!' },
    yum: { s: '好吃', t: '好吃', py: 'hao3 chi1', en: 'yummy' },
    hungry: { s: '好饿', t: '好餓', py: 'hao3 e4', en: 'so hungry' },
    thanks: { s: '谢谢', t: '謝謝', py: 'xie4 xie5', en: 'thank you' },
    love: { s: '我爱你', t: '我愛你', py: 'wo3 ai4 ni3', en: 'I love you' }
  };

  /* ---------------- saved state ---------------- */
  var P = store.get('pet', null) || { dogs: [], cur: null, kibble: 0, stock: {}, goal: null, next: 1 };
  function save() { store.set('pet', P); }
  function dog() { return P.dogs.filter(function (d) { return d.id === P.cur; })[0] || P.dogs[0] || null; }
  // fullness drifts down slowly while she is away, but never below 20 (the pup is never in trouble)
  function refresh(d) {
    var now = Date.now(), hours = Math.max(0, (now - (d.t || now)) / 3600000);
    d.full = Math.max(20, Math.min(100, (d.full == null ? 80 : d.full) - hours * 4));
    d.t = now;
  }
  A.addKibble = function (n) { P.kibble = (P.kibble || 0) + n; save(); return n; };
  A.petDog = function () { var d = dog(); return d ? { color: d.color, name: d.name } : null; };
  A.petSVG = function (color, look) { return dogSVG(color, look); };

  A.tabs.push({ id: 'pet', icon: '🐾', label: 'Pet', href: '#/pet', order: 35 });
  A.routes.pet = function (p) {
    if (!P.dogs.length) return renderAdopt();
    if (p[0] === 'food') return renderFood();
    if (p[0] === 'dogs') return renderDogs();
    renderPet();
  };

  /* ---------------- the dog drawing (SVG; every part can animate) ---------------- */
  function ring(cx, cy, rx, ry, n, r, fill) {
    var s = '';
    for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2; s += '<circle cx="' + (cx + Math.cos(a) * rx).toFixed(1) + '" cy="' + (cy + Math.sin(a) * ry).toFixed(1) + '" r="' + r + '" fill="' + fill + '"/>'; }
    return s;
  }
  function eye(cx) {
    var r = 8.6;
    return '<g class="pt-eye"><circle cx="' + cx + '" cy="82" r="' + r + '" fill="#2b1d17"/><circle cx="' + (cx + r * .3) + '" cy="' + (82 - r * .35) + '" r="' + (r * .38) + '" fill="#fff"/><circle cx="' + (cx - r * .3) + '" cy="' + (82 + r * .35) + '" r="' + (r * .18) + '" fill="#fff"/></g>';
  }
  function dogArt(key) {
    var c = COLORS[key] || COLORS.sunset;
    var head = '<g transform="translate(100 98) scale(1.28) translate(-100 -85)">' +
      '<g class="pt-earL"><path d="M68 56 Q64 38 72 34 Q86 38 92 52 Z" fill="' + c.fur + '"/><path d="M72 51 Q70 42 74 40 Q82 43 85 50 Z" fill="' + c.ear + '"/></g>' +
      '<g class="pt-earR"><path d="M132 56 Q136 38 128 34 Q114 38 108 52 Z" fill="' + c.fur + '"/><path d="M128 51 Q130 42 126 40 Q118 43 115 50 Z" fill="' + c.ear + '"/></g>' +
      ring(100, 88, 40, 36, 30, 7, c.fur) + '<ellipse cx="100" cy="86" rx="42" ry="38" fill="' + c.fur + '"/>' +
      '<path d="M100 60 Q80 62 70 90 Q82 112 100 112 Q118 112 130 90 Q120 62 100 60Z" fill="' + c.mask + '"/>' +
      '<ellipse cx="100" cy="102" rx="20" ry="14" fill="' + c.chest + '"/>' + eye(82) + eye(118) +
      '<ellipse cx="72" cy="98" rx="8" ry="5" fill="' + c.blush + '" opacity=".6"/><ellipse cx="128" cy="98" rx="8" ry="5" fill="' + c.blush + '" opacity=".6"/>' +
      '<ellipse cx="100" cy="93" rx="6" ry="4.2" fill="#3a2620"/><ellipse cx="98.5" cy="91.8" rx="2" ry="1.1" fill="#fff" opacity=".7"/>' +
      '<path class="pt-smile" d="M100 97 Q100 105 92 104 M100 97 Q100 105 108 104" stroke="#3a2620" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<g class="pt-open"><path d="M91 100 Q100 118 109 100 Q100 104 91 100Z" fill="#8f2f3a"/><ellipse cx="100" cy="110" rx="6" ry="4.2" fill="#ff8da1"/></g></g>';
    var body = '<g transform="translate(100 168) scale(.72) translate(-100 -150)">' +
      '<g class="pt-tail">' + ring(152, 128, 13, 17, 16, 7, c.fur) + '<circle cx="152" cy="128" r="17" fill="' + c.dark + '"/></g>' +
      ring(100, 150, 40, 28, 26, 8, c.fur) + '<ellipse cx="100" cy="150" rx="42" ry="30" fill="' + c.fur + '"/>' +
      '<ellipse cx="100" cy="158" rx="22" ry="20" fill="' + c.chest + '"/><ellipse cx="80" cy="180" rx="13" ry="9" fill="' + c.chest + '"/><ellipse cx="120" cy="180" rx="13" ry="9" fill="' + c.chest + '"/></g>';
    return '<svg class="pt-svg" viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="100" cy="192" rx="52" ry="7" fill="#000" opacity=".12"/>' +
      '<g class="pt-wrap"><g class="pt-body">' + body + '<!--HEAD-->' + head + '<!--END-->' + '</g></g>' +
      '<text class="pt-food" x="100" y="122" text-anchor="middle" font-size="34"></text>' +
      '<text class="pt-fx pt-fx1" x="142" y="52" font-size="26">❤️</text><text class="pt-fx pt-fx2" x="50" y="64" font-size="22">💕</text><text class="pt-fx pt-fx3" x="100" y="36" font-size="22">✨</text></svg>';
  }

  /* ---- cats, koala, panda and unicorns (same chibi style, same reactions) ---- */
  function wrapSVG(body, head) {
    return '<svg class="pt-svg" viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="100" cy="192" rx="52" ry="7" fill="#000" opacity=".12"/>' +
      '<g class="pt-wrap"><g class="pt-body">' + body + '<!--HEAD-->' + head + '<!--END-->' + '</g></g>' +
      '<text class="pt-food" x="100" y="122" text-anchor="middle" font-size="34"></text>' +
      '<text class="pt-fx pt-fx1" x="142" y="52" font-size="26">❤️</text><text class="pt-fx pt-fx2" x="50" y="64" font-size="22">💕</text><text class="pt-fx pt-fx3" x="100" y="36" font-size="22">✨</text></svg>';
  }
  var MOUTH = '<g class="pt-open"><path d="M91 100 Q100 118 109 100 Q100 104 91 100Z" fill="#8f2f3a"/><ellipse cx="100" cy="110" rx="6" ry="4.2" fill="#ff8da1"/></g>';
  function catEyes(r, iris) {
    function one(cx) { return '<g class="pt-eye"><circle cx="' + cx + '" cy="82" r="' + r + '" fill="' + iris + '"/><ellipse cx="' + cx + '" cy="82" rx="' + (r * .42) + '" ry="' + (r * .85) + '" fill="#1b1414"/><circle cx="' + (cx + r * .32) + '" cy="' + (82 - r * .35) + '" r="' + (r * .34) + '" fill="#fff"/><circle cx="' + (cx - r * .3) + '" cy="' + (82 + r * .35) + '" r="' + (r * .16) + '" fill="#fff"/></g>'; }
    return one(82) + one(118);
  }
  function catArt(c) {
    var head = '<g transform="translate(100 98) scale(1.26) translate(-100 -85)">' +
      '<g class="pt-earL"><path d="M62 60 L64 22 L94 46 Z" fill="' + c.fur + '" stroke="' + c.dark + '" stroke-width="2" stroke-linejoin="round"/><path d="M67 52 L68 32 L84 46 Z" fill="' + c.ear + '"/></g>' +
      '<path d="M138 60 L136 22 L106 46 Z" fill="' + c.fur + '" stroke="' + c.dark + '" stroke-width="2" stroke-linejoin="round"/><path d="M133 52 L132 32 L116 46 Z" fill="' + c.ear + '"/>' +
      '<ellipse cx="100" cy="86" rx="43" ry="37" fill="' + c.fur + '"/>' +
      (c.stripe ? '<path d="M100 52 L100 64 M90 54 L92 65 M110 54 L108 65" stroke="' + c.stripe + '" stroke-width="3.5" stroke-linecap="round"/><path d="M58 80 L68 82 M58 90 L67 90 M142 80 L132 82 M142 90 L133 90" stroke="' + c.stripe + '" stroke-width="3" stroke-linecap="round"/>' : '') +
      '<ellipse cx="100" cy="102" rx="19" ry="13" fill="' + c.chest + '"/>' + catEyes(8, c.iris) +
      '<ellipse cx="72" cy="98" rx="8" ry="5" fill="#ff9aa8" opacity=".55"/><ellipse cx="128" cy="98" rx="8" ry="5" fill="#ff9aa8" opacity=".55"/>' +
      '<path d="M95 91 L105 91 L100 97 Z" fill="#ff8da1"/>' +
      '<path class="pt-smile" d="M100 97 L100 100 M100 100 Q95 106 90 102 M100 100 Q105 106 110 102" stroke="#4a2f3c" stroke-width="2.3" fill="none" stroke-linecap="round"/>' + MOUTH +
      '<path d="M70 96 L48 92 M70 101 L48 103 M130 96 L152 92 M130 101 L152 103" stroke="#5a4a50" stroke-width="1.6" stroke-linecap="round" opacity=".6"/></g>';
    var body = '<g transform="translate(100 168) scale(.72) translate(-100 -150)">' +
      '<g class="pt-tail"><path d="M140 150 Q190 150 182 100 Q178 80 160 84" fill="none" stroke="' + c.fur + '" stroke-width="20" stroke-linecap="round"/>' + (c.stripe ? '<path d="M178 112 L190 108 M172 92 L184 84" stroke="' + c.stripe + '" stroke-width="4" stroke-linecap="round"/>' : '') + '</g>' +
      '<ellipse cx="100" cy="152" rx="42" ry="32" fill="' + c.fur + '"/><ellipse cx="100" cy="160" rx="22" ry="20" fill="' + c.chest + '"/>' +
      '<ellipse cx="80" cy="182" rx="14" ry="9" fill="' + c.chest + '"/><ellipse cx="120" cy="182" rx="14" ry="9" fill="' + c.chest + '"/></g>';
    return wrapSVG(body, head);
  }
  function koalaArt(c) {
    var head = '<g transform="translate(100 98) scale(1.24) translate(-100 -85)">' +
      '<g class="pt-earL"><circle cx="56" cy="56" r="22" fill="' + c.fur + '"/><circle cx="56" cy="56" r="13" fill="' + c.ear + '"/>' + ring(56, 56, 16, 16, 10, 4, '#fff') + '</g>' +
      '<circle cx="144" cy="56" r="22" fill="' + c.fur + '"/><circle cx="144" cy="56" r="13" fill="' + c.ear + '"/>' + ring(144, 56, 16, 16, 10, 4, '#fff') +
      '<ellipse cx="100" cy="88" rx="44" ry="38" fill="' + c.fur + '"/><ellipse cx="100" cy="102" rx="26" ry="16" fill="' + c.chest + '"/>' +
      '<g class="pt-eye"><circle cx="80" cy="80" r="6" fill="#2b1d17"/><circle cx="82" cy="78" r="2" fill="#fff"/></g><g class="pt-eye"><circle cx="120" cy="80" r="6" fill="#2b1d17"/><circle cx="122" cy="78" r="2" fill="#fff"/></g>' +
      '<ellipse cx="72" cy="94" rx="8" ry="5" fill="#ffa0b0" opacity=".5"/><ellipse cx="128" cy="94" rx="8" ry="5" fill="#ffa0b0" opacity=".5"/>' +
      '<ellipse cx="100" cy="92" rx="10" ry="13" fill="#2f2a2e"/><ellipse cx="97" cy="87" rx="3" ry="2" fill="#fff" opacity=".5"/>' +
      '<path class="pt-smile" d="M100 105 Q100 111 93 110 M100 105 Q100 111 107 110" stroke="#4a2f3c" stroke-width="2.3" fill="none" stroke-linecap="round"/>' + MOUTH + '</g>';
    var body = '<g transform="translate(100 168) scale(.74) translate(-100 -150)">' +
      '<ellipse cx="100" cy="152" rx="44" ry="33" fill="' + c.fur + '"/><ellipse cx="100" cy="160" rx="26" ry="22" fill="' + c.chest + '"/>' +
      '<ellipse class="pt-tail" cx="60" cy="150" rx="13" ry="22" fill="' + c.fur + '"/><ellipse cx="140" cy="150" rx="13" ry="22" fill="' + c.fur + '"/>' +
      '<ellipse cx="80" cy="183" rx="15" ry="9" fill="' + c.dark + '"/><ellipse cx="120" cy="183" rx="15" ry="9" fill="' + c.dark + '"/></g>';
    return wrapSVG(body, head);
  }
  function pandaArt(c) {
    var head = '<g transform="translate(100 98) scale(1.26) translate(-100 -85)">' +
      '<g class="pt-earL"><circle cx="60" cy="52" r="15" fill="#2a2a30"/></g><circle cx="140" cy="52" r="15" fill="#2a2a30"/>' +
      '<ellipse cx="100" cy="88" rx="45" ry="39" fill="' + c.fur + '"/>' +
      '<ellipse cx="80" cy="82" rx="12" ry="16" fill="#2a2a30" transform="rotate(18 80 82)"/><ellipse cx="120" cy="82" rx="12" ry="16" fill="#2a2a30" transform="rotate(-18 120 82)"/>' +
      '<g class="pt-eye"><circle cx="80" cy="82" r="6.5" fill="#fff"/><circle cx="80" cy="83" r="4.2" fill="#1b1414"/><circle cx="81.5" cy="81.5" r="1.6" fill="#fff"/></g><g class="pt-eye"><circle cx="120" cy="82" r="6.5" fill="#fff"/><circle cx="120" cy="83" r="4.2" fill="#1b1414"/><circle cx="121.5" cy="81.5" r="1.6" fill="#fff"/></g>' +
      '<ellipse cx="68" cy="100" rx="8" ry="5" fill="#ffa0b0" opacity=".5"/><ellipse cx="132" cy="100" rx="8" ry="5" fill="#ffa0b0" opacity=".5"/>' +
      '<ellipse cx="100" cy="94" rx="8" ry="5.5" fill="#2a2a30"/><ellipse cx="98" cy="92.5" rx="2.4" ry="1.3" fill="#fff" opacity=".5"/>' +
      '<path class="pt-smile" d="M100 99 Q100 106 93 105 M100 99 Q100 106 107 105" stroke="#2a2a30" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + MOUTH + '</g>';
    var body = '<g transform="translate(100 168) scale(.74) translate(-100 -150)">' +
      '<circle class="pt-tail" cx="146" cy="160" r="10" fill="' + c.fur + '"/><ellipse cx="100" cy="152" rx="46" ry="34" fill="' + c.fur + '"/>' +
      '<ellipse cx="58" cy="146" rx="14" ry="24" fill="#2a2a30" transform="rotate(14 58 146)"/><ellipse cx="142" cy="146" rx="14" ry="24" fill="#2a2a30" transform="rotate(-14 142 146)"/>' +
      '<ellipse cx="78" cy="182" rx="17" ry="11" fill="#2a2a30"/><ellipse cx="122" cy="182" rx="17" ry="11" fill="#2a2a30"/></g>';
    return wrapSVG(body, head);
  }
  function unicornArt(c) {
    var M = c.mane;
    var head = '<g transform="translate(100 98) scale(1.26) translate(-100 -85)">' +
      '<path d="M64 62 L62 30 L86 48 Z" fill="' + c.fur + '" stroke="' + c.dark + '" stroke-width="2" stroke-linejoin="round"/><path d="M66 54 L66 38 L79 49 Z" fill="' + c.ear + '"/>' +
      '<path d="M136 62 L138 30 L114 48 Z" fill="' + c.fur + '" stroke="' + c.dark + '" stroke-width="2" stroke-linejoin="round"/><path d="M134 54 L134 38 L121 49 Z" fill="' + c.ear + '"/>' +
      '<path d="M100 8 L91 50 L109 50 Z" fill="#ffd54a" stroke="#e0a800" stroke-width="2" stroke-linejoin="round"/><path d="M95 38 L106 33 M97 28 L104 24 M93 46 L108 42" stroke="#e0a800" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="100" cy="88" rx="44" ry="38" fill="' + c.fur + '"/>' +
      '<g><circle cx="58" cy="62" r="11" fill="' + M[0] + '"/><circle cx="52" cy="78" r="11" fill="' + M[1] + '"/><circle cx="54" cy="94" r="10" fill="' + M[2] + '"/><circle cx="142" cy="62" r="11" fill="' + M[3] + '"/><circle cx="148" cy="78" r="11" fill="' + M[4] + '"/><circle cx="146" cy="94" r="10" fill="' + M[5] + '"/>' +
      '<circle cx="86" cy="56" r="9" fill="' + M[1] + '"/><circle cx="100" cy="53" r="9" fill="' + M[0] + '"/><circle cx="114" cy="56" r="9" fill="' + M[3] + '"/></g>' +
      '<ellipse cx="100" cy="102" rx="22" ry="14" fill="' + c.chest + '"/>' +
      '<g class="pt-eye"><circle cx="82" cy="82" r="8.5" fill="#3b2a55"/><circle cx="85" cy="78.5" r="3.2" fill="#fff"/><circle cx="79.5" cy="85" r="1.5" fill="#fff"/><path d="M72 76 L66 72 M73 73 L69 68" stroke="#3b2a55" stroke-width="2" stroke-linecap="round"/></g>' +
      '<g class="pt-eye"><circle cx="118" cy="82" r="8.5" fill="#3b2a55"/><circle cx="121" cy="78.5" r="3.2" fill="#fff"/><circle cx="115.5" cy="85" r="1.5" fill="#fff"/><path d="M128 76 L134 72 M127 73 L131 68" stroke="#3b2a55" stroke-width="2" stroke-linecap="round"/></g>' +
      '<ellipse cx="72" cy="98" rx="8" ry="5" fill="#ffa6c8" opacity=".6"/><ellipse cx="128" cy="98" rx="8" ry="5" fill="#ffa6c8" opacity=".6"/>' +
      '<circle cx="94" cy="99" r="1.8" fill="#c28aa8"/><circle cx="106" cy="99" r="1.8" fill="#c28aa8"/>' +
      '<path class="pt-smile" d="M100 103 Q100 109 94 108 M100 103 Q100 109 106 108" stroke="#7a4a72" stroke-width="2.3" fill="none" stroke-linecap="round"/>' + MOUTH + '</g>';
    var body = '<g transform="translate(100 168) scale(.72) translate(-100 -150)">' +
      '<g class="pt-tail"><path d="M142 150 Q196 150 186 108" fill="none" stroke="' + M[0] + '" stroke-width="12" stroke-linecap="round"/><path d="M142 156 Q190 160 184 122" fill="none" stroke="' + M[2] + '" stroke-width="10" stroke-linecap="round"/><path d="M140 162 Q180 170 178 134" fill="none" stroke="' + M[4] + '" stroke-width="9" stroke-linecap="round"/></g>' +
      '<ellipse cx="100" cy="152" rx="42" ry="32" fill="' + c.fur + '"/><ellipse cx="100" cy="160" rx="22" ry="20" fill="' + c.chest + '"/>' +
      '<ellipse cx="80" cy="182" rx="14" ry="9" fill="#ffd54a"/><ellipse cx="120" cy="182" rx="14" ry="9" fill="#ffd54a"/></g>';
    return wrapSVG(body, head);
  }
  /* ---- capybara (with a yuzu on its head), blue peacock and Chinese dragons ---- */
  function dotEye(cx, cy, r) {
    return '<g class="pt-eye"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#2b1d17"/><circle cx="' + (cx + r * .32) + '" cy="' + (cy - r * .36) + '" r="' + (r * .38) + '" fill="#fff"/><circle cx="' + (cx - r * .3) + '" cy="' + (cy + r * .35) + '" r="' + (r * .17) + '" fill="#fff"/></g>';
  }
  function capybaraArt(c) {
    var head = '<g transform="translate(100 98) scale(1.26) translate(-100 -85)">' +
      '<g class="pt-earL"><ellipse cx="63" cy="65" rx="8" ry="7.5" fill="' + c.fur + '"/><ellipse cx="63" cy="66" rx="4.5" ry="4" fill="' + c.ear + '"/></g>' +
      '<g class="pt-earR"><ellipse cx="137" cy="65" rx="8" ry="7.5" fill="' + c.fur + '"/><ellipse cx="137" cy="66" rx="4.5" ry="4" fill="' + c.ear + '"/></g>' +
      '<path d="M54 90 Q52 60 100 58 Q148 60 146 90 Q148 120 100 122 Q52 120 54 90Z" fill="' + c.fur + '"/>' +
      '<rect x="68" y="87" width="64" height="34" rx="17" fill="' + c.snout + '"/>' +
      '<rect x="80" y="86" width="40" height="16" rx="8" fill="' + c.nose + '"/><ellipse cx="91" cy="94" rx="3" ry="2.2" fill="#1f130c"/><ellipse cx="109" cy="94" rx="3" ry="2.2" fill="#1f130c"/><ellipse cx="94" cy="89.5" rx="6" ry="1.6" fill="#fff" opacity=".28"/>' +
      dotEye(75, 76, 5.6) + dotEye(125, 76, 5.6) +
      '<ellipse cx="62" cy="96" rx="8" ry="5" fill="#ff9d8a" opacity=".55"/><ellipse cx="138" cy="96" rx="8" ry="5" fill="#ff9d8a" opacity=".55"/>' +
      '<path class="pt-smile" d="M100 103 L100 107 M100 107 Q94 113 88 108 M100 107 Q106 113 112 108" stroke="#4a3224" stroke-width="2.3" fill="none" stroke-linecap="round"/>' + MOUTH +
      '<circle cx="100" cy="53" r="10" fill="#ffd34a"/><ellipse cx="96" cy="50" rx="3.2" ry="2" fill="#fff" opacity=".55"/><path d="M100 44 Q106 37 113 41 Q107 48 100 46Z" fill="#6bbf59"/></g>';
    var body = '<g transform="translate(100 168) scale(.72) translate(-100 -150)">' +
      '<g class="pt-tail"><ellipse cx="152" cy="148" rx="8" ry="7" fill="' + c.dark + '"/></g>' +
      '<path d="M50 150 Q50 118 100 118 Q150 118 150 150 Q150 184 100 184 Q50 184 50 150Z" fill="' + c.fur + '"/><ellipse cx="100" cy="166" rx="32" ry="16" fill="' + c.chest + '"/>' +
      '<ellipse cx="70" cy="184" rx="15" ry="9" fill="' + c.dark + '"/><ellipse cx="130" cy="184" rx="15" ry="9" fill="' + c.dark + '"/></g>';
    return wrapSVG(body, head);
  }
  function peacockArt(c) {
    var fan = '', i, a, x, y, ex, ey;
    for (i = 0; i < 9; i++) {
      a = (-90 + i * 22.5) * Math.PI / 180;
      x = 100 + Math.sin(a) * 78; y = 150 - Math.cos(a) * 78;
      ex = 100 + Math.sin(a) * 96; ey = 150 - Math.cos(a) * 96;
      fan += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="14" ry="36" fill="' + (i % 2 ? '#3cc4a8' : c.fur) + '" stroke="' + c.dark + '" stroke-width="2" transform="rotate(' + (-90 + i * 22.5) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>' +
        '<circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="8" fill="#ffd45e"/><circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="5" fill="#1f8fb8"/><circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="2.2" fill="#0f4f7a"/>';
    }
    var head = '<g transform="translate(100 98) scale(1.2) translate(-100 -85)">' +
      '<path d="M100 54 L100 32 M89 56 L80 38 M111 56 L120 38" stroke="' + c.dark + '" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
      '<circle cx="100" cy="29" r="6" fill="' + c.crest + '"/><circle cx="79" cy="35" r="5" fill="' + c.crest + '"/><circle cx="121" cy="35" r="5" fill="' + c.crest + '"/>' +
      '<ellipse cx="100" cy="86" rx="41" ry="36" fill="' + c.fur + '"/><ellipse cx="100" cy="91" rx="31" ry="23" fill="' + c.face + '"/>' +
      eye(82) + eye(118) +
      '<ellipse cx="71" cy="99" rx="8" ry="5" fill="#ff9aa8" opacity=".55"/><ellipse cx="129" cy="99" rx="8" ry="5" fill="#ff9aa8" opacity=".55"/>' +
      '<path d="M92 92 Q100 87 108 92 L100 107 Z" fill="' + c.beak + '"/><path d="M95.5 93 Q100 91 104.5 93" stroke="#fff" stroke-width="1.3" opacity=".6" fill="none"/>' +
      '<path class="pt-smile" d="M94 101 Q100 104 106 101" stroke="#c97a10" stroke-width="2" fill="none" stroke-linecap="round"/>' + MOUTH + '</g>';
    var body = '<g transform="translate(100 168) scale(.74) translate(-100 -150)">' +
      '<g class="pt-tail">' + fan + '</g>' +
      '<ellipse cx="100" cy="152" rx="40" ry="32" fill="' + c.fur + '"/><ellipse cx="100" cy="160" rx="23" ry="20" fill="' + c.chest + '"/>' +
      '<ellipse cx="62" cy="150" rx="12" ry="22" fill="' + c.dark + '" transform="rotate(14 62 150)"/><ellipse cx="138" cy="150" rx="12" ry="22" fill="' + c.dark + '" transform="rotate(-14 138 150)"/>' +
      '<path d="M86 178 L86 184 M114 178 L114 184" stroke="#e6a23c" stroke-width="5" stroke-linecap="round"/><ellipse cx="84" cy="186" rx="11" ry="4" fill="#e6a23c"/><ellipse cx="116" cy="186" rx="11" ry="4" fill="#e6a23c"/></g>';
    return wrapSVG(body, head);
  }
  /* one continuous, tapering snake body for the Chinese dragons: thick under the head, thin at the tail tip (no separate tail piece, so it never comes apart) */
  function snakeBody(c) {
    function bez(p, t) { var u = 1 - t; return [u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0], u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1]]; }
    var segs = [[[100, 132], [100, 150], [70, 148], [60, 164]], [[60, 164], [52, 180], [74, 192], [112, 190]], [[112, 190], [146, 189], [172, 182], [186, 164]], [[186, 164], [192, 156], [193, 152], [190, 148]]];
    var pts = [], i, k;
    segs.forEach(function (sg, si) { for (i = si ? 1 : 0; i <= 14; i++) pts.push(bez(sg, i / 14)); });
    var n = pts.length, nr = [], w = [];
    for (i = 0; i < n; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], L = Math.sqrt(tx * tx + ty * ty) || 1;
      nr.push([-ty / L, tx / L, tx / L, ty / L]);
      w.push(5 + 31 * Math.pow(1 - i / (n - 1), .75));
    }
    function off(i, f) { return (pts[i][0] + nr[i][0] * w[i] * f).toFixed(1) + ' ' + (pts[i][1] + nr[i][1] * w[i] * f).toFixed(1); }
    function band(i0, i1, f) {
      var d = 'M' + off(i0, f), j;
      for (j = i0 + 1; j <= i1; j++) d += 'L' + off(j, f);
      for (j = i1; j >= i0; j--) d += 'L' + off(j, -f);
      return d + 'Z';
    }
    var out = '<g fill="' + c.mane + '">';
    for (i = 5; i < n - 5; i += 4) {                                  // tufts along the outer edge of the curve
      var v0 = pts[i][0] - 112, v1 = pts[i][1] - 168, sg = (v0 * nr[i][0] + v1 * nr[i][1]) >= 0 ? 1 : -1;
      out += '<circle cx="' + (pts[i][0] + nr[i][0] * sg * (w[i] / 2 + 1)).toFixed(1) + '" cy="' + (pts[i][1] + nr[i][1] * sg * (w[i] / 2 + 1)).toFixed(1) + '" r="' + (4.4 + w[i] * .1).toFixed(1) + '"/>';
    }
    out += '</g>';
    function limb(i, sd, len, fr) {                                       // a tiny arm or leg: stub + dark foot + three claws; the root hides under the body
      var px = pts[i][0] + nr[i][0] * sd * (w[i] / 2 - 4), py = pts[i][1] + nr[i][1] * sd * (w[i] / 2 - 4);
      var dx = nr[i][0] * sd + nr[i][2] * .35, dy = nr[i][1] * sd + nr[i][3] * .35, Ln = Math.sqrt(dx * dx + dy * dy); dx /= Ln; dy /= Ln;
      var ex = px + dx * len, ey = py + dy * len, qx = -dy, qy = dx, claws = '', o; fr = fr || 6;
      for (o = -3.6; o <= 3.6; o += 3.6) claws += '<circle cx="' + (ex + dx * fr + qx * o).toFixed(1) + '" cy="' + (ey + dy * fr + qy * o).toFixed(1) + '" r="1.9" fill="' + c.horn + '"/>';
      return '<path d="M' + px.toFixed(1) + ' ' + py.toFixed(1) + 'L' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '" stroke="' + c.fur + '" stroke-width="9" stroke-linecap="round" fill="none"/>' +
        '<circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="' + fr + '" fill="' + c.dark + '"/>' + claws;
    }
    out += limb(8, -1, 12, 6) + limb(15, 1, 12, 6);                                              // two small front arms
    out += limb(35, 1, 8, 5) + limb(35, -1, 8, 5);   // two small hind legs near the tail, one on each side of the body
    out += '<path d="' + band(0, n - 1, .5) + '" fill="' + c.fur + '"/>';                // the whole body: ONE shape
    out += '<path d="' + band(7, n - 9, .2) + '" fill="' + c.chest + '"/>';              // belly band
    for (i = 8; i < n - 8; i += 2) {                                                      // belly plates
      out += '<path d="M' + off(i, .2) + 'L' + off(i, -.2) + '" stroke="' + c.belly + '" stroke-width="2" stroke-linecap="round" fill="none" opacity=".85"/>';
    }
    var P = pts[n - 1], T = [nr[n - 1][2], nr[n - 1][3]], N = [nr[n - 1][0], nr[n - 1][1]];
    function tuft(d, o, r) { return '<circle cx="' + (P[0] + T[0] * d + N[0] * o).toFixed(1) + '" cy="' + (P[1] + T[1] * d + N[1] * o).toFixed(1) + '" r="' + r + '" fill="' + c.mane + '"/>'; }
    out += tuft(7, 0, 6.5) + tuft(13, 5, 5) + tuft(13, -5, 5) + tuft(18, 0, 3.6);        // flame at the tail tip
    return '<g transform="translate(0 -12)">' + out + '</g>';
  }
  function dragonArt(c) {
    var head = '<g transform="translate(100 98) scale(1.24) translate(-100 -85)">' +
      '<path d="M72 60 Q66 36 56 30 Q62 52 82 58Z" fill="' + c.horn + '"/><path d="M64 43 Q56 42 52 47" stroke="' + c.horn + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<path d="M128 60 Q134 36 144 30 Q138 52 118 58Z" fill="' + c.horn + '"/><path d="M136 43 Q144 42 148 47" stroke="' + c.horn + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<g class="pt-earL"><path d="M58 70 Q38 62 34 82 Q46 88 62 82Z" fill="' + c.dark + '"/><path d="M56 73 Q46 71 44 79 Q52 82 58 79Z" fill="' + c.mane + '"/></g>' +
      '<g class="pt-earR"><path d="M142 70 Q162 62 166 82 Q154 88 138 82Z" fill="' + c.dark + '"/><path d="M144 73 Q154 71 156 79 Q148 82 142 79Z" fill="' + c.mane + '"/></g>' +
      '<g fill="' + c.mane + '"><circle cx="58" cy="94" r="9"/><circle cx="52" cy="106" r="8"/><circle cx="142" cy="94" r="9"/><circle cx="148" cy="106" r="8"/><circle cx="100" cy="49" r="9"/><circle cx="86" cy="51" r="8"/><circle cx="114" cy="51" r="8"/></g>' +
      '<ellipse cx="100" cy="86" rx="42" ry="37" fill="' + c.fur + '"/>' +
      '<path d="M93 60 H107 M95 65 H105 M92 70 H108 M100 60 V70" stroke="' + c.dark + '" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
      '<ellipse cx="100" cy="105" rx="26" ry="16" fill="' + c.chest + '"/><circle cx="92" cy="99" r="2.6" fill="' + c.dark + '"/><circle cx="108" cy="99" r="2.6" fill="' + c.dark + '"/>' +
      eye(80) + eye(120) +
      '<ellipse cx="68" cy="99" rx="8" ry="5" fill="#ff8f7a" opacity=".5"/><ellipse cx="132" cy="99" rx="8" ry="5" fill="#ff8f7a" opacity=".5"/>' +
      '<path d="M78 105 Q54 101 44 113 Q40 119 46 125" stroke="' + c.whisker + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M122 105 Q146 101 156 113 Q160 119 154 125" stroke="' + c.whisker + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path class="pt-smile" d="M92 108 Q100 115 108 108" stroke="#7a2a22" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + MOUTH + '</g>';
    var body = snakeBody(c);
    return wrapSVG(body, head);
  }
  /* ---- Chinese zodiac friends (2026-11-27): rat, ox, tiger, rabbit, snake, horse, sheep, monkey, rooster, pig ---- */
  function headG(inner, s) { return '<g transform="translate(100 98) scale(' + (s || 1.26) + ') translate(-100 -85)">' + inner + '</g>'; }
  function bodyG(inner) { return '<g transform="translate(100 168) scale(.72) translate(-100 -150)">' + inner + '</g>'; }
  function el(cx, cy, rx, ry, f, extra) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (extra || '') + '/>'; }
  function blush(y) { return el(70, y || 97, 8, 5, '#ff9fb0', ' opacity=".55"') + el(130, y || 97, 8, 5, '#ff9fb0', ' opacity=".55"'); }
  function smile(y, col) { y = y || 99; return '<path class="pt-smile" d="M100 ' + y + ' Q100 ' + (y + 7) + ' 93 ' + (y + 6) + ' M100 ' + y + ' Q100 ' + (y + 7) + ' 107 ' + (y + 6) + '" stroke="' + (col || '#3a2620') + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>'; }
  function plainBody(c, feet, extra) {
    return el(100, 152, 42, 31, c.fur) + el(100, 160, 23, 20, c.chest) + (extra || '') + el(78, 182, 14, 9, feet || c.dark) + el(122, 182, 14, 9, feet || c.dark);
  }
  function ratArt(c) {
    var head = '<g class="pt-earL">' + el(60, 54, 22, 21, c.fur) + el(60, 55, 14, 13, c.ear) + '</g><g class="pt-earR">' + el(140, 54, 22, 21, c.fur) + el(140, 55, 14, 13, c.ear) + '</g>' +
      el(100, 88, 43, 37, c.fur) + el(100, 100, 18, 12, c.chest) + eye(82) + eye(118) + blush(96) +
      '<path d="M84 96 L64 92 M84 100 L64 102 M116 96 L136 92 M116 100 L136 102" stroke="' + c.dark + '" stroke-width="1.6" stroke-linecap="round"/>' +
      el(100, 93, 5.5, 4, '#ff7f9b') + smile(97) + MOUTH;
    var body = '<g class="pt-tail"><path d="M136 160 Q176 168 172 136 Q168 116 150 124" fill="none" stroke="' + c.ear + '" stroke-width="6" stroke-linecap="round"/></g>' + plainBody(c, c.ear);
    return wrapSVG(bodyG(body), headG(head));
  }
  function oxArt(c) {
    var head = '<path d="M66 60 Q50 54 50 36 Q60 46 74 50Z" fill="' + c.horn + '" stroke="' + c.hornLine + '" stroke-width="2" stroke-linejoin="round"/><path d="M134 60 Q150 54 150 36 Q140 46 126 50Z" fill="' + c.horn + '" stroke="' + c.hornLine + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<g class="pt-earL">' + el(54, 78, 15, 8, c.fur, ' transform="rotate(-20 54 78)"') + el(54, 78, 9, 4.5, c.ear, ' transform="rotate(-20 54 78)"') + '</g><g class="pt-earR">' + el(146, 78, 15, 8, c.fur, ' transform="rotate(20 146 78)"') + el(146, 78, 9, 4.5, c.ear, ' transform="rotate(20 146 78)"') + '</g>' +
      el(100, 86, 42, 37, c.fur) + el(80, 64, 15, 10, c.patch, ' transform="rotate(-15 80 64)"') + eye(82) + eye(118) +
      el(100, 104, 27, 15, c.snout) + el(91, 102, 3.4, 2.6, '#7a3b3b') + el(109, 102, 3.4, 2.6, '#7a3b3b') + blush(92) + smile(107, '#7a3b3b');
    var body = '<g class="pt-tail"><path d="M140 150 Q166 150 160 126" fill="none" stroke="' + c.fur + '" stroke-width="5" stroke-linecap="round"/>' + el(160, 124, 5, 7, c.patch) + '</g>' +
      plainBody(c, c.patch, el(122, 140, 13, 9, c.patch));
    return wrapSVG(bodyG(body), headG(head));
  }
  function tigerArt(c) {
    var S = c.stripe;
    var head = '<g class="pt-earL">' + el(64, 56, 15, 14, c.fur) + el(64, 57, 8, 7, '#fff') + '</g><g class="pt-earR">' + el(136, 56, 15, 14, c.fur) + el(136, 57, 8, 7, '#fff') + '</g>' +
      el(100, 88, 44, 38, c.fur) +
      '<path d="M90 58 H110 M92 65 H108 M90 72 H110 M100 58 V72" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M57 80 L68 83 M56 90 L67 90 M143 80 L132 83 M144 90 L133 90" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>' +
      el(91, 100, 11, 9, c.chest) + el(109, 100, 11, 9, c.chest) + eye(82) + eye(118) + blush(96) + el(100, 94, 6, 4.2, '#e56a7a') + smile(98) + MOUTH;
    var body = '<g class="pt-tail"><path d="M138 152 Q170 156 168 124" fill="none" stroke="' + c.fur + '" stroke-width="9" stroke-linecap="round"/><path d="M160 146 l8 -3 M166 134 l7 0" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/></g>' +
      plainBody(c, c.chest, '<path d="M66 140 l10 4 M64 152 l10 2 M134 140 l-10 4 M136 152 l-10 2" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>');
    return wrapSVG(bodyG(body), headG(head));
  }
  function rabbitArt(c) {
    var head = '<g class="pt-earL">' + el(82, 34, 11, 30, c.fur, ' transform="rotate(-10 82 34)"') + el(82, 36, 6, 22, c.ear, ' transform="rotate(-10 82 36)"') + '</g>' +
      '<g class="pt-earR">' + el(118, 34, 11, 30, c.fur, ' transform="rotate(10 118 34)"') + el(118, 36, 6, 22, c.ear, ' transform="rotate(10 118 36)"') + '</g>' +
      el(100, 88, 43, 37, c.fur) + eye(82) + eye(118) + blush(96) + '<path d="M96 92 L104 92 L100 96Z" fill="#ff8fb0" stroke="#ff8fb0" stroke-width="2" stroke-linejoin="round"/>' +
      '<rect x="96.5" y="102" width="7" height="6" rx="1.5" fill="#fff" stroke="#d9c9d6" stroke-width="1"/>' + smile(96, '#8a5a6a') + MOUTH;
    var body = '<g class="pt-tail"><circle cx="146" cy="160" r="11" fill="#fff"/><circle cx="143" cy="157" r="4" fill="' + c.dark + '" opacity=".5"/></g>' + plainBody(c, c.dark);
    return wrapSVG(bodyG(body), headG(head));
  }
  function snakeArt(c) {
    var head = el(100, 88, 42, 34, c.fur) + el(76, 66, 6, 4, c.dark) + el(124, 66, 6, 4, c.dark) + el(100, 60, 5, 3.5, c.dark) + eye(82) + eye(118) + blush(96) +
      el(94, 92, 1.6, 1.6, c.dark) + el(106, 92, 1.6, 1.6, c.dark) + smile(97) + '<g class="pt-open"><path d="M100 104 L100 114 M100 114 L96 119 M100 114 L104 119" stroke="#e0455a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>';
    var body = '<g class="pt-tail"><path d="M146 176 Q172 170 166 150 Q162 140 170 134" fill="none" stroke="' + c.fur + '" stroke-width="10" stroke-linecap="round"/></g>' +
      el(100, 180, 52, 14, c.fur) + el(100, 182, 40, 7, c.chest) + el(100, 164, 44, 13, c.dark) + el(100, 162, 42, 12, c.fur) + el(100, 165, 32, 6, c.chest) +
      el(100, 147, 34, 12, c.fur) + el(100, 150, 24, 5, c.chest) + el(80, 178, 4, 3, c.dark) + el(122, 162, 4, 3, c.dark);
    return wrapSVG(bodyG(body), headG(head, 1.18));
  }
  function horseArt(c) {
    var head = '<g class="pt-earL"><path d="M66 60 L62 30 L86 48 Z" fill="' + c.fur + '" stroke="' + c.dark + '" stroke-width="2" stroke-linejoin="round"/><path d="M68 54 L66 38 L79 49 Z" fill="' + c.ear + '"/></g>' +
      '<g class="pt-earR"><path d="M134 60 L138 30 L114 48 Z" fill="' + c.fur + '" stroke="' + c.dark + '" stroke-width="2" stroke-linejoin="round"/><path d="M132 54 L134 38 L121 49 Z" fill="' + c.ear + '"/></g>' +
      el(100, 86, 42, 37, c.fur) + '<circle cx="88" cy="54" r="10" fill="' + c.mane + '"/><circle cx="100" cy="50" r="11" fill="' + c.mane + '"/><circle cx="112" cy="54" r="10" fill="' + c.mane + '"/><circle cx="100" cy="62" r="8" fill="' + c.mane + '"/>' +
      el(100, 70, 4, 6, '#fff', ' opacity=".9"') + eye(82) + eye(118) + el(100, 104, 25, 15, c.snout) + el(91, 102, 3.2, 2.4, c.dark) + el(109, 102, 3.2, 2.4, c.dark) + blush(92) + smile(107, '#5a3b26');
    var body = '<g class="pt-tail"><path d="M142 150 Q190 150 180 112" fill="none" stroke="' + c.mane + '" stroke-width="12" stroke-linecap="round"/><path d="M142 158 Q184 162 178 128" fill="none" stroke="' + c.mane + '" stroke-width="8" stroke-linecap="round"/></g>' + plainBody(c, c.mane);
    return wrapSVG(bodyG(body), headG(head));
  }
  function sheepArt(c) {
    var head = '<g class="pt-earL">' + el(54, 86, 14, 7, c.face, ' transform="rotate(20 54 86)"') + '</g><g class="pt-earR">' + el(146, 86, 14, 7, c.face, ' transform="rotate(-20 146 86)"') + '</g>' +
      ring(100, 80, 40, 34, 16, 13, c.fur) + el(100, 80, 40, 34, c.fur) +
      '<circle cx="64" cy="70" r="11" fill="' + c.horn + '"/><path d="M64 70 m-6 0 a6 6 0 1 0 6 -6" fill="none" stroke="' + c.hornLine + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="136" cy="70" r="11" fill="' + c.horn + '"/><path d="M136 70 m6 0 a6 6 0 1 1 -6 -6" fill="none" stroke="' + c.hornLine + '" stroke-width="2.4" stroke-linecap="round"/>' +
      el(100, 92, 32, 28, c.face) + ring(100, 66, 18, 6, 6, 7, c.fur) + eye(86) + eye(114) + blush(100) + el(100, 98, 5, 3.4, '#9a6a5a') + smile(101, '#7a4a3a') + MOUTH;
    var body = '<g class="pt-tail"><circle cx="146" cy="146" r="9" fill="' + c.fur + '"/></g>' + ring(100, 150, 40, 28, 18, 10, c.fur) + el(100, 152, 42, 30, c.fur) + el(100, 160, 20, 16, c.face) +
      el(78, 182, 10, 9, c.dark) + el(122, 182, 10, 9, c.dark);
    return wrapSVG(bodyG(body), headG(head));
  }
  function monkeyArt(c) {
    var head = '<g class="pt-earL"><circle cx="54" cy="86" r="15" fill="' + c.fur + '"/><circle cx="54" cy="86" r="9" fill="' + c.face + '"/></g><g class="pt-earR"><circle cx="146" cy="86" r="15" fill="' + c.fur + '"/><circle cx="146" cy="86" r="9" fill="' + c.face + '"/></g>' +
      el(100, 86, 43, 37, c.fur) + '<path d="M70 70 Q69 60 78 60 Q100 56 100 70 Q100 56 122 60 Q131 60 130 70 Q138 96 100 116 Q62 96 70 70Z" fill="' + c.face + '"/>' +
      eye(84) + eye(116) + blush(98) + el(96, 96, 1.8, 1.4, '#7a5034') + el(104, 96, 1.8, 1.4, '#7a5034') + smile(100, '#7a5034') + MOUTH + '<path d="M96 52 Q100 42 106 48" stroke="' + c.fur + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    var body = '<g class="pt-tail"><path d="M140 160 Q178 162 172 132 Q168 116 156 124 Q150 130 158 134" fill="none" stroke="' + c.fur + '" stroke-width="6" stroke-linecap="round"/></g>' + plainBody(c, c.face);
    return wrapSVG(bodyG(body), headG(head));
  }
  function roosterArt(c) {
    var head = '<g class="pt-earL"><circle cx="88" cy="50" r="9" fill="' + c.comb + '"/><circle cx="100" cy="45" r="11" fill="' + c.comb + '"/><circle cx="112" cy="50" r="9" fill="' + c.comb + '"/></g>' +
      el(100, 88, 42, 37, c.fur) + eye(82) + eye(118) + blush(97) +
      '<path d="M90 92 L110 92 L100 104Z" fill="' + c.beak + '" stroke="' + c.beak + '" stroke-width="3" stroke-linejoin="round"/>' + el(100, 112, 5, 6, c.comb) +
      '<g class="pt-open">' + el(100, 98, 5, 3, '#c0392b') + '</g>';
    var body = '<g class="pt-tail"><path d="M136 146 Q170 120 160 100" fill="none" stroke="' + c.t1 + '" stroke-width="10" stroke-linecap="round"/><path d="M138 152 Q178 136 176 112" fill="none" stroke="' + c.t2 + '" stroke-width="9" stroke-linecap="round"/><path d="M138 160 Q178 158 184 134" fill="none" stroke="' + c.t3 + '" stroke-width="8" stroke-linecap="round"/></g>' +
      el(100, 152, 40, 31, c.fur) + el(62, 150, 12, 20, c.dark, ' transform="rotate(15 62 150)"') + el(138, 150, 12, 20, c.dark, ' transform="rotate(-15 138 150)"') + el(100, 160, 22, 18, c.chest) +
      '<path d="M84 180 v10 M78 192 l6 -2 l6 2 M116 180 v10 M110 192 l6 -2 l6 2" stroke="' + c.beak + '" stroke-width="4" stroke-linecap="round" fill="none"/>';
    return wrapSVG(bodyG(body), headG(head));
  }
  function pigArt(c) {
    var head = '<g class="pt-earL"><path d="M66 62 L60 38 L86 52Z" fill="' + c.fur + '" stroke="' + c.dark + '" stroke-width="2" stroke-linejoin="round"/></g><g class="pt-earR"><path d="M134 62 L140 38 L114 52Z" fill="' + c.fur + '" stroke="' + c.dark + '" stroke-width="2" stroke-linejoin="round"/></g>' +
      el(100, 88, 44, 38, c.fur) + eye(80) + eye(120) + blush(98) + el(100, 98, 16, 11, c.snout) + el(94, 98, 3, 4.2, '#c25c7a') + el(106, 98, 3, 4.2, '#c25c7a') +
      '<path class="pt-smile" d="M93 112 Q100 117 107 112" stroke="#c25c7a" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    var body = '<g class="pt-tail"><path d="M142 150 q12 -4 10 -12 q-2 -8 -9 -4 q-6 6 4 8 q10 0 12 -8" fill="none" stroke="' + c.dark + '" stroke-width="3.5" stroke-linecap="round"/></g>' + plainBody(c, c.dark);
    return wrapSVG(bodyG(body), headG(head));
  }

  /* ---- little front paws that wave (2026-11-28). Drawn after the head, starting just under the chin; they rotate from the shoulder.
     Birds, the snake and the dragons keep their own shapes (no paws). ---- */
  var PAWLESS = { peacock: 1, dragon: 1, snake: 1, rooster: 1 };
  function paws(c, k) {
    if (PAWLESS[k]) return '';
    var fur = k === 'panda' ? '#2a2a30' : k === 'sheep' ? c.face : c.fur;
    var line = k === 'panda' ? '#15151a' : (c.dark || 'rgba(0,0,0,.25)');
    var tip = k === 'unicorn' ? '#ffd54a' : k === 'panda' ? '#3a3a42' : k === 'sheep' ? c.dark : (c.chest || c.fur);
    function arm(cls, x) {
      return '<g class="' + cls + '"><rect x="' + (x - 8.5) + '" y="148" width="17" height="30" rx="8.5" fill="' + fur + '" stroke="' + line + '" stroke-width="1.6"/><ellipse cx="' + x + '" cy="173" rx="8" ry="6" fill="' + tip + '" stroke="' + line + '" stroke-width="1.2"/>' +
        '<path d="M' + (x - 3) + ' 174 v3 M' + (x + 3) + ' 174 v3" stroke="' + (k === 'panda' ? '#55555e' : 'rgba(0,0,0,.18)') + '" stroke-width="1.3" stroke-linecap="round"/></g>';
    }
    return arm('pt-armL', 77) + arm('pt-armR', 123);
  }
  // one call for every species
  function dogSVG(key, look) {
    var c = PETS[key] || PETS.sunset, k = c.kind || 'dog';
    var svg = k === 'cat' ? catArt(c) : k === 'koala' ? koalaArt(c) : k === 'panda' ? pandaArt(c) : k === 'unicorn' ? unicornArt(c) :
      k === 'capybara' ? capybaraArt(c) : k === 'peacock' ? peacockArt(c) : k === 'dragon' ? dragonArt(c) :
      k === 'rat' ? ratArt(c) : k === 'ox' ? oxArt(c) : k === 'tiger' ? tigerArt(c) : k === 'rabbit' ? rabbitArt(c) : k === 'snake' ? snakeArt(c) :
      k === 'horse' ? horseArt(c) : k === 'sheep' ? sheepArt(c) : k === 'monkey' ? monkeyArt(c) : k === 'rooster' ? roosterArt(c) : k === 'pig' ? pigArt(c) : dogArt(key);
    return svg.replace('<!--HEAD-->', '').replace('<!--END-->', paws(c, k));
  }
  var ZODIAC_ZH = { zrat: '鼠', zox: '牛', ztiger: '虎', zrabbit: '兔', zsnake: '蛇', zhorse: '马', zsheep: '羊', zmonkey: '猴', zrooster: '鸡', zpig: '猪' };
  function petLabel(k) { return PETS[k].name + (ZODIAC_ZH[k] ? ' ' + ZODIAC_ZH[k] : ''); }
  function say(k) { var w = SAY[k], t = A.script() === 't'; return '<b>' + esc(t ? w.t : w.s) + '</b> ' + A.pinyinHTML(w.py, null, 'sm') + ' <i>' + esc(w.en) + '</i>'; }

  /* ---------------- adoption (first run) ---------------- */
  function pickName() { return NAMES[Math.floor(Math.random() * NAMES.length)]; }
  function adoptDog(color, name) {
    var d = { id: 'd' + (P.next++), color: color, name: (name || '').trim().slice(0, 12) || pickName(), full: 90, t: Date.now(), love: 0 };
    P.dogs.push(d); P.cur = d.id; save(); return d;
  }
  function renderAdopt() {
    var chosen = STARTERS[0];
    app.innerHTML =
      '<div class="screen has-tabs">' +
      '<div class="topbar"><span class="title gtitle">🐾 Your first pet</span>' + A.walletPill() + '</div>' +
      '<div class="pt-adopt"><h2>Choose your first puppy!</h2><p>It is free. Later you can save your stars to adopt more.</p>' +
      '<div class="pt-picks" id="ptpicks">' + STARTERS.map(function (k) {
        return '<button class="pt-pick' + (k === chosen ? ' on' : '') + '" data-c="' + k + '"><span class="pt-mini pt-r-idle">' + dogSVG(k) + '</span><span class="pt-pn">' + COLORS[k].name + '</span></button>';
      }).join('') + '</div>' +
      '<label class="pt-namebox">Name your puppy <input id="ptname" maxlength="12" autocomplete="off" autocapitalize="words" value="' + esc(pickName()) + '"></label>' +
      '<button class="btn primary pt-big" id="ptgo">🐾 Adopt!</button></div>' + A.tabbar('pet') + '</div>';
    document.getElementById('ptpicks').onclick = function (e) {
      var b = e.target.closest('.pt-pick'); if (!b) return;
      chosen = b.getAttribute('data-c');
      Array.prototype.forEach.call(document.querySelectorAll('.pt-pick'), function (x) { x.classList.toggle('on', x === b); });
    };
    document.getElementById('ptgo').onclick = function () {
      adoptDog(chosen, document.getElementById('ptname').value);
      FX.fanfare(); FX.confetti({ kind: 'big' }); A.go('#/pet');
    };
  }

  /* ---------------- main pet screen ---------------- */
  var timers = [], busy = false;
  function clearTimers() { timers.forEach(clearTimeout); timers = []; busy = false; }
  function tm(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function petIcon(d) { return { dog: '🐶', cat: '🐱', koala: '🐨', panda: '🐼', unicorn: '🦄', capybara: '🦫', peacock: '🦚', dragon: '🐉', rat: '🐭', ox: '🐮', tiger: '🐯', rabbit: '🐰', snake: '🐍', horse: '🐴', sheep: '🐑', monkey: '🐵', rooster: '🐓', pig: '🐷' }[kindOf(d)] || '🐾'; }
  function level(d) { return Math.min(10, 1 + Math.floor((d.love || 0) / 20)); }
  function mood(d) { return d.full >= 70 ? 'Full and happy!' : d.full >= 40 ? 'Doing great!' : 'Tummy rumbling... a snack would be wonderful! 🥣'; }

  function tray(d) {
    var items = [];
    if (P.kibble > 0) items.push({ f: KIBBLE, n: P.kibble });
    ALLFOODS.forEach(function (f) { if ((P.stock[f.id] || 0) > 0) items.push({ f: f, n: P.stock[f.id] }); });
    if (!items.length) return '<div class="pt-empty">Nothing to eat yet. 🥣 Kibble comes from <b>reading stories</b>. Treats come from the Food shop.</div>';
    return items.map(function (it) {
      return '<button class="pt-food-btn" data-food="' + it.f.id + '" aria-label="Give ' + it.f.name + '"><span class="pt-fe">' + it.f.e + '</span><span class="pt-fn">' + it.f.name + '</span><b class="pt-fcount">×' + it.n + '</b></button>';
    }).join('');
  }
  function goalLine() {
    if (!P.goal || P.dogs.some(function (x) { return x.color === P.goal; })) return '';
    var c = COLORS[P.goal], have = A.wallet().bal + A.wallet().gold * A.goldWorth, pct = Math.min(100, Math.round(have / c.price * 100));
    return '<button class="pt-goal" data-go="#/pet/dogs">⭐ Saving for ' + esc(petLabel(P.goal)) + ': <b>' + pct + '%</b><span class="pt-bar"><i style="width:' + pct + '%"></i></span></button>';
  }
  function header(mode) {
    var d = dog();
    return '<div class="topbar"><span class="title gtitle">' + petIcon(d) + ' ' + esc(d.name) + '</span>' + A.walletPill() + '</div>' +
      '<div class="modebar"><div class="seg" role="group" aria-label="Pet screens">' +
      '<button data-go="#/pet" class="' + (mode === 'pet' ? 'on' : '') + '">🐾 Pet</button>' +
      '<button data-go="#/pet/food" class="' + (mode === 'food' ? 'on' : '') + '">🍖 Food shop</button>' +
      '<button data-go="#/pet/dogs" class="' + (mode === 'dogs' ? 'on' : '') + '">🏠 Pets</button></div></div>';
  }

  function renderPet() {
    clearTimers();
    var d = dog(); refresh(d); save();
    app.innerHTML =
      '<div class="screen has-tabs">' + header('pet') +
      '<div class="pt-stage-wrap"><div class="pt-stage pt-r-idle' + (d.full < 40 ? ' pt-hungry' : '') + '" id="ptstage">' +
      '<div class="pt-bubble" id="ptbubble" hidden></div>' + dogSVG(d.color) + '</div></div>' +
      '<div class="pt-stats"><div class="pt-stat"><span>Tummy</span><span class="pt-bar"><i id="ptfull" style="width:' + Math.round(d.full) + '%"></i></span></div>' +
      '<div class="pt-stat pt-lv"><span>Love ❤️ Lv ' + level(d) + '</span><span class="pt-bar love"><i id="ptlove" style="width:' + (level(d) >= 10 ? 100 : ((d.love || 0) % 20) * 5) + '%"></i></span></div></div>' +
      '<div class="pt-mood" id="ptmood">' + mood(d) + '</div>' +
      goalLine() +
      '<div class="section-title">Feed ' + esc(d.name) + '</div><div class="pt-tray" id="pttray">' + tray(d) + '</div>' +
      '<div class="pt-tip">Tap ' + esc(d.name) + ' to say hi! 👋</div>' +
      A.tabbar('pet') + '</div>';
    A.onLeave(clearTimers);
    var stage = document.getElementById('ptstage');
    stage.onclick = function () { if (!busy) pet(d); };
    document.getElementById('pttray').onclick = function (e) {
      var b = e.target.closest('[data-food]'); if (!b || busy) return;
      give(d, b.getAttribute('data-food'));
    };
    if (d.full < 40) speak('hungry');
  }

  var SAYID = { woof: 'PET-01', meow: 'PET-02', hello: 'PET-03', yum: 'PET-04', hungry: 'PET-05', thanks: 'PET-06', love: 'PET-07', cheer: 'PET-08' };
  function speak(k, ms) {
    var b = document.getElementById('ptbubble'); if (!b) return;
    b.innerHTML = say(k); b.hidden = false;
    // the narrator says it too when she taps the pet (not for the quiet "hungry" bubble shown when the screen opens)
    if (ms && SAYID[k] && window.OWNV) window.OWNV.playFile(window.OWNV.file(SAYID[k]), false, true);
    tm(function () { b.hidden = true; }, ms || 2600);
  }
  function setClass(name) {
    var st = document.getElementById('ptstage'); if (!st) return null;
    st.className = 'pt-stage pt-r-' + name;
    void st.offsetWidth; return st;
  }
  function idle(d) {
    var st = document.getElementById('ptstage'); if (!st) return;
    st.className = 'pt-stage pt-r-idle' + (d.full < 40 ? ' pt-hungry' : '');
    busy = false;
  }
  // taps take turns (Oscar 2026-11-28): 1st tap waves hello, 2nd tap both paws up, 3rd tap a jump, then it starts again
  var tapN = 0, TAPS = [['wiggle', 1500, 'hi'], ['yay', 1700, 'love'], ['jump', 2000, 'cheer']];
  function pet(d) {
    var t = TAPS[tapN++ % TAPS.length];
    busy = true; FX.pop(); setClass(t[0]); speak(t[2] !== 'hi' ? t[2] : kindOf(d) === 'dog' ? 'woof' : kindOf(d) === 'cat' ? 'meow' : 'hello', 1800);
    d.love = (d.love || 0) + 0;   // tapping is just for fun: it never pays, so there is nothing to farm
    tm(function () { idle(d); }, t[1]);
  }
  var TRICK_MS = { chew: 2800, wiggle: 1800, spin: 2000, dance: 3800, jump: 2400, party: 4200, flip: 2600 };
  function give(d, id) {
    var f = id === 'kibble' ? KIBBLE : foodById(id); if (!f) return;
    if (id === 'kibble') { if (!(P.kibble > 0)) return; P.kibble--; } else { if (!(P.stock[id] > 0)) return; P.stock[id]--; }
    var lv0 = level(d);
    d.full = Math.min(100, d.full + f.full); d.love = (d.love || 0) + f.love * (f.fav === kindOf(d) ? 2 : 1); d.t = Date.now(); save();
    busy = true;
    var st = setClass(f.trick); st.querySelector('.pt-food').textContent = f.e;
    FX.pop(); speak('yum', 1800);
    if (f.trick === 'party' || f.trick === 'flip') { FX.fanfare(); FX.confetti({ kind: 'big' }); } else if (f.trick === 'dance' || f.trick === 'jump') { FX.ding(); }
    // when it says thank you / I love you, the paws join in: a wave or both paws up (picked at random)
    tm(function () { var g = document.getElementById('ptstage'); if (g) g.classList.add(Math.random() < .5 ? 'pt-p-wave' : 'pt-p-up'); speak(level(d) > lv0 ? 'love' : 'thanks', 2200); }, 1300);
    var full = document.getElementById('ptfull'), love = document.getElementById('ptlove');
    if (full) full.style.width = Math.round(d.full) + '%';
    if (love) love.style.width = (level(d) >= 10 ? 100 : ((d.love || 0) % 20) * 5) + '%';
    var mo = document.getElementById('ptmood'); if (mo) mo.textContent = level(d) > lv0 ? 'Level up! ' + esc(d.name) + ' is now Love Lv ' + level(d) + ' 🎉' : mood(d);
    var tr = document.getElementById('pttray'); if (tr) tr.innerHTML = tray(d);
    tm(function () { idle(d); }, TRICK_MS[f.trick] || 2500);
  }

  /* ---------------- food shop ---------------- */
  function renderFood() {
    clearTimers();
    var d = dog();
    app.innerHTML =
      '<div class="screen has-tabs">' + header('food') +
      '<p class="shophint">Treats cost ⭐ (🌟 counts as ' + A.goldWorth + ' ⭐). Every treat makes ' + esc(d.name) + ' do something different!</p>' + A.swapButton() +
      '<div class="pt-shop">' + foodList(d).map(function (f) {
        var have = P.stock[f.id] || 0, ok = A.canAfford(f.price);
        return '<div class="pt-item"><span class="pt-ie">' + f.e + '</span><span class="pt-in"><b>' + f.name + (f.fav ? ' <span class="pt-fav">❤ favorite</span>' : '') + '</b><small>Trick: ' + trickName(f.trick) + (have ? ' · you have ' + have : '') + '</small></span>' +
          '<button class="btn pt-buy' + (ok ? ' primary' : '') + '" data-buy="' + f.id + '"' + (ok ? '' : ' disabled') + '>⭐ ' + f.price + '</button></div>';
      }).join('') + '</div>' +
      '<p class="shophint">🥣 Kibble is free: you earn it by <b>reading stories</b>.</p>' +
      A.tabbar('pet') + '</div>';
    app.querySelector('.pt-shop').onclick = function (e) {
      var b = e.target.closest('[data-buy]'); if (!b || b.disabled) return;
      var f = foodById(b.getAttribute('data-buy'));
      if (!A.spendMixed(f.price)) return;
      P.stock[f.id] = (P.stock[f.id] || 0) + 1; save(); FX.pop();
      A.toast(f.e + ' ' + f.name + ' bought!'); renderFood();
    };
    A.bindSwap(app, renderFood);
  }
  function foodList(d) { var sp = SPECIAL[kindOf(d)]; return (sp ? [sp] : []).concat(FOODS); }
  function trickName(t) { return { wiggle: 'happy wiggle', chew: 'happy munch', spin: 'spin', dance: 'dance', jump: 'big jump', party: 'party!', flip: 'flip!' }[t] || t; }

  /* ---------------- pet store (save up for more pets) ---------------- */
  function renderDogs() {
    clearTimers();
    var d = dog(), have = A.wallet().bal + A.wallet().gold * A.goldWorth;
    function card(k) {
      var c = PETS[k], owned = P.dogs.filter(function (x) { return x.color === k; })[0];
      var pct = Math.min(100, Math.round(have / c.price * 100)), ok = have >= c.price;
      var action = owned ? (owned.id === P.cur ? '<span class="pt-here">✓ With you now</span>' : '<button class="btn" data-switch="' + owned.id + '">Play with ' + esc(owned.name) + '</button>')
        : '<span class="pt-bar"><i style="width:' + pct + '%"></i></span><div class="pt-prow"><b>⭐ ' + c.price + '</b>' + (ok ? '<button class="btn primary" data-adopt="' + k + '">Adopt!</button>' : '<button class="btn' + (P.goal === k ? ' on' : '') + '" data-goal="' + k + '">' + (P.goal === k ? '⭐ My goal' : 'Save for this') + '</button>') + '</div>' + (ok ? '' : '<small>' + (c.price - have) + ' more ⭐ to go</small>');
      return '<div class="pt-dcard' + (owned ? ' owned' : '') + '"><span class="pt-mini pt-r-idle">' + dogSVG(k) + '</span><b>' + esc(petLabel(k)) + '</b>' + (owned ? '<small>' + esc(owned.name) + '</small>' : '') + action + '</div>';
    }
    app.innerHTML =
      '<div class="screen has-tabs">' + header('dogs') +
      '<p class="shophint">New friends are special, so they cost a lot. Saving up takes patience, and it feels great when you get there! 🐷 You have ⭐ <b class="wnum">' + A.wallet().bal + '</b> and 🌟 <b class="gnum">' + A.wallet().gold + '</b>.</p>' + A.swapButton() +
      '<div id="ptstore">' + SECTIONS.map(function (sec) { return '<div class="section-title">' + sec.title + '</div><div class="pt-dogs">' + sec.keys.map(card).join('') + '</div>'; }).join('') + '</div>' + A.tabbar('pet') + '</div>';
    A.bindSwap(app, renderDogs);
    document.getElementById('ptstore').onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.getAttribute('data-switch')) { P.cur = b.getAttribute('data-switch'); save(); return A.go('#/pet'); }
      if (b.getAttribute('data-goal')) { P.goal = b.getAttribute('data-goal'); save(); return renderDogs(); }
      var k = b.getAttribute('data-adopt');
      if (k) nameAndAdopt(k);
    };
  }
  function nameAndAdopt(k) {
    var c = COLORS[k], el = document.createElement('div');
    el.className = 'win pt-name-overlay';
    el.innerHTML = '<div class="wincard"><div class="win-emoji"><span class="pt-mini pt-r-idle">' + dogSVG(k) + '</span></div><div class="win-title">Adopt ' + esc(petLabel(k)) + '!</div>' +
      '<label class="pt-namebox">Name your new friend <input id="ptn2" maxlength="12" autocomplete="off" value="' + esc(pickName()) + '"></label>' +
      '<div class="win-btns"><button class="btn primary" id="ptok">🐾 Adopt for ⭐ ' + c.price + '</button><button class="btn" id="ptno">Not yet</button></div></div>';
    document.body.appendChild(el);
    document.getElementById('ptno').onclick = function () { el.remove(); };
    document.getElementById('ptok').onclick = function () {
      if (!A.spendMixed(c.price)) { el.remove(); return; }
      adoptDog(k, document.getElementById('ptn2').value);
      if (P.goal === k) P.goal = null; save();
      el.remove(); FX.fanfare(); FX.confetti({ kind: 'big' }); A.go('#/pet');
    };
  }
});
