/*
  CONTENT — the ONLY file you edit to change what she practices.

  Each item:  s = simplified,  t = traditional (same length as s),
              py = pinyin with tone NUMBERS (1-4, 5 = neutral), one syllable per space
                   (e.g. "xi3 huan5" shows as "xǐ huan"; v = ü),
              alt = optional second pinyin spelling shown after a slash,
              en = English meaning.
  Each lesson also has a `sticker` emoji and an `accent` color for each style (used on the home screen and celebrations).

  After editing, run:  node scripts/build.mjs   (fetches stroke data + refreshes the offline cache)
*/
window.CONTENT = {
  appTitle: { s: '写汉字', t: '寫漢字' },
  lessons: [
    {
      id: 'l0',
      number: 0,
      sticker: '🌱',
      accent: '#8ab4ff',
      accentElena: '#b57be0',
      title: { s: '我和我的家', t: '我和我的家' },
      py: 'wo3 he2 wo3 de5 jia1',
      en: 'Me and My Family (review)',
      note: '的 works like the English "\'s": 妈妈的手机 = Mom\'s phone, and 我的 = my. Put 不 in front of 是 to say "is not": 不是 (bú shì).',
      characters: [
        { s: '我', t: '我', py: 'wo3', en: 'I, me' },
        { s: '你', t: '你', py: 'ni3', en: 'you' },
        { s: '他', t: '他', py: 'ta1', en: 'he, him' },
        { s: '她', t: '她', py: 'ta1', en: 'she, her' },
        { s: '们', t: '們', py: 'men5', en: 'more than one (我们 = we)' },
        { s: '是', t: '是', py: 'shi4', en: 'is, am, are' },
        { s: '不', t: '不', py: 'bu4', en: 'not' },
        { s: '的', t: '的', py: 'de5', en: 'belongs to (like \'s)' },
        { s: '妈', t: '媽', py: 'ma1', en: 'mom' },
        { s: '爸', t: '爸', py: 'ba4', en: 'dad' },
        { s: '哥', t: '哥', py: 'ge1', en: 'older brother' },
        { s: '姐', t: '姐', py: 'jie3', en: 'older sister' },
        { s: '弟', t: '弟', py: 'di4', en: 'little brother' },
        { s: '妹', t: '妹', py: 'mei4', en: 'little sister' },
        { s: '奶', t: '奶', py: 'nai3', en: 'grandma' },
        { s: '爷', t: '爺', py: 'ye2', en: 'grandpa' },
        { s: '猫', t: '貓', py: 'mao1', en: 'cat' },
        { s: '狗', t: '狗', py: 'gou3', en: 'dog' },
        { s: '手', t: '手', py: 'shou3', en: 'hand' },
        { s: '机', t: '機', py: 'ji1', en: 'machine' },
        { s: '电', t: '電', py: 'dian4', en: 'electric' },
        { s: '脑', t: '腦', py: 'nao3', en: 'brain' }
      ],
      words: [
        { s: '我们', t: '我們', py: 'wo3 men5', en: 'we, us' },
        { s: '你们', t: '你們', py: 'ni3 men5', en: 'you (more than one)' },
        { s: '他们', t: '他們', py: 'ta1 men5', en: 'they (boys or mixed)' },
        { s: '她们', t: '她們', py: 'ta1 men5', en: 'they (girls)' },
        { s: '不是', t: '不是', py: 'bu2 shi4', en: 'is not' },
        { s: '我的', t: '我的', py: 'wo3 de5', en: 'my' },
        { s: '妈妈', t: '媽媽', py: 'ma1 ma5', en: 'mom' },
        { s: '爸爸', t: '爸爸', py: 'ba4 ba5', en: 'dad' },
        { s: '哥哥', t: '哥哥', py: 'ge1 ge5', en: 'older brother' },
        { s: '姐姐', t: '姐姐', py: 'jie3 jie5', en: 'older sister' },
        { s: '弟弟', t: '弟弟', py: 'di4 di5', en: 'little brother' },
        { s: '妹妹', t: '妹妹', py: 'mei4 mei5', en: 'little sister' },
        { s: '奶奶', t: '奶奶', py: 'nai3 nai5', en: 'grandma' },
        { s: '爷爷', t: '爺爺', py: 'ye2 ye5', en: 'grandpa' },
        { s: '手机', t: '手機', py: 'shou3 ji1', en: 'cell phone' },
        { s: '电脑', t: '電腦', py: 'dian4 nao3', en: 'computer' }
      ]
    },
    {
      id: 'l1',
      number: 1,
      sticker: '🐼',          // sticker she earns for this lesson
      accent: '#4fd1c5',      // the lesson's color (Normal style)
      accentElena: '#e85a94', // ... and in Elena style
      title: { s: '在中文学校', t: '在中文學校' },
      py: 'zai4 zhong1 wen2 xue2 xiao4',
      en: 'At a Chinese School',
      characters: [
        { s: '在', t: '在', py: 'zai4', en: 'at, in' },
        { s: '教', t: '教', py: 'jiao1', en: 'to teach' },
        { s: '说', t: '說', py: 'shuo1', en: 'to say, to talk (说汉语 = speak Chinese)' },
        { s: '汉', t: '漢', py: 'han4', en: 'Chinese (Han)' },
        { s: '语', t: '語', py: 'yu3', en: 'language' },
        { s: '写', t: '寫', py: 'xie3', en: 'to write' },
        { s: '字', t: '字', py: 'zi4', en: 'character' },
        { s: '读', t: '讀', py: 'du2', en: 'to read' },
        { s: '歌', t: '歌', py: 'ge1', en: 'song' },
        { s: '画', t: '畫', py: 'hua4', en: 'to draw' },
        { s: '喜', t: '喜', py: 'xi3', en: 'to like' },
        { s: '欢', t: '歡', py: 'huan1', en: 'joyful (喜欢 = to like)' },
        { s: '跑', t: '跑', py: 'pao3', en: 'to run' },
        { s: '跳', t: '跳', py: 'tiao4', en: 'to jump' },
        { s: '笑', t: '笑', py: 'xiao4', en: 'to laugh, to smile' },
        { s: '以', t: '以', py: 'yi3', en: 'by means of (以后 = later)' },
        { s: '本', t: '本', py: 'ben3', en: 'root, origin (本领 = skill)' },
        { s: '领', t: '領', py: 'ling3', en: 'to lead (本领 = skill)' }
      ],
      words: [
        { s: '在家', t: '在家', py: 'zai4 jia1', en: 'at home' },
        { s: '在学校', t: '在學校', py: 'zai4 xue2 xiao4', en: 'at school' },
        { s: '中文', t: '中文', py: 'zhong1 wen2', en: 'Chinese (language)' },
        { s: '汉语', t: '漢語', py: 'han4 yu3', en: 'Chinese language' },
        { s: '说汉语', t: '說漢語', py: 'shuo1 han4 yu3', en: 'to speak Chinese' },
        { s: '汉字', t: '漢字', py: 'han4 zi4', en: 'Chinese characters' },
        { s: '写字', t: '寫字', py: 'xie3 zi4', en: 'to write characters' },
        { s: '画画儿', t: '畫畫兒', py: 'hua4 huar4', en: 'to draw pictures' },
        { s: '儿歌', t: '兒歌', py: 'er2 ge1', en: 'nursery rhyme' },
        { s: '喜欢', t: '喜歡', py: 'xi3 huan5', en: 'to like' },
        { s: '长大', t: '長大', py: 'zhang3 da4', en: 'to grow up' },
        { s: '以后', t: '以後', py: 'yi3 hou4', en: 'later, after' },
        { s: '本领', t: '本領', py: 'ben3 ling3', en: 'skill, ability' }
      ]
    },
    {
      id: 'l2',
      number: 2,
      sticker: '✏️',
      accent: '#f2b632',
      accentElena: '#8a6fe0',
      title: { s: '教室里', t: '教室裡' },
      py: 'jiao4 shi4 li3',
      en: 'In the Classroom',
      note: 'Add 吗 at the end of a sentence to ask a yes/no question: 这是你的书吗？ = Is this your book? Say 不是 to answer "no".',
      characters: [
        { s: '教', t: '教', py: 'jiao4', en: 'teaching (教室 = classroom)' },
        { s: '室', t: '室', py: 'shi4', en: 'room' },
        { s: '里', t: '裡', py: 'li3', en: 'inside' },
        { s: '书', t: '書', py: 'shu1', en: 'book' },
        { s: '吗', t: '嗎', py: 'ma5', en: 'question word (ends a yes/no question)' },
        { s: '不', t: '不', py: 'bu4', en: 'not' },
        { s: '那', t: '那', py: 'na4', en: 'that' },
        { s: '她', t: '她', py: 'ta1', en: 'she, her' },
        { s: '笔', t: '筆', py: 'bi3', en: 'pen, pencil' },
        { s: '本', t: '本', py: 'ben3', en: 'for books (本子 = notebook)' },
        { s: '子', t: '子', py: 'zi3', en: 'small thing (本子 = notebook)' },
        { s: '讲', t: '講', py: 'jiang3', en: 'to speak' },
        { s: '请', t: '請', py: 'qing3', en: 'please' },
        { s: '叫', t: '叫', py: 'jiao4', en: 'to call, to be called' },
        { s: '都', t: '都', py: 'dou1', en: 'all, both' },
        { s: '还', t: '還', py: 'hai2', en: 'also, still' },
        { s: '心', t: '心', py: 'xin1', en: 'heart (放心 = don\'t worry)' }
      ],
      words: [
        { s: '教室', t: '教室', py: 'jiao4 shi4', en: 'classroom' },
        { s: '本子', t: '本子', py: 'ben3 zi5', en: 'notebook' },
        { s: '亲爱', t: '親愛', py: 'qin1 ai4', en: 'dear' },
        { s: '已经', t: '已經', py: 'yi3 jing1', en: 'already' },
        { s: '一定', t: '一定', py: 'yi2 ding4', en: 'for sure, must' },
        { s: '知道', t: '知道', py: 'zhi1 dao5', en: 'to know' },
        { s: '英文', t: '英文', py: 'ying1 wen2', en: 'English (language)' },
        { s: '放心', t: '放心', py: 'fang4 xin1', en: 'don\'t worry' }
      ]
    },
    {
      id: 'l3',
      number: 3,
      sticker: '🎒',
      accent: '#ff8a5b',
      accentElena: '#f08a4b',
      title: { s: '放学了', t: '放學了' },
      py: 'fang4 xue2 le5',
      en: 'Class Is Over',
      characters: [
        { s: '放', t: '放', py: 'fang4', en: 'to let go (放学 = class is over)' },
        { s: '今', t: '今', py: 'jin1', en: 'today' },
        { s: '星', t: '星', py: 'xing1', en: 'star' },
        { s: '期', t: '期', py: 'qi1', en: 'period (星期 = week)' },
        { s: '告', t: '告', py: 'gao4', en: 'to tell' },
        { s: '诉', t: '訴', py: 'su4', en: 'to tell (告诉 = to tell someone)' },
        { s: '午', t: '午', py: 'wu3', en: 'noon' },
        { s: '朋', t: '朋', py: 'peng2', en: 'friend' },
        { s: '友', t: '友', py: 'you3', en: 'friend' },
        { s: '问', t: '問', py: 'wen4', en: 'to ask' },
        { s: '谁', t: '誰', py: 'shei2', alt: 'shui2', en: 'who' },
        { s: '听', t: '聽', py: 'ting1', en: 'to listen' },
        { s: '心', t: '心', py: 'xin1', en: 'heart (放心 = don\'t worry)' },
        { s: '拿', t: '拿', py: 'na2', en: 'to take, to hold' },
        { s: '先', t: '先', py: 'xian1', en: 'first' },
        { s: '鸡', t: '雞', py: 'ji1', en: 'chicken' },
        { s: '再', t: '再', py: 'zai4', en: 'again, then' },
        { s: '话', t: '話', py: 'hua4', en: 'words, speech' }
      ],
      words: [
        { s: '放学', t: '放學', py: 'fang4 xue2', en: 'class is over' },
        { s: '放心', t: '放心', py: 'fang4 xin1', en: 'don\'t worry' },
        { s: '告诉', t: '告訴', py: 'gao4 su5', en: 'to tell' },
        { s: '今天', t: '今天', py: 'jin1 tian1', en: 'today' },
        { s: '星期一', t: '星期一', py: 'xing1 qi1 yi1', en: 'Monday' },
        { s: '上午', t: '上午', py: 'shang4 wu3', en: 'morning' },
        { s: '中午', t: '中午', py: 'zhong1 wu3', en: 'noon' },
        { s: '下午', t: '下午', py: 'xia4 wu3', en: 'afternoon' },
        { s: '朋友', t: '朋友', py: 'peng2 you5', en: 'friend' },
        { s: '星期', t: '星期', py: 'xing1 qi1', en: 'week' },
        { s: '开心', t: '開心', py: 'kai1 xin1', en: 'happy' },
        { s: '每天', t: '每天', py: 'mei3 tian1', en: 'every day' },
        { s: '听话', t: '聽話', py: 'ting1 hua4', en: 'to obey, to listen well' },
        { s: '画家', t: '畫家', py: 'hua4 jia1', en: 'artist, painter' }
      ]
    },
    {
      id: 'l4',
      number: 4,
      sticker: '🙏',
      accent: '#59b98a',
      accentElena: '#d96ba0',
      title: { s: '讲礼貌', t: '講禮貌' },
      py: 'jiang3 li3 mao4',
      en: 'Practise Good Manners',
      note: '<b>没</b> + a verb means "did not" or "does not": 没去 = did not go, 没看 = did not look. <b>对不起</b> and <b>没关系</b> go together: first you say sorry, then the other person says "it\'s OK". <b>您</b> is a very polite way to say 你, for teachers and grown-ups.',
      characters: [
        { s: '用', t: '用', py: 'yong4', en: 'to use' },
        { s: '记', t: '記', py: 'ji4', en: 'to remember, to write down' },
        { s: '请', t: '請', py: 'qing3', en: 'please' },
        { s: '谢', t: '謝', py: 'xie4', en: 'to thank' },
        { s: '对', t: '對', py: 'dui4', en: 'correct (对不起 = sorry)' },
        { s: '起', t: '起', py: 'qi3', en: 'to rise (对不起 = sorry)' },
        { s: '没', t: '沒', py: 'mei2', en: 'not have (没关系 = it\'s OK)' },
        { s: '关', t: '關', py: 'guan1', en: 'to close, to connect' },
        { s: '系', t: '係', py: 'xi4', en: 'relationship (没关系 = it\'s OK)' },
        { s: '再', t: '再', py: 'zai4', en: 'again (再见 = goodbye)' },
        { s: '做', t: '做', py: 'zuo4', en: 'to do, to be (做朋友 = to be friends)' },
        { s: '孩', t: '孩', py: 'hai2', en: 'child' },
        { s: '拍', t: '拍', py: 'pai1', en: 'to clap, to pat' },
        { s: '着', t: '着', py: 'zhe5', en: 'shows an action going on (拉着手 = holding hands)' },
        { s: '拉', t: '拉', py: 'la1', en: 'to pull (拉手 = to hold hands)' }
      ],
      words: [
        { s: '谢谢', t: '謝謝', py: 'xie4 xie5', en: 'thank you' },
        { s: '对不起', t: '對不起', py: 'dui4 bu5 qi3', en: 'sorry' },
        { s: '没关系', t: '沒關係', py: 'mei2 guan1 xi5', en: 'it\'s OK, never mind' },
        { s: '再见', t: '再見', py: 'zai4 jian4', en: 'goodbye' },
        { s: '孩子', t: '孩子', py: 'hai2 zi5', en: 'child' },
        { s: '拍手', t: '拍手', py: 'pai1 shou3', en: 'to clap' },
        { s: '拉手', t: '拉手', py: 'la1 shou3', en: 'to hold hands' }
      ]
    },
    /*L5-9:lessons*/
    {
      id: "l5",
      number: 5,
      sticker: "🎂",
      accent: "#ef6f8a",
      accentElena: "#5bb8e8",
      title: { s: "买东西", t: "買東西" },
      py: "mai3 dong1 xi5",
      en: "Go Shopping",
      note: "<b>给</b> + a person + a verb = do it for someone: 妈妈给我买了面包 = Mom bought bread for me. <b>了</b> after a verb means it already happened: 买了 = bought. <b>一张</b> is for flat things: 一张卡 (a card), 一张画 (a picture). The 加横歌 poem plays with shapes: add one flat line (横) to 一 and you get 二!",
      characters: [
        { s: "买", t: "買", py: "mai3", en: "to buy" },
        { s: "岁", t: "歲", py: "sui4", en: "years old" },
        { s: "昨", t: "昨", py: "zuo2", en: "yesterday (昨天)" },
        { s: "给", t: "給", py: "gei3", en: "to give; for" },
        { s: "蛋", t: "蛋", py: "dan4", en: "egg (蛋糕 = cake)" },
        { s: "包", t: "包", py: "bao1", en: "bag; bun (面包 = bread)" },
        { s: "果", t: "果", py: "guo3", en: "fruit (水果)" },
        { s: "玩", t: "玩", py: "wan2", en: "to play" },
        { s: "具", t: "具", py: "ju4", en: "tool (玩具 = toy)" },
        { s: "哥", t: "哥", py: "ge1", en: "older brother" },
        { s: "姐", t: "姐", py: "jie3", en: "older sister" },
        { s: "张", t: "張", py: "zhang1", en: "for flat things (一张卡 = a card)" },
        { s: "卡", t: "卡", py: "ka3", en: "card" },
        { s: "唱", t: "唱", py: "chang4", en: "to sing" },
        { s: "加", t: "加", py: "jia1", en: "to add" },
        { s: "横", t: "橫", py: "heng2", en: "a flat stroke (一)" },
        { s: "变", t: "變", py: "bian4", en: "to change" },
        { s: "成", t: "成", py: "cheng2", en: "to become (变成 = turn into)" },
        { s: "干", t: "干", py: "gan1", en: "dry" },
        { s: "坏", t: "壞", py: "huai4", en: "bad, broken" }
      ],
      words: [
        { s: "东西", t: "東西", py: "dong1 xi5", en: "things, stuff" },
        { s: "今年", t: "今年", py: "jin1 nian2", en: "this year" },
        { s: "昨天", t: "昨天", py: "zuo2 tian1", en: "yesterday" },
        { s: "生日", t: "生日", py: "sheng1 ri4", en: "birthday" },
        { s: "面包", t: "麵包", py: "mian4 bao1", en: "bread" },
        { s: "牛奶", t: "牛奶", py: "niu2 nai3", en: "milk" },
        { s: "水果", t: "水果", py: "shui3 guo3", en: "fruit" },
        { s: "玩具", t: "玩具", py: "wan2 ju4", en: "toy" },
        { s: "哥哥", t: "哥哥", py: "ge1 ge5", en: "older brother" },
        { s: "姐姐", t: "姐姐", py: "jie3 jie5", en: "older sister" },
        { s: "唱歌", t: "唱歌", py: "chang4 ge1", en: "to sing" },
        { s: "变成", t: "變成", py: "bian4 cheng2", en: "to turn into" }
      ]
    },
    {
      id: "l6",
      number: 6,
      sticker: "🧹",
      accent: "#7c8cf0",
      accentElena: "#f2a03d",
      title: { s: "我会做的事", t: "我會做的事" },
      py: "wo3 hui4 zuo4 de5 shi4",
      en: "Things I Can Do",
      note: "<b>会</b> + a verb = can do something you learned: 我会洗衣服 = I can wash clothes. <b>别</b> + a verb = don't: 别说 = don't say. <b>还</b> = also, on top of that: 还会洗澡 = can also take a bath.",
      characters: [
        { s: "会", t: "會", py: "hui4", en: "can, know how to" },
        { s: "事", t: "事", py: "shi4", en: "thing, matter" },
        { s: "可", t: "可", py: "ke3", en: "can (可是 = but)" },
        { s: "别", t: "別", py: "bie2", en: "don't" },
        { s: "收", t: "收", py: "shou1", en: "to put away, to collect" },
        { s: "拾", t: "拾", py: "shi2", en: "to pick up (收拾 = to tidy up)" },
        { s: "房", t: "房", py: "fang2", en: "house, room" },
        { s: "间", t: "間", py: "jian1", en: "room (房间)" },
        { s: "还", t: "還", py: "hai2", en: "also, still" },
        { s: "洗", t: "洗", py: "xi3", en: "to wash" },
        { s: "饿", t: "餓", py: "e4", en: "hungry" },
        { s: "毛", t: "毛", py: "mao2", en: "fur, hair" },
        { s: "抱", t: "抱", py: "bao4", en: "to hug, to carry in your arms" },
        { s: "猫", t: "貓", py: "mao1", en: "cat" },
        { s: "破", t: "破", py: "po4", en: "torn, broken" },
        { s: "赶", t: "趕", py: "gan3", en: "to chase" }
      ],
      words: [
        { s: "可是", t: "可是", py: "ke3 shi4", en: "but" },
        { s: "收拾", t: "收拾", py: "shou1 shi5", en: "to tidy up" },
        { s: "房间", t: "房間", py: "fang2 jian1", en: "room" },
        { s: "不少", t: "不少", py: "bu4 shao3", en: "quite a lot" },
        { s: "洗手", t: "洗手", py: "xi3 shou3", en: "to wash your hands" },
        { s: "抓破", t: "抓破", py: "zhua1 po4", en: "to scratch and tear" },
        { s: "赶跑", t: "趕跑", py: "gan3 pao3", en: "to chase away" }
      ]
    },
    {
      id: "l7",
      number: 7,
      sticker: "🙌",
      accent: "#3fb6a8",
      accentElena: "#e06c6c",
      title: { s: "人有两件宝", t: "人有兩件寶" },
      py: "ren2 you3 liang3 jian4 bao3",
      en: "Two Treasures: Hands and Brain",
      note: "Use <b>两</b> (not 二) before a measure word: 两件宝, 两个人. <b>又…又…</b> = both… and…: 又写又画 = writes and draws. <b>得</b> after a verb tells how well: 做得好 = does it well, and 做不好 = can't do it well.",
      characters: [
        { s: "两", t: "兩", py: "liang3", en: "two (两个 = two of them)" },
        { s: "件", t: "件", py: "jian4", en: "for things and matters (一件事)" },
        { s: "宝", t: "寶", py: "bao3", en: "treasure" },
        { s: "双", t: "雙", py: "shuang1", en: "a pair, both (双手)" },
        { s: "脑", t: "腦", py: "nao3", en: "brain" },
        { s: "工", t: "工", py: "gong1", en: "work" },
        { s: "思", t: "思", py: "si1", en: "to think" },
        { s: "考", t: "考", py: "kao3", en: "to think; to test (思考 = to think)" },
        { s: "作", t: "作", py: "zuo4", en: "to do, to work (工作)" },
        { s: "万", t: "萬", py: "wan4", en: "ten thousand" },
        { s: "又", t: "又", py: "you4", en: "again; and also" },
        { s: "得", t: "得", py: "de5", en: "after a verb: 做得好 = does it well" },
        { s: "棵", t: "棵", py: "ke1", en: "for trees (一棵树)" },
        { s: "树", t: "樹", py: "shu4", en: "tree" },
        { s: "杈", t: "杈", py: "cha4", en: "a fork of a branch" },
        { s: "叶", t: "葉", py: "ye4", en: "leaf" },
        { s: "支", t: "支", py: "zhi1", en: "for pens (一支笔)" },
        { s: "全", t: "全", py: "quan2", en: "all, whole" }
      ],
      words: [
        { s: "工作", t: "工作", py: "gong1 zuo4", en: "work, job" },
        { s: "双手", t: "雙手", py: "shuang1 shou3", en: "both hands" },
        { s: "大脑", t: "大腦", py: "da4 nao3", en: "brain" },
        { s: "思考", t: "思考", py: "si1 kao3", en: "to think" },
        { s: "没有", t: "沒有", py: "mei2 you3", en: "not have, there is no" },
        { s: "小树", t: "小樹", py: "xiao3 shu4", en: "little tree" }
      ]
    },
    {
      id: "l8",
      number: 8,
      sticker: "🌙",
      accent: "#5a78d6",
      accentElena: "#c98ae0",
      title: { s: "月亮会不会跟人走", t: "月亮會不會跟人走" },
      py: "yue4 liang5 hui4 bu5 hui4 gen1 ren2 zou3",
      en: "Does the Moon Follow Us?",
      note: "<b>会不会</b> asks \"will it?\" or \"can you?\": 你会不会说中文? = Can you speak Chinese? <b>为什么</b> = why. <b>很</b> = very: 很高很远 = very high and very far. <b>地</b> after a describing word tells HOW: 高兴地说 = says happily.",
      characters: [
        { s: "亮", t: "亮", py: "liang4", en: "bright (月亮 = moon)" },
        { s: "跟", t: "跟", py: "gen1", en: "to follow; with" },
        { s: "也", t: "也", py: "ye3", en: "also, too" },
        { s: "为", t: "為", py: "wei4", en: "for (为什么 = why)" },
        { s: "什", t: "什", py: "shen2", en: "(什么 = what)" },
        { s: "么", t: "麼", py: "me5", en: "(什么 = what)" },
        { s: "很", t: "很", py: "hen3", en: "very" },
        { s: "远", t: "遠", py: "yuan3", en: "far" },
        { s: "哪", t: "哪", py: "na3", en: "which, where (哪儿 = where)" },
        { s: "都", t: "都", py: "dou1", en: "all, both" },
        { s: "觉", t: "覺", py: "jue2", en: "to feel (觉得)" },
        { s: "地", t: "地", py: "de5", en: "after a describing word: 高兴地说 = says happily" },
        { s: "明", t: "明", py: "ming2", en: "bright, clear (明白 = to understand)" },
        { s: "弯", t: "彎", py: "wan1", en: "curved" },
        { s: "船", t: "船", py: "chuan2", en: "boat" },
        { s: "只", t: "只", py: "zhi3", en: "only" },
        { s: "往", t: "往", py: "wang3", en: "toward" },
        { s: "球", t: "球", py: "qiu2", en: "ball (地球 = the Earth)" },
        { s: "停", t: "停", py: "ting2", en: "to stop" }
      ],
      words: [
        { s: "月亮", t: "月亮", py: "yue4 liang5", en: "moon" },
        { s: "为什么", t: "為什麼", py: "wei4 shen2 me5", en: "why" },
        { s: "什么", t: "什麼", py: "shen2 me5", en: "what" },
        { s: "觉得", t: "覺得", py: "jue2 de5", en: "to feel, to think" },
        { s: "明白", t: "明白", py: "ming2 bai5", en: "to understand" },
        { s: "星星", t: "星星", py: "xing1 xing5", en: "star" },
        { s: "地球", t: "地球", py: "di4 qiu2", en: "the Earth" }
      ]
    },
    {
      id: "l9",
      number: 9,
      sticker: "🐟",
      accent: "#f08a3c",
      accentElena: "#4fb88a",
      title: { s: "为什么", t: "為什麼" },
      py: "wei4 shen2 me5",
      en: "Why?",
      note: "<b>能</b> = can, be able to: 鱼儿在水里能呼吸 = fish can breathe in water. <b>从…到…</b> = from… to…: 从东走到西 = goes from east to west. <b>长</b> has two sounds: zhǎng = to grow (长大), cháng = long.",
      characters: [
        { s: "时", t: "時", py: "shi2", en: "time; when (夏天时 = in summer)" },
        { s: "夜", t: "夜", py: "ye4", en: "night" },
        { s: "光", t: "光", py: "guang1", en: "light" },
        { s: "河", t: "河", py: "he2", en: "river" },
        { s: "流", t: "流", py: "liu2", en: "to flow" },
        { s: "动", t: "動", py: "dong4", en: "to move (流动 = to flow)" },
        { s: "湖", t: "湖", py: "hu2", en: "lake" },
        { s: "飞", t: "飛", py: "fei1", en: "to fly" },
        { s: "游", t: "游", py: "you2", en: "to swim" },
        { s: "长", t: "長", py: "zhang3", en: "to grow (长大 = to grow up)" },
        { s: "想", t: "想", py: "xiang3", en: "to think; to miss" },
        { s: "弟", t: "弟", py: "di4", en: "younger brother" },
        { s: "怪", t: "怪", py: "guai4", en: "strange" },
        { s: "能", t: "能", py: "neng2", en: "can, be able to" },
        { s: "从", t: "從", py: "cong2", en: "from" },
        { s: "低", t: "低", py: "di1", en: "low" },
        { s: "急", t: "急", py: "ji2", en: "in a hurry (着急 = worried)" }
      ],
      words: [
        { s: "夏天", t: "夏天", py: "xia4 tian1", en: "summer" },
        { s: "冬天", t: "冬天", py: "dong1 tian1", en: "winter" },
        { s: "哪里", t: "哪裡", py: "na3 li5", en: "where" },
        { s: "光明", t: "光明", py: "guang1 ming2", en: "light, brightness" },
        { s: "大人", t: "大人", py: "da4 ren5", en: "grown-ups" },
        { s: "这么", t: "這麼", py: "zhe4 me5", en: "like this, so" },
        { s: "流动", t: "流動", py: "liu2 dong4", en: "to flow" },
        { s: "长大", t: "長大", py: "zhang3 da4", en: "to grow up" },
        { s: "问题", t: "問題", py: "wen4 ti2", en: "question" },
        { s: "着急", t: "着急", py: "zhao2 ji2", en: "worried, in a hurry" },
        { s: "弟弟", t: "弟弟", py: "di4 di5", en: "younger brother" }
      ]
    }
    /*/L5-9:lessons*/
  ],

  /* WORD LAB: extra words she can discover by combining characters from her book.
     group 'starter' = built only from her book's characters; 'stretch' = adds one or two NEW characters.
     `how` is the little "why it means that" story shown on the word card. */
  lab: {
    title: { s: '词语', t: '詞語' },
    words: [
      { group: 'starter', s: '学生', t: '學生', py: 'xue2 sheng5', en: 'student', how: '学 (study) + 生 (a person growing up) = student!' },
      { group: 'starter', s: '同学', t: '同學', py: 'tong2 xue2', en: 'classmate', how: '同 (same) + 学 (study) = people who study together: classmates!' },
      { group: 'starter', s: '上学', t: '上學', py: 'shang4 xue2', en: 'go to school', how: '上 (go to) + 学 (study) = go to school!' },
      { group: 'starter', s: '小学', t: '小學', py: 'xiao3 xue2', en: 'elementary school', how: '小 (small) + 学 (school) = elementary school.' },
      { group: 'starter', s: '大学', t: '大學', py: 'da4 xue2', en: 'university, college', how: '大 (big) + 学 (school) = university!' },
      { group: 'starter', s: '生日', t: '生日', py: 'sheng1 ri4', en: 'birthday', how: '生 (born) + 日 (day) = birthday!' },
      { group: 'starter', s: '老师', t: '老師', py: 'lao3 shi1', en: 'teacher', how: '老 (wise, experienced) + 师 (master) = teacher.' },
      { group: 'starter', s: '开心', t: '開心', py: 'kai1 xin1', en: 'happy', how: '开 (open) + 心 (heart) = an open heart: happy!' },
      { group: 'starter', s: '小心', t: '小心', py: 'xiao3 xin1', en: 'be careful', how: '小 (small) + 心 (heart) = be careful, take care.' },
      { group: 'starter', s: '听写', t: '聽寫', py: 'ting1 xie3', en: 'dictation', how: '听 (listen) + 写 (write) = dictation: listen, then write!' },
      { group: 'starter', s: '星星', t: '星星', py: 'xing1 xing5', en: 'star', how: '星 (star) twice = twinkling stars!' },
      { group: 'starter', s: '好朋友', t: '好朋友', py: 'hao3 peng2 you5', en: 'good friend', how: '好 (good) + 朋友 (friend) = good friend.' },
      { group: 'starter', s: '星期', t: '星期', py: 'xing1 qi1', en: 'week', how: '星 (star) + 期 (period of time) = week. Add 一 to make Monday!' },
      { group: 'stretch', s: '学习', t: '學習', py: 'xue2 xi2', en: 'to study, to learn', how: '学 (study) + 习 (practice) = to study and practice!' },
      { group: 'stretch', s: '先生', t: '先生', py: 'xian1 sheng5', en: 'Mr., sir', how: '先 (first) + 生 (born) = "born first": Mr., sir.' },
      { group: 'stretch', s: '生活', t: '生活', py: 'sheng1 huo2', en: 'life, daily life', how: '生 (life) + 活 (alive) = life, daily life.' },
      { group: 'stretch', s: '医生', t: '醫生', py: 'yi1 sheng1', en: 'doctor', how: '医 (medicine) + 生 (person) = doctor.' },
      { group: 'stretch', s: '教室', t: '教室', py: 'jiao4 shi4', en: 'classroom', how: '教 (teach) + 室 (room) = classroom.' },
      { group: 'stretch', s: '唱歌', t: '唱歌', py: 'chang4 ge1', en: 'to sing', how: '唱 (sing) + 歌 (song) = to sing a song!' },
      { group: 'stretch', s: '欢迎', t: '歡迎', py: 'huan1 ying2', en: 'welcome', how: '欢 (joyful) + 迎 (greet) = welcome!' },
      { group: 'stretch', s: '名字', t: '名字', py: 'ming2 zi5', en: 'name', how: '名 (name) + 字 (character) = a name!' },
      { group: 'stretch', s: '问题', t: '問題', py: 'wen4 ti2', en: 'question', how: '问 (ask) + 题 (topic) = a question.' },
      { group: 'stretch', s: '现在', t: '現在', py: 'xian4 zai4', en: 'now', how: '现 (appear, now) + 在 (at) = right now.' },
      { group: 'stretch', s: '东西', t: '東西', py: 'dong1 xi5', en: 'thing, stuff', how: '东 (east) + 西 (west) = things! Everything from east to west.' }
    ]
  },


  /* FILL THE BLANK: short phrases. b = [start, length] pairs, each one is a puzzle (write the missing 1-2 characters). */
  fill: [
    { s: '他是我的哥哥', t: '他是我的哥哥', py: 'ta1 shi4 wo3 de5 ge1 ge5', en: 'He is my older brother.', b: [[0, 1], [1, 1], [3, 1], [4, 2]] },
    { s: '她是我的姐姐', t: '她是我的姐姐', py: 'ta1 shi4 wo3 de5 jie3 jie5', en: 'She is my older sister.', b: [[0, 1], [2, 1], [4, 2]] },
    { s: '你是我的弟弟', t: '你是我的弟弟', py: 'ni3 shi4 wo3 de5 di4 di5', en: 'You are my little brother.', b: [[0, 1], [4, 2]] },
    { s: '她们是我的妹妹', t: '她們是我的妹妹', py: 'ta1 men5 shi4 wo3 de5 mei4 mei5', en: 'They are my little sisters.', b: [[0, 2], [5, 2]] },
    { s: '我们不是猫', t: '我們不是貓', py: 'wo3 men5 bu2 shi4 mao1', en: 'We are not cats.', b: [[0, 2], [2, 2], [4, 1]] },
    { s: '我不是猫', t: '我不是貓', py: 'wo3 bu2 shi4 mao1', en: 'I am not a cat.', b: [[1, 2], [3, 1]] },
    { s: '他不是我的爸爸', t: '他不是我的爸爸', py: 'ta1 bu2 shi4 wo3 de5 ba4 ba5', en: 'He is not my dad.', b: [[0, 1], [1, 2], [5, 2]] },
    { s: '我的爸爸不是爷爷', t: '我的爸爸不是爺爺', py: 'wo3 de5 ba4 ba5 bu2 shi4 ye2 ye5', en: 'My dad is not grandpa.', b: [[1, 1], [2, 2], [6, 2]] },
    { s: '奶奶是妈妈的妈妈', t: '奶奶是媽媽的媽媽', py: 'nai3 nai5 shi4 ma1 ma5 de5 ma1 ma5', en: 'Grandma is mom\'s mom.', b: [[0, 2], [5, 1]] },
    { s: '我的手机', t: '我的手機', py: 'wo3 de5 shou3 ji1', en: 'my phone', b: [[1, 1], [2, 2]] },
    { s: '你的电脑', t: '你的電腦', py: 'ni3 de5 dian4 nao3', en: 'your computer', b: [[0, 1], [2, 2]] },
    { s: '妈妈的手机', t: '媽媽的手機', py: 'ma1 ma5 de5 shou3 ji1', en: 'Mom\'s phone', b: [[0, 2], [2, 1]] },
    { s: '爸爸的电脑', t: '爸爸的電腦', py: 'ba4 ba5 de5 dian4 nao3', en: 'Dad\'s computer', b: [[0, 2], [3, 2]] },
    { s: '奶奶的猫', t: '奶奶的貓', py: 'nai3 nai5 de5 mao1', en: 'Grandma\'s cat', b: [[3, 1]] },
    { s: '爷爷的狗', t: '爺爺的狗', py: 'ye2 ye5 de5 gou3', en: 'Grandpa\'s dog', b: [[0, 2], [3, 1]] },
    { s: '这是你的书吗', t: '這是你的書嗎', py: 'zhe4 shi4 ni3 de5 shu1 ma5', en: 'Is this your book?', b: [[4, 1], [5, 1]] },
    { s: '那是她的笔', t: '那是她的筆', py: 'na4 shi4 ta1 de5 bi3', en: 'That is her pen.', b: [[0, 1], [4, 1]] },
    { s: '我在家里讲中文', t: '我在家裡講中文', py: 'wo3 zai4 jia1 li3 jiang3 zhong1 wen2', en: 'I speak Chinese at home.', b: [[3, 2], [5, 2]] },
    { s: '我的老师在教室里', t: '我的老師在教室裡', py: 'wo3 de5 lao3 shi1 zai4 jiao4 shi4 li3', en: 'My teacher is in the classroom.', b: [[5, 2], [7, 1]] },
    { s: '谢谢老师', t: '謝謝老師', py: 'xie4 xie5 lao3 shi1', en: 'Thank you, teacher.', b: [[0, 2]] },
    { s: '对不起', t: '對不起', py: 'dui4 bu5 qi3', en: 'I am sorry.', b: [[0, 1], [2, 1]] },
    { s: '没关系', t: '沒關係', py: 'mei2 guan1 xi5', en: 'It is OK.', b: [[1, 2]] },
    { s: '再见老师', t: '再見老師', py: 'zai4 jian4 lao3 shi1', en: 'Goodbye, teacher.', b: [[0, 1]] },
    { s: '做个好孩子', t: '做個好孩子', py: 'zuo4 ge5 hao3 hai2 zi5', en: 'Be a good child.', b: [[0, 1], [3, 1]] },
    { s: '我们拍手', t: '我們拍手', py: 'wo3 men5 pai1 shou3', en: 'We clap our hands.', b: [[2, 1]] },
    { s: '请说中文', t: '請說中文', py: 'qing3 shuo1 zhong1 wen2', en: 'Please speak Chinese.', b: [[0, 1]] },
    { s: '我没有笔', t: '我沒有筆', py: 'wo3 mei2 you3 bi3', en: 'I do not have a pen.', b: [[1, 1], [3, 1]] },
    { s: '小朋友拉着手', t: '小朋友拉着手', py: 'xiao3 peng2 you5 la1 zhe5 shou3', en: 'The children are holding hands.', b: [[3, 1], [4, 1]] },
    /*L5-9:fill*/
    { s: "妈妈给我买了面包", t: "媽媽給我買了麵包", py: "ma1 ma5 gei3 wo3 mai3 le5 mian4 bao1", en: "Mom bought me bread.", b: [[2, 1], [4, 1], [6, 2]] },
    { s: "今年我六岁了", t: "今年我六歲了", py: "jin1 nian2 wo3 liu4 sui4 le5", en: "I am six years old this year.", b: [[4, 1]] },
    { s: "昨天是我的生日", t: "昨天是我的生日", py: "zuo2 tian1 shi4 wo3 de5 sheng1 ri4", en: "Yesterday was my birthday.", b: [[0, 2], [5, 2]] },
    { s: "哥哥和姐姐给我一张生日卡", t: "哥哥和姐姐給我一張生日卡", py: "ge1 ge5 he2 jie3 jie5 gei3 wo3 yi4 zhang1 sheng1 ri4 ka3", en: "My brother and sister give me a birthday card.", b: [[3, 2], [8, 1], [11, 1]] },
    { s: "我们一起唱生日歌", t: "我們一起唱生日歌", py: "wo3 men5 yi4 qi3 chang4 sheng1 ri4 ge1", en: "We sing the birthday song together.", b: [[4, 1]] },
    { s: "爸爸给我买了玩具", t: "爸爸給我買了玩具", py: "ba4 ba5 gei3 wo3 mai3 le5 wan2 ju4", en: "Dad bought me a toy.", b: [[6, 2]] },
    { s: "我喜欢吃水果", t: "我喜歡吃水果", py: "wo3 xi3 huan5 chi1 shui3 guo3", en: "I like to eat fruit.", b: [[4, 2]] },
    { s: "一加横变成二", t: "一加橫變成二", py: "yi4 jia1 heng2 bian4 cheng2 er4", en: "One plus a flat line turns into two.", b: [[1, 1], [3, 2]] },
    { s: "我会收拾小房间", t: "我會收拾小房間", py: "wo3 hui4 shou1 shi5 xiao3 fang2 jian1", en: "I can tidy up my little room.", b: [[1, 1], [2, 2], [5, 2]] },
    { s: "你别说我小", t: "你別說我小", py: "ni3 bie2 shuo1 wo3 xiao3", en: "Don't say I am little.", b: [[1, 1]] },
    { s: "我还会洗衣服", t: "我還會洗衣服", py: "wo3 hai2 hui4 xi3 yi1 fu5", en: "I can also wash clothes.", b: [[1, 1], [3, 1]] },
    { s: "小猫饿了", t: "小貓餓了", py: "xiao3 mao1 e4 le5", en: "The kitten is hungry.", b: [[2, 1]] },
    { s: "我会做的事真不少", t: "我會做的事真不少", py: "wo3 hui4 zuo4 de5 shi4 zhen1 bu4 shao3", en: "I can do quite a lot of things.", b: [[4, 1]] },
    { s: "毛毛抱花猫", t: "毛毛抱花貓", py: "mao2 mao2 bao4 hua1 mao1", en: "Maomao holds a spotted cat.", b: [[2, 1], [4, 1]] },
    { s: "人有两件宝", t: "人有兩件寶", py: "ren2 you3 liang3 jian4 bao3", en: "People have two treasures.", b: [[2, 1], [3, 1], [4, 1]] },
    { s: "双手和大脑", t: "雙手和大腦", py: "shuang1 shou3 he2 da4 nao3", en: "two hands and the brain", b: [[0, 1], [4, 1]] },
    { s: "大脑会思考", t: "大腦會思考", py: "da4 nao3 hui4 si1 kao3", en: "The brain can think.", b: [[3, 2]] },
    { s: "用手不用脑工作做不好", t: "用手不用腦工作做不好", py: "yong4 shou3 bu2 yong4 nao3 gong1 zuo4 zuo4 bu4 hao3", en: "Hands without the brain: the work is not done well.", b: [[5, 2]] },
    { s: "用手又用脑事事做得好", t: "用手又用腦事事做得好", py: "yong4 shou3 you4 yong4 nao3 shi4 shi4 zuo4 de5 hao3", en: "Use hands and brain: everything is done well.", b: [[2, 1], [8, 1]] },
    { s: "一棵小树", t: "一棵小樹", py: "yi4 ke1 xiao3 shu4", en: "a little tree", b: [[1, 1], [3, 1]] },
    { s: "五支笔", t: "五支筆", py: "wu3 zhi1 bi3", en: "five pens", b: [[1, 1]] },
    { s: "月亮跟人走", t: "月亮跟人走", py: "yue4 liang5 gen1 ren2 zou3", en: "The moon follows people.", b: [[1, 1], [2, 1]] },
    { s: "我走月亮也走", t: "我走月亮也走", py: "wo3 zou3 yue4 liang5 ye3 zou3", en: "I walk, and the moon walks too.", b: [[4, 1]] },
    { s: "月亮为什么跟人走", t: "月亮為什麼跟人走", py: "yue4 liang5 wei4 shen2 me5 gen1 ren2 zou3", en: "Why does the moon follow people?", b: [[2, 3]] },
    { s: "月亮很高很远", t: "月亮很高很遠", py: "yue4 liang5 hen3 gao1 hen3 yuan3", en: "The moon is very high and very far.", b: [[2, 1], [4, 1], [5, 1]] },
    { s: "我有点儿明白了", t: "我有點兒明白了", py: "wo3 you3 dian3 er2 ming2 bai5 le5", en: "I understand a little now.", b: [[4, 1]] },
    { s: "弯弯的月亮小小的船", t: "彎彎的月亮小小的船", py: "wan1 wan1 de5 yue4 liang5 xiao3 xiao3 de5 chuan2", en: "The curved moon is a little boat.", b: [[0, 1], [8, 1]] },
    { s: "圆圆的地球不停地转", t: "圓圓的地球不停地轉", py: "yuan2 yuan2 de5 di4 qiu2 bu4 ting2 de5 zhuan3", en: "The round Earth keeps spinning.", b: [[4, 1], [6, 1]] },
    { s: "为什么河水会流动", t: "為什麼河水會流動", py: "wei4 shen2 me5 he2 shui3 hui4 liu2 dong4", en: "Why does river water flow?", b: [[6, 1], [7, 1]] },
    { s: "天黑时光明在哪里", t: "天黑時光明在哪裡", py: "tian1 hei1 shi2 guang1 ming2 zai4 na3 li5", en: "When the sky is dark, where is the light?", b: [[2, 1]] },
    { s: "鸟儿在天上飞", t: "鳥兒在天上飛", py: "niao3 er2 zai4 tian1 shang5 fei1", en: "Birds fly in the sky.", b: [[5, 1]] },
    { s: "鱼儿在水里游", t: "魚兒在水裡游", py: "yu2 er2 zai4 shui3 li5 you2", en: "Fish swim in the water.", b: [[5, 1]] },
    { s: "你长大了会明白", t: "你長大了會明白", py: "ni3 zhang3 da4 le5 hui4 ming2 bai5", en: "You will understand when you grow up.", b: [[1, 1]] },
    { s: "我天天都在心里想", t: "我天天都在心裡想", py: "wo3 tian1 tian1 dou1 zai4 xin1 li5 xiang3", en: "Every day I think about it in my heart.", b: [[7, 1]] },
    { s: "我家小弟弟", t: "我家小弟弟", py: "wo3 jia1 xiao3 di4 di5", en: "my little brother", b: [[3, 1]] },
    { s: "太阳从东走到西", t: "太陽從東走到西", py: "tai4 yang2 cong2 dong1 zou3 dao4 xi1", en: "The sun goes from east to west.", b: [[2, 1]] },
    { s: "河水从高流到低", t: "河水從高流到低", py: "he2 shui3 cong2 gao1 liu2 dao4 di1", en: "River water flows from high to low.", b: [[6, 1]] }
    /*/L5-9:fill*/
  ],

  /* PICTURE WORDS: a picture + English, she writes the word. */
  pics: [
    { s: '我', t: '我', py: 'wo3', en: 'I, me', e: '🙋' },
    { s: '你', t: '你', py: 'ni3', en: 'you', e: '👉' },
    { s: '他', t: '他', py: 'ta1', en: 'he', e: '👦' },
    { s: '她', t: '她', py: 'ta1', en: 'she', e: '👧' },
    { s: '妈妈', t: '媽媽', py: 'ma1 ma5', en: 'mom', e: '👩' },
    { s: '爸爸', t: '爸爸', py: 'ba4 ba5', en: 'dad', e: '👨' },
    { s: '奶奶', t: '奶奶', py: 'nai3 nai5', en: 'grandma', e: '👵' },
    { s: '爷爷', t: '爺爺', py: 'ye2 ye5', en: 'grandpa', e: '👴' },
    { s: '猫', t: '貓', py: 'mao1', en: 'cat', e: '🐱' },
    { s: '狗', t: '狗', py: 'gou3', en: 'dog', e: '🐶' },
    { s: '手', t: '手', py: 'shou3', en: 'hand', e: '✋' },
    { s: '手机', t: '手機', py: 'shou3 ji1', en: 'cell phone', e: '📱' },
    { s: '电脑', t: '電腦', py: 'dian4 nao3', en: 'computer', e: '💻' },
    { s: '书', t: '書', py: 'shu1', en: 'book', e: '📖' },
    { s: '笔', t: '筆', py: 'bi3', en: 'pen', e: '🖊️' },
    { s: '本子', t: '本子', py: 'ben3 zi5', en: 'notebook', e: '📓' },
    { s: '教室', t: '教室', py: 'jiao4 shi4', en: 'classroom', e: '🏫' },
    { s: '谢谢', t: '謝謝', py: 'xie4 xie5', en: 'thank you', e: '🙏' },
    { s: '再见', t: '再見', py: 'zai4 jian4', en: 'goodbye', e: '👋' },
    { s: '拍手', t: '拍手', py: 'pai1 shou3', en: 'to clap', e: '👏' },
    { s: '拉手', t: '拉手', py: 'la1 shou3', en: 'to hold hands', e: '🤝' },
    { s: '孩子', t: '孩子', py: 'hai2 zi5', en: 'child', e: '🧒' },
    { s: '对不起', t: '對不起', py: 'dui4 bu5 qi3', en: 'sorry', e: '🙇' },
    /*L5-9:pics*/
    { s: "蛋糕", t: "蛋糕", py: "dan4 gao1", en: "cake", e: "🎂" },
    { s: "面包", t: "麵包", py: "mian4 bao1", en: "bread", e: "🍞" },
    { s: "牛奶", t: "牛奶", py: "niu2 nai3", en: "milk", e: "🥛" },
    { s: "水果", t: "水果", py: "shui3 guo3", en: "fruit", e: "🍎" },
    { s: "玩具", t: "玩具", py: "wan2 ju4", en: "toy", e: "🧸" },
    { s: "生日卡", t: "生日卡", py: "sheng1 ri4 ka3", en: "birthday card", e: "💌" },
    { s: "唱歌", t: "唱歌", py: "chang4 ge1", en: "to sing", e: "🎤" },
    { s: "房间", t: "房間", py: "fang2 jian1", en: "room", e: "🛏️" },
    { s: "洗手", t: "洗手", py: "xi3 shou3", en: "to wash your hands", e: "🧼" },
    { s: "猫", t: "貓", py: "mao1", en: "cat", e: "🐱" },
    { s: "双手", t: "雙手", py: "shuang1 shou3", en: "both hands", e: "🙌" },
    { s: "大脑", t: "大腦", py: "da4 nao3", en: "brain", e: "🧠" },
    { s: "树", t: "樹", py: "shu4", en: "tree", e: "🌳" },
    { s: "叶", t: "葉", py: "ye4", en: "leaf", e: "🍃" },
    { s: "月亮", t: "月亮", py: "yue4 liang5", en: "moon", e: "🌙" },
    { s: "星星", t: "星星", py: "xing1 xing5", en: "star", e: "⭐" },
    { s: "船", t: "船", py: "chuan2", en: "boat", e: "⛵" },
    { s: "地球", t: "地球", py: "di4 qiu2", en: "the Earth", e: "🌍" },
    { s: "球", t: "球", py: "qiu2", en: "ball", e: "⚽" },
    { s: "河", t: "河", py: "he2", en: "river", e: "🏞️" },
    { s: "鸟儿", t: "鳥兒", py: "niao3 er2", en: "bird", e: "🐦" },
    { s: "鱼儿", t: "魚兒", py: "yu2 er2", en: "fish", e: "🐟" },
    { s: "冬天", t: "冬天", py: "dong1 tian1", en: "winter", e: "⛄" },
    { s: "夏天", t: "夏天", py: "xia4 tian1", en: "summer", e: "☀️" }
    /*/L5-9:pics*/
  ],

  /* STORIES: readings from her textbook, each with 3 sets of 4 English multiple-choice questions (o[0] is always the correct answer in the data; the app shuffles). The app hands out the sets in rotation. */
  stories: [
  {
    "id": "s1",
    "lesson": "l1",
    "icon": "🏫",
    "en": "I study at a Chinese school",
    "title": {
      "s": "我在中文学校学习",
      "t": "我在中文學校學習",
      "py": "wǒ zài zhōng wén xué xiào xué xí"
    },
    "lines": [
      {
        "s": "我在中文学校学习。",
        "t": "我在中文學校學習。",
        "py": "wǒ zài zhōng wén xué xiào xué xí."
      },
      {
        "s": "老师教我们说汉语，写汉字，读儿歌，画画儿。",
        "t": "老師教我們說漢語，寫漢字，讀兒歌，畫畫兒。",
        "py": "lǎo shī jiāo wǒ men shuō hàn yǔ, xiě hàn zì, dú ér gē, huà huàr."
      },
      {
        "s": "我喜欢学中文。",
        "t": "我喜歡學中文。",
        "py": "wǒ xǐ huan xué zhōng wén."
      }
    ],
    "sets": [
      [
        {
          "q": "Where does the writer study?",
          "o": [
            "At a Chinese school",
            "At home",
            "In the garden"
          ],
          "a": 0
        },
        {
          "q": "Which of these does the teacher NOT teach in the story?",
          "o": [
            "Playing soccer",
            "Writing characters",
            "Reading nursery rhymes"
          ],
          "a": 0
        },
        {
          "q": "How does the writer feel about learning Chinese?",
          "o": [
            "Likes it",
            "Is afraid of it",
            "Thinks it is boring"
          ],
          "a": 0
        },
        {
          "q": "Which sentence tells you the writer is happy about Chinese?",
          "o": [
            "我喜欢学中文。",
            "我在中文学校学习。",
            "老师教我们写汉字。"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "Who teaches the writer?",
          "o": [
            "The teacher",
            "Mom",
            "A classmate"
          ],
          "a": 0
        },
        {
          "q": "The teacher teaches speaking, writing and reading. What do you think 画画儿 means?",
          "o": [
            "To draw pictures",
            "To sing songs",
            "To run outside"
          ],
          "a": 0
        },
        {
          "q": "How many things does the teacher teach in the list (说, 写, 读, 画)?",
          "o": [
            "Four",
            "Two",
            "Six"
          ],
          "a": 0
        },
        {
          "q": "Which sentence is true?",
          "o": [
            "The writer studies Chinese at school.",
            "The writer studies Chinese at the park.",
            "The writer does not like Chinese."
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "What is the story mostly about?",
          "o": [
            "A child who enjoys learning Chinese at school",
            "A child who is lost",
            "A child who is sick at home"
          ],
          "a": 0
        },
        {
          "q": "What do the students write?",
          "o": [
            "Chinese characters",
            "Letters to Mom",
            "Songs"
          ],
          "a": 0
        },
        {
          "q": "What do the students do with 儿歌 (nursery rhymes)?",
          "o": [
            "They read them",
            "They draw them",
            "They eat them"
          ],
          "a": 0
        },
        {
          "q": "If someone asked the writer, \"Do you like Chinese class?\", what would the writer most likely say?",
          "o": [
            "Yes, I like it!",
            "No, I hate it.",
            "I don't know what Chinese is."
          ],
          "a": 0
        }
      ]
    ]
  },
  {
    "id": "s2",
    "lesson": "l1",
    "icon": "🎵",
    "en": "What a Great Chinese School (poem)",
    "title": {
      "s": "中文学校真是好",
      "t": "中文學校真是好",
      "py": "zhōng wén xué xiào zhēn shì hǎo"
    },
    "lines": [
      {
        "s": "中文学校真是好，",
        "t": "中文學校真是好，",
        "py": "zhōng wén xué xiào zhēn shì hǎo,"
      },
      {
        "s": "小朋友们可不少。",
        "t": "小朋友們可不少。",
        "py": "xiǎo péng you men kě bù shǎo."
      },
      {
        "s": "一起跑来一起跳，",
        "t": "一起跑來一起跳，",
        "py": "yì qǐ pǎo lái yì qǐ tiào,"
      },
      {
        "s": "一起唱来一起笑。",
        "t": "一起唱來一起笑。",
        "py": "yì qǐ chàng lái yì qǐ xiào."
      },
      {
        "s": "又学写字又画画儿，",
        "t": "又學寫字又畫畫兒，",
        "py": "yòu xué xiě zì yòu huà huàr,"
      },
      {
        "s": "长大以后本领高。",
        "t": "長大以後本領高。",
        "py": "zhǎng dà yǐ hòu běn lǐng gāo."
      }
    ],
    "sets": [
      [
        {
          "q": "What does the poem say about the Chinese school?",
          "o": [
            "It is really good",
            "It is far away",
            "It is too hard"
          ],
          "a": 0
        },
        {
          "q": "Which of these is NOT in the poem?",
          "o": [
            "Swimming",
            "Running",
            "Jumping"
          ],
          "a": 0
        },
        {
          "q": "The poem says 小朋友们可不少. What does that tell you?",
          "o": [
            "There are many children",
            "There are very few children",
            "The children are asleep"
          ],
          "a": 0
        },
        {
          "q": "What will happen after the children grow up?",
          "o": [
            "They will have great skills",
            "They will forget everything",
            "They will stop learning"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "Who is the poem about?",
          "o": [
            "Children",
            "Teachers only",
            "Animals"
          ],
          "a": 0
        },
        {
          "q": "In 一起跑来一起跳, what does 一起 mean?",
          "o": [
            "Together",
            "Alone",
            "Slowly"
          ],
          "a": 0
        },
        {
          "q": "Which two things do the children learn to do?",
          "o": [
            "Write characters and draw",
            "Cook and swim",
            "Sleep and sit"
          ],
          "a": 0
        },
        {
          "q": "Why does the poem say their skills will be high when they grow up?",
          "o": [
            "Because they learn many things now",
            "Because they sleep a lot",
            "Because they are tall"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "Which word in the poem means \"to laugh\"?",
          "o": [
            "笑",
            "跳",
            "唱"
          ],
          "a": 0
        },
        {
          "q": "Which word in the poem means \"to jump\"?",
          "o": [
            "跳",
            "跑",
            "笑"
          ],
          "a": 0
        },
        {
          "q": "How does the writer feel about the school?",
          "o": [
            "Happy and proud",
            "Sad",
            "Angry"
          ],
          "a": 0
        },
        {
          "q": "The poem lists: run, jump, sing, laugh. What comes right after \"jump\"?",
          "o": [
            "Sing",
            "Run",
            "Laugh"
          ],
          "a": 0
        }
      ]
    ]
  },
  {
    "id": "s3",
    "lesson": "l2",
    "icon": "💌",
    "en": "I Have Grown Up (a letter)",
    "title": {
      "s": "我长大了",
      "t": "我長大了",
      "py": "wǒ zhǎng dà le"
    },
    "lines": [
      {
        "s": "亲爱的爸爸、妈妈：",
        "t": "親愛的爸爸、媽媽：",
        "py": "qīn ài de bà ba, mā ma:"
      },
      {
        "s": "请不要叫我小娃娃，我已经上学了。",
        "t": "請不要叫我小娃娃，我已經上學了。",
        "py": "qǐng bú yào jiào wǒ xiǎo wá wa, wǒ yǐ jīng shàng xué le."
      },
      {
        "s": "以前，书呀、笔呀和本子我都乱丢，",
        "t": "以前，書呀、筆呀和本子我都亂丟，",
        "py": "yǐ qián, shū ya, bǐ ya hé běn zi wǒ dōu luàn diū,"
      },
      {
        "s": "现在我一定要好好爱护它们。",
        "t": "現在我一定要好好愛護它們。",
        "py": "xiàn zài wǒ yí dìng yào hǎo hǎo ài hù tā men."
      },
      {
        "s": "以前，我只知道要学好英文，",
        "t": "以前，我只知道要學好英文，",
        "py": "yǐ qián, wǒ zhǐ zhī dào yào xué hǎo yīng wén,"
      },
      {
        "s": "现在，我知道还要学好中文。",
        "t": "現在，我知道還要學好中文。",
        "py": "xiàn zài, wǒ zhī dào hái yào xué hǎo zhōng wén."
      },
      {
        "s": "我真的已经长大了，",
        "t": "我真的已經長大了，",
        "py": "wǒ zhēn de yǐ jīng zhǎng dà le,"
      },
      {
        "s": "请你们放心吧！",
        "t": "請你們放心吧！",
        "py": "qǐng nǐ men fàng xīn ba!"
      },
      {
        "s": "你们的儿子 明明",
        "t": "你們的兒子 明明",
        "py": "nǐ men de ér zi míng ming"
      }
    ],
    "sets": [
      [
        {
          "q": "Who wrote this letter?",
          "o": [
            "Mingming, a boy",
            "The teacher",
            "Mom"
          ],
          "a": 0
        },
        {
          "q": "Who is the letter to?",
          "o": [
            "His parents",
            "His teacher",
            "His friend"
          ],
          "a": 0
        },
        {
          "q": "What does Mingming ask his parents to stop doing?",
          "o": [
            "Calling him a little baby",
            "Making him do homework",
            "Driving him to school"
          ],
          "a": 0
        },
        {
          "q": "What does Mingming promise about his books, pens and notebooks?",
          "o": [
            "To take good care of them",
            "To give them away",
            "To hide them"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "How do you know Mingming is already in school?",
          "o": [
            "He says 我已经上学了",
            "He says he is a baby",
            "He says he has no books"
          ],
          "a": 0
        },
        {
          "q": "What did Mingming do with his things BEFORE?",
          "o": [
            "He was careless with them",
            "He kept them very neat",
            "He sold them"
          ],
          "a": 0
        },
        {
          "q": "Before, Mingming only knew he had to learn ___ well. Now he knows he must learn ___ too.",
          "o": [
            "English; Chinese",
            "Chinese; English",
            "Math; art"
          ],
          "a": 0
        },
        {
          "q": "Which line shows Mingming wants his parents not to worry?",
          "o": [
            "请你们放心吧！",
            "亲爱的爸爸、妈妈",
            "你们的儿子 明明"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "Why does Mingming say 我真的已经长大了?",
          "o": [
            "He will take care of his things and learn Chinese too",
            "He is taller than his dad",
            "He is old enough to drive"
          ],
          "a": 0
        },
        {
          "q": "What does 亲爱的 at the start of the letter tell you?",
          "o": [
            "It is a warm way to say \"Dear\"",
            "It is a question",
            "It is an angry word"
          ],
          "a": 0
        },
        {
          "q": "What changed between 以前 (before) and 现在 (now)?",
          "o": [
            "Mingming became more responsible",
            "Mingming moved to a new house",
            "Mingming lost his parents"
          ],
          "a": 0
        },
        {
          "q": "Who signs the letter at the end?",
          "o": [
            "Their son, Mingming",
            "The teacher",
            "Their daughter"
          ],
          "a": 0
        }
      ]
    ]
  },
  {
    "id": "s4",
    "lesson": "l3",
    "icon": "🚗",
    "en": "Class Is Over",
    "title": {
      "s": "放学了",
      "t": "放學了",
      "py": "fàng xué le"
    },
    "lines": [
      {
        "s": "今天星期五，放学了，爸爸在车上告诉我：",
        "t": "今天星期五，放學了，爸爸在車上告訴我：",
        "py": "jīn tiān xīng qī wǔ, fàng xué le, bà ba zài chē shang gào su wǒ:"
      },
      {
        "s": "“下午有一个小朋友来我们家。”",
        "t": "“下午有一個小朋友來我們家。”",
        "py": "“xià wǔ yǒu yí ge xiǎo péng you lái wǒ men jiā.”"
      },
      {
        "s": "我问：“他是谁？”爸爸说：“是云云。”",
        "t": "我問：“他是誰？”爸爸說：“是雲雲。”",
        "py": "wǒ wèn: “tā shì shuí?” bà ba shuō: “shì yún yun.”"
      },
      {
        "s": "云云是我的好朋友，我听了，真开心。",
        "t": "雲雲是我的好朋友，我聽了，真開心。",
        "py": "yún yun shì wǒ de hǎo péng you, wǒ tīng le, zhēn kāi xīn."
      }
    ],
    "sets": [
      [
        {
          "q": "What day is it?",
          "o": [
            "Friday",
            "Monday",
            "Sunday"
          ],
          "a": 0
        },
        {
          "q": "Where is Dad when he tells the news?",
          "o": [
            "In the car",
            "At school",
            "In the garden"
          ],
          "a": 0
        },
        {
          "q": "Who is coming to the house?",
          "o": [
            "Yunyun, a good friend",
            "The teacher",
            "Grandma"
          ],
          "a": 0
        },
        {
          "q": "How does the child feel at the end?",
          "o": [
            "Happy",
            "Sad",
            "Sleepy"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "When is the friend coming?",
          "o": [
            "This afternoon",
            "Tomorrow morning",
            "Next week"
          ],
          "a": 0
        },
        {
          "q": "What does the child ask Dad?",
          "o": [
            "Who is it?",
            "Where is the car?",
            "What day is it?"
          ],
          "a": 0
        },
        {
          "q": "What does 放学了 mean?",
          "o": [
            "School is over",
            "School is starting",
            "Time to sleep"
          ],
          "a": 0
        },
        {
          "q": "Why is the child happy?",
          "o": [
            "Because the visitor is a good friend",
            "Because there is no school tomorrow",
            "Because Dad bought a car"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "Who picks the child up after school?",
          "o": [
            "Dad",
            "Mom",
            "The teacher"
          ],
          "a": 0
        },
        {
          "q": "Which word in the story means \"afternoon\"?",
          "o": [
            "下午",
            "今天",
            "星期"
          ],
          "a": 0
        },
        {
          "q": "What will the two friends probably do this afternoon?",
          "o": [
            "Play together at home",
            "Go to the dentist",
            "Take a test"
          ],
          "a": 0
        },
        {
          "q": "Which sentence shows how the child feels?",
          "o": [
            "真开心。",
            "他是谁？",
            "是云云。"
          ],
          "a": 0
        }
      ]
    ]
  },
  {
    "id": "s5",
    "lesson": "l3",
    "icon": "🎨",
    "en": "Yunyun Is Drawing Pictures",
    "title": {
      "s": "云云画画儿",
      "t": "雲雲畫畫兒",
      "py": "yún yun huà huàr"
    },
    "lines": [
      {
        "s": "云云喜欢画画儿。",
        "t": "雲雲喜歡畫畫兒。",
        "py": "yún yun xǐ huan huà huàr."
      },
      {
        "s": "每天放学回到家，她就拿起笔来学画画儿。",
        "t": "每天放學回到家，她就拿起筆來學畫畫兒。",
        "py": "měi tiān fàng xué huí dào jiā, tā jiù ná qǐ bǐ lái xué huà huàr."
      },
      {
        "s": "她先画一只鸡，再画一只鸭，",
        "t": "她先畫一隻雞，再畫一隻鴨，",
        "py": "tā xiān huà yì zhī jī, zài huà yì zhī yā,"
      },
      {
        "s": "还画了牛、马和几朵花儿。",
        "t": "還畫了牛、馬和幾朵花兒。",
        "py": "hái huà le niú, mǎ hé jǐ duǒ huār."
      },
      {
        "s": "小小画笔真听她的话，",
        "t": "小小畫筆真聽她的話，",
        "py": "xiǎo xiǎo huà bǐ zhēn tīng tā de huà,"
      },
      {
        "s": "云云是个小画家。",
        "t": "雲雲是個小畫家。",
        "py": "yún yun shì ge xiǎo huà jiā."
      }
    ],
    "sets": [
      [
        {
          "q": "What does Yunyun like to do?",
          "o": [
            "Draw pictures",
            "Play soccer",
            "Sing songs"
          ],
          "a": 0
        },
        {
          "q": "When does Yunyun draw?",
          "o": [
            "Every day after school, at home",
            "Only on weekends",
            "Only at school"
          ],
          "a": 0
        },
        {
          "q": "What does Yunyun draw first?",
          "o": [
            "A chicken",
            "A flower",
            "A car"
          ],
          "a": 0
        },
        {
          "q": "What is Yunyun called at the end of the story?",
          "o": [
            "A little artist",
            "A little teacher",
            "A little singer"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "Which word tells you she draws every day?",
          "o": [
            "每天",
            "星期",
            "今天"
          ],
          "a": 0
        },
        {
          "q": "What does 先…再… (first… then…) tell you about the drawings?",
          "o": [
            "The order she draws them in",
            "How big they are",
            "How much they cost"
          ],
          "a": 0
        },
        {
          "q": "The story says her brush \"listens\" to her. What does that mean?",
          "o": [
            "It draws just the way she wants",
            "It talks to her",
            "It is broken"
          ],
          "a": 0
        },
        {
          "q": "What does Yunyun do when she gets home?",
          "o": [
            "She picks up a pen and practices drawing",
            "She goes to sleep",
            "She watches TV"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "What kind of person is Yunyun?",
          "o": [
            "Someone who loves art and practices a lot",
            "Someone who dislikes school",
            "Someone who is always sleepy"
          ],
          "a": 0
        },
        {
          "q": "What is the main idea of the story?",
          "o": [
            "Yunyun draws every day and gets good at it",
            "Yunyun loses her pen",
            "Yunyun is moving away"
          ],
          "a": 0
        },
        {
          "q": "What does 画家 mean?",
          "o": [
            "Artist",
            "Teacher",
            "Doctor"
          ],
          "a": 0
        },
        {
          "q": "Why do you think the story says the brush \"listens\" to her?",
          "o": [
            "Because she draws well",
            "Because the brush is loud",
            "Because she is angry"
          ],
          "a": 0
        }
      ]
    ]
  }
],

  /* SENTENCE BUILDER: sentences from her book's "read aloud" pages, cut into chunks she puts back in order.
     chunks = simplified pieces, tchunks = the same pieces in traditional. py = numeric pinyin for the whole sentence. */
  sentences: [
    { chunks: ['我', '在家', '写字'], tchunks: ['我', '在家', '寫字'], py: 'wo3 zai4 jia1 xie3 zi4', en: 'I write characters at home.' },
    { chunks: ['云云', '在学校', '学汉语'], tchunks: ['雲雲', '在學校', '學漢語'], py: 'yun2 yun2 zai4 xue2 xiao4 xue2 han4 yu3', en: 'Yunyun studies Chinese at school.' },
    { chunks: ['方方', '在花园', '画画儿'], tchunks: ['方方', '在花園', '畫畫兒'], py: 'fang1 fang1 zai4 hua1 yuan2 hua4 huar4', en: 'Fangfang is drawing in the garden.' },
    { chunks: ['老师', '教', '我们', '写汉字'], tchunks: ['老師', '教', '我們', '寫漢字'], py: 'lao3 shi1 jiao1 wo3 men5 xie3 han4 zi4', en: 'The teacher teaches us to write characters.' },
    { chunks: ['妈妈', '教', '我们', '说汉语'], tchunks: ['媽媽', '教', '我們', '說漢語'], py: 'ma1 ma5 jiao1 wo3 men5 shuo1 han4 yu3', en: 'Mom teaches us to speak Chinese.' },
    { chunks: ['奶奶', '教', '我们', '读儿歌'], tchunks: ['奶奶', '教', '我們', '讀兒歌'], py: 'nai3 nai5 jiao1 wo3 men5 du2 er2 ge1', en: 'Grandma teaches us to read nursery rhymes.' },
    { chunks: ['我', '喜欢', '学', '中文'], tchunks: ['我', '喜歡', '學', '中文'], py: 'wo3 xi3 huan5 xue2 zhong1 wen2', en: 'I like to study Chinese.' },
    { chunks: ['冬冬', '是', '我的', '好朋友'], tchunks: ['冬冬', '是', '我的', '好朋友'], py: 'dong1 dong1 shi4 wo3 de5 hao3 peng2 you5', en: 'Dongdong is my good friend.' },
    { chunks: ['上午', '我', '去', '学校'], tchunks: ['上午', '我', '去', '學校'], py: 'shang4 wu3 wo3 qu4 xue2 xiao4', en: 'In the morning I go to school.' },
    { chunks: ['天上', '的', '星星', '真', '好看'], tchunks: ['天上', '的', '星星', '真', '好看'], py: 'tian1 shang4 de5 xing1 xing5 zhen1 hao3 kan4', en: 'The stars in the sky are so pretty.' },
    { chunks: ['我', '有', '两个', '好朋友'], tchunks: ['我', '有', '兩個', '好朋友'], py: 'wo3 you3 liang3 ge4 hao3 peng2 you5', en: 'I have two good friends.' },
    { chunks: ['他', '是', '我的', '哥哥'], tchunks: ['他', '是', '我的', '哥哥'], py: 'ta1 shi4 wo3 de5 ge1 ge5', en: 'He is my older brother.' },
    { chunks: ['她', '是', '我的', '姐姐'], tchunks: ['她', '是', '我的', '姐姐'], py: 'ta1 shi4 wo3 de5 jie3 jie5', en: 'She is my older sister.' },
    { chunks: ['我们', '不是', '猫'], tchunks: ['我們', '不是', '貓'], py: 'wo3 men5 bu2 shi4 mao1', en: 'We are not cats.' },
    { chunks: ['奶奶', '是', '妈妈的', '妈妈'], tchunks: ['奶奶', '是', '媽媽的', '媽媽'], py: 'nai3 nai5 shi4 ma1 ma5 de5 ma1 ma5', en: 'Grandma is mom\'s mom.' },
    { chunks: ['我的', '爸爸', '不是', '爷爷'], tchunks: ['我的', '爸爸', '不是', '爺爺'], py: 'wo3 de5 ba4 ba5 bu2 shi4 ye2 ye5', en: 'My dad is not grandpa.' },
    { chunks: ['今天', '星期', '五'], tchunks: ['今天', '星期', '五'], py: 'jin1 tian1 xing1 qi1 wu3', en: 'Today is Friday.' },
    { chunks: ['这是', '你的', '书', '吗'], tchunks: ['這是', '你的', '書', '嗎'], py: 'zhe4 shi4 ni3 de5 shu1 ma5', en: 'Is this your book?' },
    { chunks: ['我', '在家里', '讲', '中文'], tchunks: ['我', '在家裡', '講', '中文'], py: 'wo3 zai4 jia1 li3 jiang3 zhong1 wen2', en: 'I speak Chinese at home.' },
    { chunks: ['我的', '老师', '在', '教室里'], tchunks: ['我的', '老師', '在', '教室裡'], py: 'wo3 de5 lao3 shi1 zai4 jiao4 shi4 li3', en: 'My teacher is in the classroom.' },
    { chunks: ['小朋友', '讲', '礼貌'], tchunks: ['小朋友', '講', '禮貌'], py: 'xiao3 peng2 you5 jiang3 li3 mao4', en: 'Children are polite.' },
    { chunks: ['我们', '做', '好孩子'], tchunks: ['我們', '做', '好孩子'], py: 'wo3 men5 zuo4 hao3 hai2 zi5', en: 'We are good children.' },
    { chunks: ['云云', '对', '老师', '说', '谢谢'], tchunks: ['雲雲', '對', '老師', '說', '謝謝'], py: 'yun2 yun2 dui4 lao3 shi1 shuo1 xie4 xie5', en: 'Yunyun says thank you to the teacher.' },
    { chunks: ['我', '没', '看', '书'], tchunks: ['我', '沒', '看', '書'], py: 'wo3 mei2 kan4 shu1', en: 'I did not read the book.' },
    { chunks: ['老师', '说', '再见'], tchunks: ['老師', '說', '再見'], py: 'lao3 shi1 shuo1 zai4 jian4', en: 'The teacher says goodbye.' },
    /*L5-9:sentences*/
    { chunks: ["妈妈", "给我", "买了", "面包"], tchunks: ["媽媽", "給我", "買了", "麵包"], py: "ma1 ma5 gei3 wo3 mai3 le5 mian4 bao1", en: "Mom bought me bread." },
    { chunks: ["哥哥", "给我", "买了", "一张", "生日卡"], tchunks: ["哥哥", "給我", "買了", "一張", "生日卡"], py: "ge1 ge5 gei3 wo3 mai3 le5 yi4 zhang1 sheng1 ri4 ka3", en: "My brother bought me a birthday card." },
    { chunks: ["我们", "一起", "唱", "生日歌"], tchunks: ["我們", "一起", "唱", "生日歌"], py: "wo3 men5 yi4 qi3 chang4 sheng1 ri4 ge1", en: "We sing the birthday song together." },
    { chunks: ["我", "会", "收拾", "小房间"], tchunks: ["我", "會", "收拾", "小房間"], py: "wo3 hui4 shou1 shi5 xiao3 fang2 jian1", en: "I can tidy up my little room." },
    { chunks: ["云云", "会", "唱", "中文歌"], tchunks: ["雲雲", "會", "唱", "中文歌"], py: "yun2 yun2 hui4 chang4 zhong1 wen2 ge1", en: "Yunyun can sing Chinese songs." },
    { chunks: ["我", "用笔", "写字"], tchunks: ["我", "用筆", "寫字"], py: "wo3 yong4 bi3 xie3 zi4", en: "I write with a pen." },
    { chunks: ["双手", "会", "做工"], tchunks: ["雙手", "會", "做工"], py: "shuang1 shou3 hui4 zuo4 gong1", en: "Hands can do work." },
    { chunks: ["你", "会不会", "说", "中文"], tchunks: ["你", "會不會", "說", "中文"], py: "ni3 hui4 bu5 hui4 shuo1 zhong1 wen2", en: "Can you speak Chinese?" },
    { chunks: ["月亮", "会不会", "跟", "人", "走"], tchunks: ["月亮", "會不會", "跟", "人", "走"], py: "yue4 liang5 hui4 bu5 hui4 gen1 ren2 zou3", en: "Does the moon follow people?" },
    { chunks: ["为什么", "河水", "会", "流动"], tchunks: ["為什麼", "河水", "會", "流動"], py: "wei4 shen2 me5 he2 shui3 hui4 liu2 dong4", en: "Why does river water flow?" },
    { chunks: ["你", "为什么", "学", "中文"], tchunks: ["你", "為什麼", "學", "中文"], py: "ni3 wei4 shen2 me5 xue2 zhong1 wen2", en: "Why do you study Chinese?" }
    /*/L5-9:sentences*/
  ]
};
