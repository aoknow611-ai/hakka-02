/* 客語拼音及擬音為創作參考；不同腔口、語速與個人讀音可能略有差異，請由母語者校訂。 */
const HAKKA_DICTIONARY = [
  {hakka:"食飽吂", four:"siidˋ bauˋ mangˇ", hai:"shidˋ bauˊ mangˇ", meaning:"吃飽了嗎", category:"日常問候", ai_phonetic:"씨드 바우 망"},
  {hakka:"恁仔細", four:"anˋ ziiˋ se", hai:"anˇ ziˊ se", meaning:"謝謝", category:"日常問候", ai_phonetic:"안 지 세"},
  {hakka:"你好", four:"ngiˋ hoˋ", hai:"ngiˇ hoˊ", meaning:"你好", category:"日常問候", ai_phonetic:"응이 호"},
  {hakka:"早安", four:"zoˋ onˊ", hai:"zoˊ onˋ", meaning:"早安", category:"日常問候", ai_phonetic:"조 온"},
  {hakka:"𠊎", four:"ngaiˇ", hai:"ngaiˇ", meaning:"我", category:"日常問候", ai_phonetic:"응아이"},
  {hakka:"共下", four:"kiung haˊ", hai:"kiungˇ haˊ", meaning:"一起", category:"日常問候", ai_phonetic:"궁 하"},
  {hakka:"食飯", four:"siidˋ fanˊ", hai:"shidˋ fanˋ", meaning:"吃飯", category:"飲食文化", ai_phonetic:"씨드 판"},
  {hakka:"粄條", four:"banˋ tiauˇ", hai:"banˊ tiauˇ", meaning:"粄條", category:"飲食文化", ai_phonetic:"반 티아우"},
  {hakka:"擂茶", four:"luiˇ caˊ", hai:"luiˇ caˋ", meaning:"擂茶", category:"飲食文化", ai_phonetic:"루이 차"},
  {hakka:"桐花", four:"tungˇ faˊ", hai:"tungˋ faˋ", meaning:"桐花", category:"自然風景", ai_phonetic:"퉁 파"},
  {hakka:"五月雪", four:"ngˋ ngiedˋ sudˋ", hai:"ngˊ ngiedˋ shudˋ", meaning:"五月飄落的桐花", category:"自然風景", ai_phonetic:"응 응옛 수드"},
  {hakka:"天時", four:"tienˊ siiˇ", hai:"tienˋ shiˇ", meaning:"天氣", category:"自然風景", ai_phonetic:"티엔 시"},
  {hakka:"日頭", four:"ngidˋ teuˇ", hai:"ngidˋ teuˇ", meaning:"太陽", category:"自然風景", ai_phonetic:"응잇 테우"},
  {hakka:"山歌", four:"sanˊ goˊ", hai:"sanˋ goˋ", meaning:"客家山歌", category:"自然風景", ai_phonetic:"산 고"},
  {hakka:"天光", four:"tienˊ gongˊ", hai:"tienˋ gongˋ", meaning:"天亮", category:"自然風景", ai_phonetic:"티엔 공"},
  {hakka:"想你", four:"xiongˋ ngiˇ", hai:"siongˊ ngiˇ", meaning:"想念你", category:"情感抒發", ai_phonetic:"숑 응이"},
  {hakka:"心肝", four:"ximˊ gonˊ", hai:"simˋ gonˋ", meaning:"心、心肝寶貝", category:"情感抒發", ai_phonetic:"심 곤"},
  {hakka:"心情", four:"ximˊ qinˇ", hai:"simˋ cinˇ", meaning:"心情", category:"情感抒發", ai_phonetic:"심 친"},
  {hakka:"真好", four:"zinˊ hoˋ", hai:"zhinˋ hoˊ", meaning:"真好", category:"情感抒發", ai_phonetic:"진 호"},
  {hakka:"尞", four:"liauˊ", hai:"liauˋ", meaning:"遊玩、休息", category:"日常問候", ai_phonetic:"리야우"},
  {hakka:"今晡日", four:"gimˊ buˊ ngidˋ", hai:"gimˋ buˋ ngidˋ", meaning:"今天", category:"日常問候", ai_phonetic:"김 부 응잇"},
  {hakka:"來去", four:"loiˇ hi", hai:"loiˇ hiˋ", meaning:"去、走吧", category:"日常問候", ai_phonetic:"로이 히"},
  {hakka:"故鄉", four:"guˋ hiongˊ", hai:"guˊ hiongˋ", meaning:"故鄉", category:"情感抒發", ai_phonetic:"구 효옹"},
  {hakka:"細妹", four:"se moiˊ", hai:"se moiˋ", meaning:"妹妹、年輕女子", category:"情感抒發", ai_phonetic:"세 모이"},
  {hakka:"阿哥", four:"aˊ goˊ", hai:"aˋ goˋ", meaning:"哥哥、年輕男子", category:"情感抒發", ai_phonetic:"아 고"},
  {hakka:"月光", four:"ngiedˋ gongˊ", hai:"ngiedˋ gongˋ", meaning:"月光", category:"自然風景", ai_phonetic:"응옛 공"},
  {hakka:"溪水", four:"kaiˊ fiˋ", hai:"kaiˋ shuiˊ", meaning:"溪水", category:"自然風景", ai_phonetic:"카이 휘"},
  {hakka:"甜甜", four:"tiamˇ tiamˇ", hai:"tiamˇ tiamˇ", meaning:"甜甜的", category:"飲食文化", ai_phonetic:"티암 티암"},
  {hakka:"煎茶", four:"zienˊ caˊ", hai:"zienˋ caˋ", meaning:"煎茶、泡茶", category:"飲食文化", ai_phonetic:"젠 차"},
  {hakka:"行入", four:"hangˇ ngibˋ", hai:"hangˇ ngibˋ", meaning:"走進", category:"日常問候", ai_phonetic:"항 응입"}
];

