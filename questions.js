"use strict";

const SOURCES = {
  animation: { title: "銀河英雄伝説 (アニメ)", url: "https://ja.wikipedia.org/wiki/銀河英雄伝説_(アニメ)" },
  novel: { title: "銀河英雄伝説", url: "https://ja.wikipedia.org/wiki/銀河英雄伝説" },
  reinhard: { title: "ラインハルト・フォン・ローエングラム", url: "https://ja.wikipedia.org/wiki/ラインハルト・フォン・ローエングラム" },
  yang: { title: "ヤン・ウェンリー", url: "https://ja.wikipedia.org/wiki/ヤン・ウェンリー" }
};

const CATEGORIES = { animation: "旧アニメ版", world: "原作・世界観", characters: "登場人物" };

// The first choice is the verified answer; the app shuffles all choices for display.
const QUESTIONS = [
  {
    id: "anime-start", category: "animation", source: "animation",
    question: "旧アニメ版『銀河英雄伝説』の展開が始まった年は？",
    choices: ["1988年", "1979年", "1995年", "2018年"],
    explanation: "旧アニメ版は1988年に始まり、2000年までOVAや長編作品が制作されました。"
  },
  {
    id: "main-episodes", category: "animation", source: "animation",
    question: "旧アニメ版のOVA本伝は、全部で何話？",
    choices: ["110話", "52話", "86話", "150話"],
    explanation: "本伝は全110話です。外伝52話や長編3作品とは分けて数えます。"
  },
  {
    id: "side-episodes", category: "animation", source: "animation",
    question: "旧アニメ版のOVA外伝は、全部で何話制作された？",
    choices: ["52話", "26話", "44話", "110話"],
    explanation: "OVA外伝は1998年から2000年にかけて、計52話が制作されました。"
  },
  {
    id: "main-seasons", category: "animation", source: "animation",
    question: "OVA本伝の制作は、何期に分かれていた？",
    choices: ["4期", "2期", "3期", "6期"],
    explanation: "原作の本編は4期に分けてOVA化され、本伝110話として完成しました。"
  },
  {
    id: "first-film", category: "animation", source: "animation",
    question: "1988年2月に公開された最初の長編アニメのタイトルは？",
    choices: ["わが征くは星の大海", "黄金の翼", "新たなる戦いの序曲", "螺旋迷宮"],
    explanation: "最初に劇場公開されたのは『わが征くは星の大海』です。同じ年の12月にOVA第1期が始まりました。"
  },
  {
    id: "overture-year", category: "animation", source: "animation",
    question: "『新たなる戦いの序曲』が最初に劇場公開された年は？",
    choices: ["1993年", "1988年", "1998年", "2003年"],
    explanation: "『新たなる戦いの序曲』は1993年12月に公開されました。後年のリマスター公開とは別です。"
  },
  {
    id: "golden-wings", category: "animation", source: "animation",
    question: "1992年にリリースされた旧アニメ版の長編作品は？",
    choices: ["黄金の翼", "わが征くは星の大海", "新たなる戦いの序曲", "千億の星、千億の光"],
    explanation: "『黄金の翼』は1992年10月にリリースされ、同年12月には劇場でも公開されました。"
  },
  {
    id: "distribution", category: "animation", source: "animation",
    question: "OVA本伝の初期販売で、視聴者に直接届けられた媒体は？",
    choices: ["VHSビデオ", "Blu-ray", "DVD", "USBメモリー"],
    explanation: "初期には1話を1本に収めたVHSを通信販売で届ける形が採られました。"
  },
  {
    id: "weekly-video", category: "animation", source: "animation",
    question: "週ごとに届けられた通販版VHSは、何と呼ばれていた？",
    choices: ["ウィークリー・アニメビデオ", "マンスリー・スターシネマ", "ギャラクシー・ラジオ", "デイリー・アニメディスク"],
    explanation: "通販版VHSは「ウィークリー・アニメビデオ」と呼ばれ、週1回届く販売方式でした。"
  },
  {
    id: "voice-nickname", category: "animation", source: "animation",
    question: "大勢の声優が参加した旧アニメ版に付いた異名は？",
    choices: ["銀河声優伝説", "銀河音楽伝説", "銀河映像伝説", "銀河舞台伝説"],
    explanation: "数多くの登場人物に声優を配したことから、「銀河声優伝説」とも呼ばれました。"
  },
  {
    id: "ship-design", category: "animation", source: "animation",
    question: "アニメの軍事艦艇のデザインの基礎となった、原作のイラストレーターは？",
    choices: ["加藤直之", "天野喜孝", "安彦良和", "松本零士"],
    explanation: "艦艇のデザインは、原作新書版の表紙や初期の挿絵を担当した加藤直之のデザインがベースです。すべてのメカを一人で担当したわけではありません。"
  },
  {
    id: "reinhard-voice", category: "animation", source: "animation",
    question: "旧OVA本伝でラインハルトを演じた声優は？",
    choices: ["堀川りょう", "宮野真守", "池田秀一", "若本規夫"],
    explanation: "旧OVA本伝のラインハルト役は堀川りょうです。別のアニメ化作品や長編作品の配役と混同しないようにしましょう。"
  },
  {
    id: "author", category: "world", source: "novel",
    question: "原作小説『銀河英雄伝説』の作者は？",
    choices: ["田中芳樹", "小松左京", "星新一", "筒井康隆"],
    explanation: "原作は田中芳樹のSF小説です。アニメのほか、漫画や舞台などにも展開されています。"
  },
  {
    id: "genre", category: "world", source: "novel",
    question: "宇宙を舞台とする壮大な物語として、本作が分類されるジャンルは？",
    choices: ["スペースオペラ", "サイバーパンク", "スチームパンク", "異世界転生"],
    explanation: "本作はスペースオペラに分類されます。銀河を舞台に、人間の政治や歴史を描く群像劇でもあります。"
  },
  {
    id: "two-powers", category: "world", source: "novel",
    question: "物語の中心で長く対立している二大陣営は？",
    choices: ["銀河帝国と自由惑星同盟", "銀河帝国と地球連邦", "自由惑星同盟と宇宙連邦", "地球連邦とフェザーン王国"],
    explanation: "主な対立軸は銀河帝国と自由惑星同盟です。それぞれの陣営にラインハルトとヤンが登場します。"
  },
  {
    id: "novel-volumes", category: "world", source: "novel",
    question: "原作のトクマ・ノベルズ版では、本編は全何巻？",
    choices: ["10巻", "4巻", "14巻", "20巻"],
    explanation: "トクマ・ノベルズ版の本編は全10巻です。外伝は別に数え、別の文庫版では分冊によって巻数が異なる場合があります。"
  },
  {
    id: "reinhard-faction", category: "characters", source: "reinhard",
    question: "ラインハルト・フォン・ローエングラムは、どの陣営側の主人公？",
    choices: ["銀河帝国", "自由惑星同盟", "フェザーン", "地球教"],
    explanation: "ラインハルトは銀河帝国側の主人公です。同盟側のヤンとともに物語の中心を担います。"
  },
  {
    id: "yang-faction", category: "characters", source: "yang",
    question: "ヤン・ウェンリーは、どの陣営側の主人公？",
    choices: ["自由惑星同盟", "銀河帝国", "フェザーン", "地球教"],
    explanation: "ヤンは自由惑星同盟側の主人公で、民主共和制の理念を大切にする軍人です。"
  },
  {
    id: "reinhard-friend", category: "characters", source: "reinhard",
    question: "ラインハルトの幼なじみで、無二の親友となった人物は？",
    choices: ["ジークフリード・キルヒアイス", "オスカー・フォン・ロイエンタール", "ウォルフガング・ミッターマイヤー", "パウル・フォン・オーベルシュタイン"],
    explanation: "キルヒアイスは少年時代からの親友で、のちにラインハルトを支える側近となります。"
  },
  {
    id: "reinhard-sister", category: "characters", source: "reinhard",
    question: "ラインハルトが敬愛する姉の名前は？",
    choices: ["アンネローゼ", "フレデリカ", "ヒルデガルド", "カーテローゼ"],
    explanation: "姉のアンネローゼは、幼い頃に母を失ったラインハルトを育てました。"
  },
  {
    id: "reinhard-name", category: "characters", source: "reinhard",
    question: "ローエングラムの名を継ぐ前の、ラインハルトの姓は？",
    choices: ["ミューゼル", "ゴールデンバウム", "ブラウンシュヴァイク", "リッテンハイム"],
    explanation: "旧姓はミューゼルです。本編以前を扱う外伝では、その姓と階級で呼ばれる場面があります。"
  },
  {
    id: "yang-dream", category: "characters", source: "yang",
    question: "ヤンがもともと志していた職業は？",
    choices: ["歴史家", "医師", "建築家", "音楽家"],
    explanation: "ヤンは歴史家を目指していました。軍人としての才能と、本人が望んだ進路は同じではありませんでした。"
  },
  {
    id: "yang-fleet", category: "characters", source: "yang",
    question: "ヤン艦隊の通称で知られる、ヤンが初代司令官になった艦隊は？",
    choices: ["第13艦隊", "第2艦隊", "第8艦隊", "第11艦隊"],
    explanation: "アスターテ会戦の後、ヤンは新設された第13艦隊の司令官に任命されました。"
  },
  {
    id: "yang-fortress", category: "characters", source: "yang",
    question: "ヤンが攻略に成功し、名声を高めた難攻不落の要塞は？",
    choices: ["イゼルローン要塞", "ガイエスブルク要塞", "レンテンベルク要塞", "シャーテンブルク要塞"],
    explanation: "ヤンはイゼルローン要塞の攻略に成功しました。この活躍は、彼が同盟の英雄と見なされる大きな理由のひとつです。"
  }
];
