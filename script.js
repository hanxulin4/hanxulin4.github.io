// ===== Story Data =====
const storyData = {
  start: {
    scene: '序章',
    text: '九月的陽光灑在大學校門前，你拎著行李箱，深吸一口氣，踏入了這所全新的校園。\n\n迎新週的橫幅在風中微微飄動，到處都是拿著地圖的新生。你撥了撥被風吹亂的頭髮，低頭查看手機地圖——\n\n突然，「砰」的一聲，你撞上了一個人，手裡的書和資料袋全部散落一地。\n\n「抱歉抱歉！妳沒事吧？」\n\n你抬起頭，看到一個高高瘦瘦的男生正慌張地蹲下來幫你撿東西。他穿著一件簡單的白色T恤，陽光照在他側臉上，輪廓乾淨又好看。',
    choices: [
      { text: '「沒關係，謝謝你幫我撿。」微笑回應', next: 'smileBack' },
      { text: '自己默默撿起來，不太好意思看他', next: 'shyPickup' },
      { text: '「走路不看路嗎！」假裝生氣地吐槽', next: 'pretendAngry' }
    ]
  },

  smileBack: {
    scene: '第一章：溫暖的開始',
    text: '「沒關係，謝謝你幫我撿。」你笑著說。\n\n他把最後一本書遞給你，手指不小心碰到了你的。他好像愣了一下，然後也笑了起來。\n\n「我叫陳宇軒，資工系的。」他站起來，有點不好意思地摸了摸後腦勺，「妳是新生嗎？需要我帶路嗎？」\n\n你告訴他你是文學系的，正在找宿舍的方向。\n\n「剛好順路，我帶妳走吧。」他接過你手上最重的那袋東西，很自然地走在你旁邊。\n\n他走路的樣子有點懶散，但說起話來聲音低低的，很好聽。',
    choices: [
      { text: '和他邊走邊聊，問他大學生活怎麼樣', next: 'chatWalking' },
      { text: '安靜地跟著走，偷偷觀察他', next: 'observeHim' }
    ]
  },

  shyPickup: {
    scene: '第一章：害羞的初遇',
    text: '你低著頭，耳朵有點紅，快速地撿起散落的書本。\n\n「這個也是妳的。」他把一本筆記本遞過來。你接過來的時候，不小心抬頭看了他一眼——他有一雙很深邃的眼睛，正帶著一點歉意和關心看著你。\n\n你的心跳漏了一拍。\n\n「那個⋯⋯真的很抱歉。」他又說了一次，聲音低低的，像是怕嚇到你。\n\n你搖搖頭，把書抱在胸前：「真的沒關係的⋯⋯」\n\n他看起來想說什麼，但欲言又止。最後他從口袋裡掏出一張名片大小的紙條：「我叫陳宇軒，資工系的。如果書有弄壞的話⋯⋯妳可以找我賠。」\n\n你接過紙條，上面是工整的字跡和一個手機號碼。',
    choices: [
      { text: '小心翼翼地收好紙條', next: 'keepNote' },
      { text: '「不用啦，書沒壞。」但還是收下了', next: 'keepNote' }
    ]
  },

  pretendAngry: {
    scene: '第一章：歡喜冤家',
    text: '「走路不看路嗎！」你叉著腰，假裝生氣地說。\n\n他被嚇了一跳，手忙腳亂地撿起書：「對不起對不起！我、我剛在看手機⋯⋯」\n\n看到他慌張的樣子，你忍不住噗哧一聲笑了出來：「騙你的啦，我也沒在看路。」\n\n他愣了一下，然後也笑了：「妳嚇死我了⋯⋯我還以為遇到很兇的學姊。」\n\n「我才不是學姊，我也是新生。」你拍了拍裙子上的灰。\n\n他笑著說：「那太好了，新生就是要互相幫助嘛。我叫陳宇軒，資工系的。妳呢？」\n\n你們就這樣站在校門口聊了起來，渾然忘了時間。直到旁邊有人催促「快走快走說明會要開始了」，你們才大眼瞪小眼地一起跑了起來。',
    choices: [
      { text: '跑去說明會的路上，和他搶最後一排的座位', next: 'fightForSeat' },
      { text: '到了之後假裝不認識他，自己找位子坐', next: 'sitAlone' }
    ]
  },

  chatWalking: {
    scene: '第二章：林蔭道上',
    text: '「你是大幾啊？」你好奇地問。\n\n「大一，跟妳一樣是新生。」他不好意思地笑了，「剛才裝得好像對校園很熟？其實我上週才來過一次。」\n\n你忍不住笑了出來。他帶路帶到一半，指著一棟建築說「宿舍應該在那邊」，結果那是體育館。\n\n「⋯⋯好吧，我承認我迷路了。」他舉雙手投降。\n\n你們看著手機地圖一起找路，繞了一大圈終於找到了宿舍。一路上你們聊了很多，你知道了他喜歡彈吉他、喜歡看日落、最怕的是毛毛蟲。\n\n到了宿舍門口，他把行李還給你：「那就⋯⋯改天見？」\n\n夕陽的光打在他身上，你突然覺得這個下午好像過得特別快。',
    choices: [
      { text: '「對了，你的聯絡方式⋯⋯可以給我嗎？」', next: 'askContact' },
      { text: '「好，改天見。」笑著揮手道別', next: 'waveBye' }
    ]
  },

  observeHim: {
    scene: '第二章：安靜的觀察',
    text: '你跟在他旁邊，安靜地走著。你注意到他走路的時候會微微低頭，好像在想事情。他的睫毛很長，風吹過來的時候會輕輕顫動。\n\n「⋯⋯妳在看我嗎？」他突然回頭，抓到了你的目光。\n\n「沒、沒有！我在看後面那棵樹！」你慌張地把視線移開。\n\n他笑了一下，沒有拆穿你。\n\n走了一會兒，他突然停下來：「等一下。」他走到路邊的自動販賣機前，投了硬幣買了兩罐飲料。\n\n「給妳，搬這麼多東西一定很渴吧。」他把一罐冰涼的綠茶遞給你。\n\n你接過飲料，冰涼的觸感從手心傳來，但臉卻莫名地發燙了。',
    choices: [
      { text: '「謝謝⋯⋯你人好好。」小聲說道', next: 'askContact' },
      { text: '默默喝了一口，在心裡記住了他的名字', next: 'waveBye' }
    ]
  },

  keepNote: {
    scene: '第二章：紙條上的名字',
    text: '回到宿舍後，你把行李放好，坐在床上發呆。\n\n室友看你一臉心不在焉的樣子：「怎麼啦？第一天就魂不守舍的？」\n\n「沒有⋯⋯」你把那張紙條從口袋裡拿出來，上面寫著「陳宇軒」三個字。字很好看，比你想的還要工整。\n\n你猶豫了三天——到底要不要傳訊息給他？\n\n第四天，你的勇氣終於戰勝了害羞。你打了一行字又刪掉，刪掉又重打。最後你發出了一則訊息：\n\n「嗨，我是那天被你撞到的人。書沒有壞喔，不用擔心 ☺」\n\n五分鐘後，手機震動了。\n\n「太好了！那⋯⋯要不要讓我請妳喝杯飲料賠罪？😄」',
    choices: [
      { text: '「好啊！什麼時候？」（心臟快跳出來了）', next: 'drinkDate' },
      { text: '「不用啦，但我們可以當朋友 😊」', next: 'justFriends' }
    ]
  },

  fightForSeat: {
    scene: '第二章：搶位子大作戰',
    text: '你們跑進教室的時候，最後一排只剩兩個位子了——但中間隔了一個人。\n\n「我先到的！」你搶先坐到左邊的位子上。\n\n「不對，是我的腳先踏進來的。」他一屁股坐到右邊。\n\n你們隔著中間那個一臉茫然的同學，用氣音互相鬥嘴。中間的同學默默挪到了前排，給你們留出了兩個連在一起的位子。\n\n宇軒看了看空出來的位子，笑著移了過來：「看來全世界都在幫我們。」\n\n說明會很無聊，但他一直在旁邊小聲地吐槽，害你笑到被前面的學長回頭瞪了一眼。\n\n散場的時候，你發現他的水壺落在座位上。',
    choices: [
      { text: '追上去還給他，順便交換聯絡方式', next: 'askContact' },
      { text: '收起來，心想明天總會在校園裡遇到他吧', next: 'campusMeet' }
    ]
  },

  sitAlone: {
    scene: '第二章：假裝不認識',
    text: '你走進教室後刻意找了一個離他很遠的位子坐下。但整場說明會，你的視線就是不聽話地飄向他那邊。\n\n他在第三排，側著頭在寫什麼東西。認真的側臉看起來跟剛才那個冒失的男生完全不一樣。\n\n說明會結束後，人潮擁擠。你正準備離開，口袋裡的手機掉了出來，在地上滑了好遠。\n\n「小心！」一隻手搶在你之前撿起了手機。你抬頭一看——又是他。\n\n「又見面了。」他把手機遞給你，笑得有點得意，「所以說，互相幫忙吧？」\n\n你忍不住翻了個白眼，但嘴角是藏不住的笑意。',
    choices: [
      { text: '「好吧好吧，那你請我喝杯飲料算了。」', next: 'drinkDate' },
      { text: '拿回手機，假裝冷淡地說「謝啦」就走了', next: 'campusMeet' }
    ]
  },

  askContact: {
    scene: '第三章：訊息開始的日子',
    text: '那天晚上，你在宿舍翻來覆去睡不著，手機螢幕上是你們的對話框。\n\n你鼓起勇氣發了第一則訊息：「嗨，今天謝謝你 😊」\n\n沒想到他秒回：「不客氣！對了，妳明天第一堂是什麼課？」\n\n從那天起，你們的訊息就沒斷過。他會傳搞笑的貓咪圖給你、會在你抱怨功課太多的時候說加油、會在半夜傳一張他彈吉他的短影片說「獻醜了」。\n\n你發現自己每天最期待的事，就是看到他的訊息通知。\n\n一個月後的某天，他傳了一則訊息：\n\n「這週末學校有星空電影之夜，聽說會在草地上放《你的名字》。妳⋯⋯要一起去嗎？」',
    choices: [
      { text: '「好啊！我帶野餐墊！🌟」', next: 'endingLove' },
      { text: '「找其他朋友一起去吧，人多比較熱鬧？」', next: 'endingFriend' }
    ]
  },

  waveBye: {
    scene: '第三章：宿舍的偶遇',
    text: '你跟他揮手道別後，獨自走進了宿舍。\n\n之後的日子，你漸漸適應了大學生活。但你沒想到的是，你們的宿舍居然在同一棟樓——他住樓下，你住樓上。\n\n每天早上出門的時候，你都會不自覺地看一眼樓下的走廊，期待著某個熟悉的身影。\n\n有幾次你們在樓梯間碰到，他會笑著跟你打招呼：「早啊。」就這麼簡單的兩個字，卻能讓你一整天都心情很好。\n\n某天下雨，你忘了帶傘，站在宿舍門口發愁。\n\n「妳怎麼又沒帶傘⋯⋯」他從後面走來，嘆了口氣，然後把自己的傘遞給你。\n\n「那你怎麼辦？」\n\n「我淋雨就好，反正我皮厚。」他笑著就衝進了雨裡。',
    choices: [
      { text: '追出去跟他共撐一把傘', next: 'endingLove' },
      { text: '看著他跑遠的背影，默默把傘握緊了', next: 'endingFriend' }
    ]
  },

  drinkDate: {
    scene: '第三章：飲料店的午後',
    text: '你們約在校門口的飲料店見面。你提早到了十分鐘，在玻璃窗前照了三次——確認頭髮沒亂、衣服沒皺。\n\n他準時出現，手裡還拿著一束小小的滿天星。\n\n「這是⋯⋯賠罪禮。」他把花遞給你，耳朵有點紅。\n\n你接過花，心跳快得不像話：「不是說請喝飲料嗎？怎麼還買花⋯⋯」\n\n「飲料也有，但我覺得⋯⋯光請喝飲料好像不夠有誠意。」\n\n你們在飲料店坐了一整個下午。他告訴你他從小就喜歡音樂，大學想組一個樂團。你說你喜歡寫故事，夢想是出一本書。\n\n走出飲料店的時候，天邊出現了晚霞，把整條街都染成了橘紅色。',
    choices: [
      { text: '「今天⋯⋯真的好開心。下次再約？」', next: 'endingLove' },
      { text: '「你人真的很好，我們當好朋友吧！」', next: 'endingFriend' }
    ]
  },

  justFriends: {
    scene: '第三章：朋友的距離',
    text: '你們開始以朋友的身份相處。一起在食堂吃飯，一起去圖書館自習，偶爾一起在校園裡散步。\n\n他對你很好——天冷的時候會問你穿暖了沒、你生病的時候會買粥放在你宿舍門口、考試前會整理好筆記傳給你。\n\n「他對每個人都這麼好嗎？」你問他的室友。\n\n室友看了你一眼，意味深長地笑了：「那你猜呢？」\n\n期中考結束那天，你們坐在操場的看台上吃冰棒。傍晚的風涼涼的，天空被夕陽染成漸層的粉紫色。\n\n「欸⋯⋯」他突然轉過頭看你。\n\n「嗯？」\n\n「⋯⋯沒事。」他又轉回去，但你看到他的耳朵紅了。',
    choices: [
      { text: '「你剛才想說什麼？說啦⋯⋯」靠近他一點', next: 'endingLove' },
      { text: '假裝沒注意到，繼續舔冰棒看夕陽', next: 'endingFriend' }
    ]
  },

  campusMeet: {
    scene: '第三章：校園裡的不期而遇',
    text: '接下來的日子，你在校園的各個角落都會偶然遇到他。\n\n在食堂排隊的時候，他就站在你後面。在圖書館找書的時候，你們同時伸手拿同一本書。在社團博覽會上，你們居然都報名了同一個攝影社。\n\n「我開始覺得這不是巧合了⋯⋯」他故作神秘地說。\n\n「你是不是在跟蹤我？」你斜眼看他。\n\n「才沒有！明明是妳每次都出現在我旁邊吧？」他反駁。\n\n你們就這樣拌嘴著走在校園裡，路過的同學紛紛投來微妙的目光。\n\n攝影社的第一次外拍活動在週末，地點是校園後山的楓樹林。\n\n集合的時候，你發現他帶了兩杯熱可可。',
    choices: [
      { text: '「你怎麼知道我喜歡喝熱可可！」接過來喝一口', next: 'endingLove' },
      { text: '「謝啦。我們快跟上大家吧！」拉著他的袖子跑', next: 'endingFriend' }
    ]
  },

  // ===== Endings =====
  endingLove: {
    scene: '結局',
    ending: {
      type: 'good',
      title: '💕 心動結局：那些日子，因你而閃亮',
      description: '從那天起，校園裡多了一對走在一起的身影。\n\n春天他在櫻花樹下彈吉他給你聽，夏天你們一起吃冰棒看星星，秋天踩著楓葉散步回宿舍，冬天他把暖暖包塞進你的口袋裡。\n\n他笑著看你：「妳知道嗎，我覺得那天撞到妳，是我做過最幸運的事。」\n\n你低頭偷笑：「那下次走路還是看路吧，笨蛋。」\n\n他牽起了你的手，你沒有抽開。\n\n這段從校門口開始的故事，成為了你大學四年裡最心動的篇章。',
    }
  },

  endingFriend: {
    scene: '結局',
    ending: {
      type: 'friend',
      title: '🤝 知音結局：最珍貴的朋友',
      description: '你和宇軒成為了最好的朋友。你們一起熬夜趕報告、一起翹課去吃早餐、一起吐槽教授的冷笑話。\n\n他是你第一個打電話訴苦的人，也是你難過時永遠會出現的那個人。\n\n畢業那天，他送了你一個手寫的信封。裡面是一張他偷拍的照片——那天你在校門口撿書時抬起頭的瞬間，陽光剛好灑在你的頭髮上。\n\n背面寫著：「謝謝妳讓我的大學不只是學分和考試。有些人值得一輩子珍惜。」\n\n你笑著笑著，眼淚就掉了下來。\n\n有些感情，不需要名字，也一樣刻骨銘心。',
    }
  },

  endingMissed: {
    scene: '結局',
    ending: {
      type: 'sad',
      title: '🍂 擦肩結局：平行線的遺憾',
      description: '大學四年一晃而過。你偶爾會在校園裡看到那個男生的身影——在籃球場上跑步、在社團教室裡彈吉他、在食堂排隊時低頭看手機。\n\n你們始終沒有真正認識彼此。\n\n畢業典禮那天，你在人潮中最後一次見到了他。他穿著學士服，正在跟朋友合照。你想走上去說些什麼，但最終只是遠遠地看了他一眼。\n\n回到宿舍收拾行李時，你在抽屜最深處找到了一張泛黃的紙條。上面寫著一個名字和一串號碼。\n\n你看了很久很久，然後把它小心地夾進了日記本裡。\n\n有些人，只能是人生裡一個美麗的問號。',
    }
  }
};