const HAKKA_CATEGORIES = ["全部", "日常問候", "飲食文化", "自然風景", "情感抒發"];
const LYRIC_SECTIONS = ["[Intro]", "[Verse 1]", "[Pre-Chorus]", "[Chorus]", "[Bridge]", "[Outro]"];
const SECTION_WORDS = {
  "[Intro]": ["日頭慢慢出", "山歌輕輕唱"], "[Verse 1]": ["今晡日天時真好", "𠊎行過細細个庄", "溪水伴等風吹來", "阿姆个聲還在心肝"],
  "[Pre-Chorus]": ["遠遠个路毋使驚", "故鄉个光照前程"], "[Chorus]": ["共下來去尞", "心肝个歌唱分你聽", "不管行到哪位", "這片山永遠記得𠊎"],
  "[Bridge]": ["若有一日風吹遠", "月光會帶𠊎轉屋下"], "[Outro]": ["山歌慢慢停", "心肝還有聲"]
};
const HAKKA_LYRIC_TEMPLATES = {
  "桐花五月雪": {style:"A tender Hakka indie folk song with acoustic guitar, soft strings, warm female vocals, and a cinematic springtime lift.", sections:{
    "[Intro]": ["桐花開在山肚", "五月雪落滿路"], "[Verse 1]": ["日頭照過老樹下", "一蕊一蕊白花落", "𠊎行過熟似个路", "想起細時个山歌"], "[Pre-Chorus]": ["風吹花影輕輕搖", "心肝个話慢慢講"], "[Chorus]": ["桐花開啊桐花落", "五月雪飛過山崗", "共下行過這條路", "故鄉一直在心肝"], "[Bridge]": ["花若落泥還會開", "毋怕遠路行轉來"], "[Outro]": ["五月雪落靜靜个", "山歌陪𠊎轉屋下"]}},
  "客家美食": {style:"A joyful acoustic folk pop song celebrating Hakka kitchen flavors, hand claps, bright strings, and friendly group vocals.", sections:{
    "[Intro]": ["灶下香味鼻得著", "煎茶聲響灶頭邊"], "[Verse 1]": ["粄條落鑊香又滑", "阿姆擂茶擂到香", "一家人圍圓桌", "食飽吂再添一碗"], "[Pre-Chorus]": ["鹹香甜甜个滋味", "一口就知屋下个味"], "[Chorus]": ["食飯共下坐桌脣", "粄條擂茶香又甜", "恁仔細這手好菜", "食飽還想再一碗"], "[Bridge]": ["一代傳過一代人", "灶下火光暖心肝"], "[Outro]": ["茶香猶在脣齒間", "屋下个味毋會散"]}},
  "節慶遊行": {style:"An energetic Hakka festival folk rock track with driving drums, suona-inspired brass, group chants, and a colorful parade groove.", sections:{
    "[Intro]": ["鑼鼓響到街路脣", "花燈點著个夜"], "[Verse 1]": ["街頭巷尾人來人往", "鼓聲牽等大家行", "細人仔笑聲滿街", "老朋友共下逗陣"], "[Pre-Chorus]": ["燈火一盞照一庄", "歡喜个心喊出來"], "[Chorus]": ["行過街啊唱山歌", "節慶个夜無人孤單", "共下舉手共下唱", "客庄歡喜鬧熱天"], "[Bridge]": ["鼓聲停了情還在", "明年這下再相會"], "[Outro]": ["花燈慢慢行遠去", "歌聲還在巷仔內"]}},
  "客庄懷舊": {style:"A nostalgic Hakka country folk ballad with fingerpicked guitar, harmonica, intimate vocals, and a gentle hometown atmosphere.", sections:{
    "[Intro]": ["老屋門前个風", "吹過細細个禾坪"], "[Verse 1]": ["阿公坐在樹下背", "講起舊時个山歌", "灶下煙痕還看得", "禾埕月光照老牆"], "[Pre-Chorus]": ["舊相片摸來溫暖", "舊名字喊來心酸"], "[Chorus]": ["故鄉故鄉𠊎个故鄉", "行幾遠也記得个路", "老屋還有一盞燈", "等𠊎轉來唱山歌"], "[Bridge]": ["時代行過千重山", "親人个話猶在耳"], "[Outro]": ["月光照入老屋下", "𠊎在夢肚轉來尞"]}},
  "青年返鄉": {style:"An uplifting modern Hakka folk pop anthem with acoustic guitar, steady drums, hopeful synth textures, and youthful lead vocals.", sections:{
    "[Intro]": ["行過城市个燈火", "𠊎聽著故鄉喊"], "[Verse 1]": ["背等行李轉屋下", "山風吹來熟似个", "新个夢想帶轉來", "老个故事續等講"], "[Pre-Chorus]": ["這片土地有希望", "青春行出新方向"], "[Chorus]": ["𠊎轉來故鄉个山", "用青春種下希望", "共下行共下打拚", "分山歌飛過田庄"], "[Bridge]": ["遠方个路教𠊎強", "故鄉个根分𠊎勇"], "[Outro]": ["日頭升起个時節", "故鄉有𠊎个未來"]}},
  "現代戀愛": {style:"A sweet contemporary Hakka acoustic pop love song with gentle beats, dreamy piano, close harmonies, and a warm romantic chorus.", sections:{
    "[Intro]": ["手機光照著面", "你个訊息寫等愛"], "[Verse 1]": ["街角个咖啡香", "你笑个樣𠊎記得", "共下行過个路", "每一站都變風景"], "[Pre-Chorus]": ["心跳偷偷講分你", "今晡日想你較多"], "[Chorus]": ["𠊎想你想你个聲", "親像山歌飛過嶺", "若你也聽著這首", "就知𠊎心肝有你"], "[Bridge]": ["月光替𠊎講一句", "行過未來還係你"], "[Outro]": ["晚安傳到你身脣", "夢肚共下來去尞"]}},
  "奇幻冒險": {style:"A cinematic fantasy folk adventure with pulsing percussion, soaring strings, mystical flute, and a brave youthful vocal journey.", sections:{
    "[Intro]": ["山頂開一扇光", "星仔跌落溪水肚"], "[Verse 1]": ["背起夢想行過嶺", "古老个歌帶路行", "溪水講出秘密話", "風中有龍个影跡"], "[Pre-Chorus]": ["毋驚黑夜毋驚遠", "心肝有光就敢行"], "[Chorus]": ["行啊行過千重山", "唱啊唱分星仔聽", "共下尋著夢个路", "客家山歌變魔法"], "[Bridge]": ["若世界暗落來時", "𠊎个歌會點亮天"], "[Outro]": ["星河照著歸屋路", "新个故事正開始"]}}
};
