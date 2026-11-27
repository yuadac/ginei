"use strict";

const SOURCES = {
  animation: { title: "銀河英雄伝説 (アニメ)", url: "https://ja.wikipedia.org/wiki/銀河英雄伝説_(アニメ)" },
  novel: { title: "銀河英雄伝説", url: "https://ja.wikipedia.org/wiki/銀河英雄伝説" },
  reinhard: { title: "ラインハルト・フォン・ローエングラム", url: "https://ja.wikipedia.org/wiki/ラインハルト・フォン・ローエングラム" },
  yang: { title: "ヤン・ウェンリー", url: "https://ja.wikipedia.org/wiki/ヤン・ウェンリー" },
  ships: { title: "銀河英雄伝説の登場艦船", url: "https://ja.wikipedia.org/wiki/銀河英雄伝説の登場艦船" }
};

const CATEGORIES = { animation: "旧アニメ版", world: "原作・世界観", characters: "登場人物", flagships: "提督と旗艦" };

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
  },
  {
    id: "flagship-reinhard", category: "flagships", source: "ships",
    question: "旧アニメ版で、ラインハルトが乗り、帝国軍総旗艦となった戦艦は？",
    choices: ["ブリュンヒルト", "バルバロッサ", "トリスタン", "パーツィバル"],
    explanation: "ラインハルトの旗艦はブリュンヒルト。白い流線型の艦で、大将昇進時に与えられてから使い続けました。"
  },
  {
    id: "flagship-kircheis", category: "flagships", source: "ships",
    question: "旧アニメ版で、キルヒアイスの旗艦となった赤い戦艦は？",
    choices: ["バルバロッサ", "ブリュンヒルト", "ベイオウルフ", "アースグリム"],
    explanation: "キルヒアイスの旗艦はバルバロッサ。旧アニメ版では、ブリュンヒルトの姉妹艦として描かれる赤い高速戦艦です。"
  },
  {
    id: "flagship-mittermeyer", category: "flagships", source: "ships",
    question: "旧アニメ版本伝で、ミッターマイヤーの艦隊旗艦として知られる戦艦は？",
    choices: ["ベイオウルフ", "トリスタン", "ヴィーザル", "ヨーツンハイム"],
    explanation: "ミッターマイヤーの旗艦はベイオウルフ。旧アニメ版ではトリスタンの姉妹艦で、赤いラインが特徴です。"
  },
  {
    id: "flagship-reuenthal", category: "flagships", source: "ships",
    question: "旧アニメ版本伝で、ロイエンタールが艦隊旗艦とした戦艦は？",
    choices: ["トリスタン", "ベイオウルフ", "フォンケル", "クヴァシル"],
    explanation: "ロイエンタールの旗艦はトリスタン。旧アニメ版では青いラインを持ち、ベイオウルフと対になる艦です。"
  },
  {
    id: "flagship-bittenfeld", category: "flagships", source: "ships",
    question: "旧アニメ版本伝で、ビッテンフェルト率いる黒色槍騎兵艦隊の旗艦は？",
    choices: ["ケーニヒス・ティーゲル", "サラマンドル", "ガルガ・ファルムル", "スキールニル"],
    explanation: "旗艦はケーニヒス・ティーゲルで、「王虎」とも表記されます。旧アニメ版では攻撃力と速度を重視した戦艦です。"
  },
  {
    id: "flagship-wahlen", category: "flagships", source: "ships",
    question: "旧アニメ版で、ワーレンが艦隊旗艦とした戦艦は？",
    choices: ["サラマンドル", "スキールニル", "フォルセティ", "ヨーツンハイム"],
    explanation: "ワーレンの旗艦はサラマンドルで、「火竜」とも表記されます。旧アニメ版ではフォルセティ級の3番艦です。"
  },
  {
    id: "flagship-fahrenheit", category: "flagships", source: "ships",
    question: "旧アニメ版本伝の第2期以降に登場する、ファーレンハイトの艦隊旗艦は？",
    choices: ["アースグリム", "フォンケル", "ヴィーザル", "パーツィバル"],
    explanation: "この時期の旗艦はアースグリムです。アスターテ会戦時の旧アニメ版の乗艦ダルムシュタットとは区別します。"
  },
  {
    id: "flagship-muller", category: "flagships", source: "ships",
    question: "ローエングラム王朝成立後、ミュラーに下賜された新しい旗艦は？",
    choices: ["パーツィバル", "リューベック", "バルバロッサ", "ブリュンヒルト"],
    explanation: "新王朝成立後のミュラーの旗艦はパーツィバルです。それ以前の旗艦はリューベックなので、時期が重要です。"
  },
  {
    id: "flagship-steinmetz", category: "flagships", source: "ships",
    question: "旧アニメ版で、シュタインメッツが艦隊司令官として乗った旗艦は？",
    choices: ["フォンケル", "フォルセティ", "アースグリム", "ヴィーザル"],
    explanation: "シュタインメッツの艦隊旗艦はフォンケル。かつて艦長を務めたブリュンヒルトとは、役割も艦も異なります。"
  },
  {
    id: "flagship-eisenach", category: "flagships", source: "ships",
    question: "旧アニメ版で、アイゼナッハが艦隊旗艦とした戦艦は？",
    choices: ["ヴィーザル", "クヴァシル", "フォルセティ", "フォンケル"],
    explanation: "アイゼナッハの旗艦はヴィーザル。旧アニメ版では縦に扁平な、他の帝国艦とは趣の異なる艦形をしています。"
  },
  {
    id: "flagship-mecklinger", category: "flagships", source: "ships",
    question: "旧アニメ版で、メックリンガーの艦隊旗艦となる戦艦は？",
    choices: ["クヴァシル", "ヴィーザル", "スキールニル", "サラマンドル"],
    explanation: "旧アニメ版の旗艦はクヴァシルです。巡航艦を大きくしたような艦形で、別アニメ版のガンダルヴァとは異なります。"
  },
  {
    id: "flagship-kessler", category: "flagships", source: "ships",
    question: "旧アニメ版で、帝都防衛司令官になる前のケスラーが使った艦隊旗艦は？",
    choices: ["フォルセティ", "スキールニル", "サラマンドル", "クヴァシル"],
    explanation: "ケスラーの艦隊旗艦はフォルセティ。情報処理能力を強化した艦で、同級にはルッツやワーレンの旗艦もあります。"
  },
  {
    id: "flagship-lutz", category: "flagships", source: "ships",
    question: "旧アニメ版で、ルッツが艦隊旗艦とした戦艦は？",
    choices: ["スキールニル", "フォルセティ", "ガルガ・ファルムル", "ヨーツンハイム"],
    explanation: "ルッツの旗艦はスキールニル。旧アニメ版ではフォルセティ級の2番艦で、機動性と攻撃力を重視しています。"
  },
  {
    id: "flagship-rennenkampf", category: "flagships", source: "ships",
    question: "旧アニメ版で、レンネンカンプが乗る艦隊旗艦は？",
    choices: ["ガルガ・ファルムル", "ヨーツンハイム", "ケーニヒス・ティーゲル", "フォンケル"],
    explanation: "レンネンカンプの旗艦はガルガ・ファルムル。旧アニメ版の帝国軍でも特に大きな戦艦のひとつです。"
  },
  {
    id: "flagship-kempff", category: "flagships", source: "ships",
    question: "旧アニメ版で、ケンプが乗る艦隊旗艦は？",
    choices: ["ヨーツンハイム", "ガルガ・ファルムル", "フォルセティ", "アースグリム"],
    explanation: "ケンプの旗艦はヨーツンハイム。旧アニメ版の艦名であり、別アニメ版で使われるガルフピッゲンとは区別します。"
  },
  {
    id: "flagship-merkatz", category: "flagships", source: "ships",
    question: "旧劇場版『新たなる戦いの序曲』のアスターテ会戦で、メルカッツが乗った旗艦は？",
    choices: ["ネルトリンゲン", "ヴィルヘルミナ", "ベルリン", "オストマルク"],
    explanation: "この劇場版での乗艦はネルトリンゲン。のちの独立艦隊やイゼルローン革命軍での乗艦とは、時期と陣営が異なります。"
  },
  {
    id: "flagship-yang", category: "flagships", source: "ships",
    question: "ヤンが第13艦隊・イゼルローン要塞駐留艦隊の旗艦として使った戦艦は？",
    choices: ["ヒューベリオン", "ユリシーズ", "トリグラフ", "パトロクロス"],
    explanation: "この時期のヤンの旗艦はヒューベリオン。新鋭艦トリグラフが配備されても、ヤンは旗艦を変更しませんでした。"
  },
  {
    id: "flagship-attenborough", category: "flagships", source: "ships",
    question: "ヤン艦隊に配備された新鋭艦のうち、アッテンボローの分艦隊旗艦になった艦は？",
    choices: ["トリグラフ", "ヒューベリオン", "アガートラム", "マウリア"],
    explanation: "新鋭艦トリグラフはアッテンボローに任されました。後年の乗艦マサソイトとは区別します。"
  },
  {
    id: "flagship-fischer", category: "flagships", source: "ships",
    question: "旧アニメ版の第13艦隊時代に、フィッシャーの分艦隊旗艦だった艦は？",
    choices: ["アガートラム", "シヴァ", "マウリア", "トリグラフ"],
    explanation: "第13艦隊時代の旗艦はアガートラム。後にフィッシャーが乗るシヴァとは、使用された時期が違います。"
  },
  {
    id: "flagship-nguyen", category: "flagships", source: "ships",
    question: "旧アニメ版で、グエン・バン・ヒューの分艦隊旗艦は？",
    choices: ["マウリア", "アガートラム", "トリグラフ", "クリシュナ"],
    explanation: "旧アニメ版での艦名はマウリアです。原作での表記マウリヤとの違いに注意しましょう。"
  },
  {
    id: "flagship-bucock", category: "flagships", source: "ships",
    question: "旧アニメ版で、ビュコックが乗り、同盟軍宇宙艦隊総旗艦となった艦は？",
    choices: ["リオ・グランデ", "アイアース", "パトロクロス", "ディオメデス"],
    explanation: "ビュコックの旗艦はリオ・グランデ。第5艦隊旗艦から、アムリッツァ会戦後には宇宙艦隊総旗艦になりました。"
  },
  {
    id: "flagship-paetta", category: "flagships", source: "ships",
    question: "アスターテ会戦で、パエッタが指揮する同盟軍第2艦隊の旗艦は？",
    choices: ["パトロクロス", "レオニダス", "ペルガモン", "パラミデュース"],
    explanation: "第2艦隊旗艦はパトロクロス。ヤンも幕僚として乗り、パエッタが負傷した後に指揮を引き継ぎました。"
  },
  {
    id: "flagship-moore", category: "flagships", source: "ships",
    question: "アスターテ会戦で、ムーアが指揮する同盟軍第6艦隊の旗艦は？",
    choices: ["ペルガモン", "パトロクロス", "レオニダス", "パラミデュース"],
    explanation: "ムーアの第6艦隊旗艦はペルガモン。ヤンの友人ラップも、この艦の幕僚でした。"
  },
  {
    id: "flagship-pastore", category: "flagships", source: "ships",
    question: "アスターテ会戦で、パストーレが指揮する同盟軍第4艦隊の旗艦は？",
    choices: ["レオニダス", "レオニダスII", "ペルガモン", "パトロクロス"],
    explanation: "第4艦隊旗艦はレオニダス。旧アニメ版の第11艦隊旗艦レオニダスIIとは別の艦です。"
  },
  {
    id: "flagship-al-salem", category: "flagships", source: "ships",
    question: "帝国領侵攻作戦で、アル・サレムが指揮する同盟軍第9艦隊の旗艦は？",
    choices: ["パラミデュース", "ペルーン", "クリシュナ", "バン・グゥ"],
    explanation: "第9艦隊旗艦はパラミデュース。アル・サレムの負傷後には、副司令官モートンが指揮を引き継ぎます。"
  },
  {
    id: "flagship-legrange", category: "flagships", source: "ships",
    question: "旧アニメ版のドーリア星域会戦で、ルグランジュの第11艦隊旗艦は？",
    choices: ["レオニダスII", "レオニダス", "エピメテウス", "ペルガモン"],
    explanation: "旧アニメ版ではレオニダスIIです。原作では第4艦隊旗艦と同じレオニダスという艦名ですが、旧アニメ版では区別されています。"
  },
  {
    id: "flagship-ulanhu", category: "flagships", source: "ships",
    question: "旧アニメ版の帝国領侵攻作戦で、ウランフの第10艦隊旗艦は？",
    choices: ["バン・グゥ", "ペルーン", "クリシュナ", "ケツアルコアトル"],
    explanation: "旗艦は盤古（バン・グゥ）。旧アニメ版の艦名で、別アニメ版のゲシル・ボグドとは異なります。"
  },
  {
    id: "flagship-borodin", category: "flagships", source: "ships",
    question: "旧アニメ版の帝国領侵攻作戦で、ボロディンの第12艦隊旗艦は？",
    choices: ["ペルーン", "バン・グゥ", "パラミデュース", "ケツアルコアトル"],
    explanation: "ボロディンの旗艦はペルーン。旧アニメ版では長射程砲を装備した戦艦として設定されています。"
  },
  {
    id: "flagship-morton", category: "flagships", source: "ships",
    question: "旧アニメ版で、モートンが新設の第14艦隊を指揮した際の旗艦は？",
    choices: ["アキレウス", "ディオメデス", "リオ・グランデ", "パラミデュース"],
    explanation: "第14艦隊旗艦はアキレウス。モートンが第9艦隊副司令官だった時期とは区別して覚えましょう。"
  },
  {
    id: "flagship-carlsen", category: "flagships", source: "ships",
    question: "旧アニメ版で、カールセンが指揮する第15艦隊の旗艦は？",
    choices: ["ディオメデス", "アキレウス", "リオ・グランデ", "パラミデュース"],
    explanation: "カールセンの第15艦隊旗艦はディオメデス。旧アニメ版では第14艦隊のアキレウスと同時期に建造された艦です。"
  }
];