// ===== DOM Elements =====
const app = document.getElementById('app');
const bgCanvas = document.getElementById('bg-canvas');
const ctx = bgCanvas.getContext('2d');

// ===== Canvas: Falling petals animation =====
let petals = [];
let animationId;

function resizeCanvas() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}

function createPetal() {
  return {
    x: Math.random() * bgCanvas.width,
    y: -10,
    size: Math.random() * 6 + 3,
    speedX: (Math.random() - 0.5) * 0.8,
    speedY: Math.random() * 1.2 + 0.4,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.02,
    opacity: Math.random() * 0.3 + 0.15,
    color: Math.random() > 0.5 ? '#e879a0' : '#d4a4be'
  };
}

function drawPetal(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.globalAlpha = p.opacity;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function animatePetals() {
  ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

  if (petals.length < 30 && Math.random() < 0.05) {
    petals.push(createPetal());
  }

  petals.forEach(p => {
    p.x += p.speedX + Math.sin(p.y * 0.01) * 0.3;
    p.y += p.speedY;
    p.rotation += p.rotationSpeed;
    drawPetal(p);
  });

  petals = petals.filter(p => p.y < bgCanvas.height + 20);
  animationId = requestAnimationFrame(animatePetals);
}

// ===== Progress tracking =====
let currentDepth = 0;
const maxDepth = 4;

// ===== Render Functions =====
function renderTitleScreen() {
  currentDepth = 0;
  app.innerHTML = `
    <div class="title-screen">
      <h1>校園心動物語</h1>
      <div class="decorative-line"></div>
      <p class="subtitle">
        九月的風帶來了新的開始，<br>
        在這座校園裡，一段關於相遇與心動的故事正等著你。<br><br>
        作為故事的女主角，<br>
        你的每一個選擇，都將帶你走向不同的未來。<br>
        你準備好了嗎？
      </p>
      <button class="start-btn" id="startBtn">開始故事</button>
    </div>
  `;
  document.getElementById('startBtn').addEventListener('click', () => {
    renderStoryNode('start');
  });
}

function renderStoryNode(nodeId) {
  const node = storyData[nodeId];
  if (!node) return;

  if (node.ending) {
    renderEnding(node);
    return;
  }

  currentDepth++;
  const progress = Math.min((currentDepth / maxDepth) * 100, 100);

  const choiceLetters = ['A', 'B', 'C'];

  app.innerHTML = `
    <div class="progress-bar-container">
      <div class="progress-label">
        <span>${node.scene}</span>
        <span>進度 ${Math.round(progress)}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${progress}%"></div>
      </div>
    </div>
    <div class="story-card">
      <div class="scene-label">${node.scene}</div>
      <div class="story-text">${node.text}</div>
    </div>
    <div class="choices-section">
      <div class="choices-label">── 你的選擇 ──</div>
      ${node.choices.map((c, i) => `
        <button class="choice-btn" data-next="${c.next}">
          <span class="choice-icon">${choiceLetters[i]}</span>
          <span>${c.text}</span>
        </button>
      `).join('')}
    </div>
  `;

  window.scrollTo({ top: 0, behavior: 'smooth' });

  document.querySelectorAll('.choice-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextNode = btn.getAttribute('data-next');
      renderStoryNode(nextNode);
    });
  });
}

function renderEnding(node) {
  const { type, title, description } = node.ending;

  app.innerHTML = `
    <div class="ending-card">
      <div class="ending-badge ${type}">ENDING</div>
      <h2 class="ending-title">${title}</h2>
      <p class="ending-desc">${description}</p>
      <button class="restart-btn" id="restartBtn">🔄 重新開始故事</button>
    </div>
  `;

  window.scrollTo({ top: 0, behavior: 'smooth' });

  document.getElementById('restartBtn').addEventListener('click', () => {
    renderTitleScreen();
  });
}

// ===== Init =====
window.addEventListener('load', () => {
  resizeCanvas();
  animatePetals();
  renderTitleScreen();
});

window.addEventListener('resize', resizeCanvas);
