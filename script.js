const questions = [
  {
    dimension: "E / I",
    text: "在一把四黑对局中，你通常：",
    options: [
      { key: "A", text: "主动和队友配合、积极交流节奏", type: "E" },
      { key: "B", text: "先自己观察局势，再决定怎么行动", type: "I" },
    ],
  },
  {
    dimension: "E / I",
    text: "队友状态不太好时，你更常：",
    options: [
      { key: "A", text: "主动活跃气氛，提醒大家下一步怎么打", type: "E" },
      { key: "B", text: "不太喜欢多说，但用行动为对局兜底", type: "I" },
    ],
  },
  {
    dimension: "E / I",
    text: "如果在等排位匹配期间，你更可能：",
    options: [
      { key: "A", text: "会主动聊天、发互动、活跃气氛", type: "E" },
      { key: "B", text: "安静待着，除非别人先来找你", type: "I" },
    ],
  },
  {
    dimension: "E / I",
    text: "开局后你更容易：",
    options: [
      { key: "A", text: "主动参与团队节奏，随时准备接应", type: "E" },
      { key: "B", text: "先专注自己手上的事，边做边看局势", type: "I" },
    ],
  },

  {
    dimension: "S / N",
    text: "遇到监管者时，你更依赖：",
    options: [
      { key: "A", text: "眼前地形、板窗位置和当前距离", type: "S" },
      { key: "B", text: "猜对方接下来会怎么走位和出技能", type: "N" },
    ],
  },
  {
    dimension: "S / N",
    text: "修机或转点时，你更关注：",
    options: [
      {
        key: "A",
        text: "现在地图上的实际情况（如密码机进度、队友位置）",
        type: "S",
      },
      {
        key: "B",
        text: "后面可能发生的节奏变化（如监管者位置、队友状态）",
        type: "N",
      },
    ],
  },
  {
    dimension: "S / N",
    text: "看别人打游戏时，你更容易注意到：",
    options: [
      { key: "A", text: "细节操作和失误点", type: "S" },
      { key: "B", text: "整体思路和心理博弈", type: "N" },
    ],
  },
  {
    dimension: "S / N",
    text: "如果你来判断这局能不能赢，你更看重：",
    options: [
      { key: "A", text: "当前密码机、状态和场上人数", type: "S" },
      { key: "B", text: "局势接下来会不会被翻盘", type: "N" },
    ],
  },

  {
    dimension: "T / F",
    text: "队友救人失误时，你第一反应更像：",
    options: [
      { key: "A", text: "分析这波哪里出了问题", type: "T" },
      { key: "B", text: "先安慰对方，保持气氛", type: "F" },
    ],
  },
  {
    dimension: "T / F",
    text: "决定要不要去救人时，你更优先考虑：",
    options: [
      { key: "A", text: "值不值得、风险和收益", type: "T" },
      { key: "B", text: "队友会不会太难受、想尽量帮到对方", type: "F" },
    ],
  },
  {
    dimension: "T / F",
    text: "如果队伍出现分歧，你更可能：",
    options: [
      { key: "A", text: "提出最合理的打法", type: "T" },
      { key: "B", text: "照顾大家情绪避免冲突", type: "F" },
    ],
  },
  {
    dimension: "T / F",
    text: "你觉得一个“好队友”更重要的是：",
    options: [
      { key: "A", text: "判断清楚、操作靠谱", type: "T" },
      { key: "B", text: "愿意照顾团队、让人安心", type: "F" },
    ],
  },

  {
    dimension: "J / P",
    text: "排位前你更像：",
    options: [
      { key: "A", text: "提前根据bp想好角色、路线和打法", type: "J" },
      { key: "B", text: "到时候看角色和选点再随机应变", type: "P" },
    ],
  },
  {
    dimension: "J / P",
    text: "玩一局游戏时，你更习惯：",
    options: [
      { key: "A", text: "按计划推进，尽量少出意外", type: "J" },
      { key: "B", text: "边打边调，顺着局势变化走", type: "P" },
    ],
  },
  {
    dimension: "J / P",
    text: "如果你被监管追击，你更可能：",
    options: [
      { key: "A", text: "尽量按自己熟悉的路线和节奏溜", type: "J" },
      { key: "B", text: "看现场情况临时换点和博弈", type: "P" },
    ],
  },
  {
    dimension: "J / P",
    text: "到了大门战阶段，你通常更像：",
    options: [
      { key: "A", text: "提前判断谁开门、谁接应、谁压机", type: "J" },
      { key: "B", text: "先看现场，再灵活决定怎么收尾", type: "P" },
    ],
  },
];

const resultsMap = {
  INTJ: {
    character: "昆虫学者",
    description: "放弃浮华的表象，我选择重生。",
    keywords: ["冷静", "独立", "洞察", "策略感"],
    quote:
      "你偏向安静观察、独立思考，做事有自己的判断体系。你不会轻易被外界带着走，更擅长从复杂局势里找出自己的节奏。",
  },
  INTP: {
    character: "机械师",
    description: "摆动的机芯，就是钟表跳动的心脏。",
    keywords: ["理性", "聪明", "分析", "专注"],
    quote:
      "你理性、专注、喜欢自己琢磨问题。很多时候你并不急着表达，但往往能在关键时刻想出最有效的方法。",
  },
  INFJ: {
    character: "祭司",
    description: "门之钥永远通向真正的预言。",
    keywords: ["直觉", "神秘", "共情", "坚定"],
    quote:
      "你敏感而有洞察力，擅长捕捉别人忽略的情绪和变化。你看起来温和，其实内心很坚定，也很有自己的信念。",
  },
  INFP: {
    character: "玩具商",
    description: "这精巧的空中楼阁，原来是那么的不堪一击。",
    keywords: ["理想", "温柔", "想象力", "真诚"],
    quote:
      "你柔软、有想象力，也很重视内心的真实感受。你不喜欢被框住，更愿意按自己相信的方式去生活。",
  },
  ENTJ: {
    character: "勘探员",
    description: "父亲是矿工，儿子也会是矿工。",
    keywords: ["掌控", "果断", "行动", "判断力"],
    quote:
      "你目标感强，判断直接，遇事时很容易进入解决问题的状态。你不喜欢拖泥带水，也很会把握主动权。",
  },
  ENTP: {
    character: "杂技演员",
    description: "别担心，既然我们能在这里重逢，那至少证明我们都足够幸运。",
    keywords: ["灵活", "机敏", "创意", "破局"],
    quote:
      "你反应快、点子多，面对复杂局面时反而更兴奋。你擅长打破常规，也总能找到别人没想到的切入点。",
  },
  ENFJ: {
    character: "牛仔",
    description: "逆刃之鞭，护你前行。",
    keywords: ["感染力", "照顾", "引导", "责任感"],
    quote:
      "你很有感染力，也很愿意照顾别人。你在群体里常常像一个连接者，既能推进事情，也能顾及每个人的状态。",
  },
  ENFP: {
    character: "园丁",
    description: "那时候的溪水那么清澈，还倒映着你的影子。",
    keywords: ["活力", "亲和", "乐观", "生命力"],
    quote:
      "你鲜活、真诚、有亲近感，很容易让人放下防备。你不喜欢压抑和僵硬，更喜欢带着热情去生活。",
  },
  ISTJ: {
    character: "古董商",
    description: "萧门成风骨，当如凛凛霜前竹。",
    keywords: ["务实", "稳定", "规则感", "可靠"],
    quote:
      "你重视秩序和原则，做事稳妥而清晰。你不一定最张扬，但通常是最让人放心的那个。",
  },
  ISFJ: {
    character: "医生",
    description: "无论何适何遇，逢男或女，名人奴隶，余之唯一目的，为病家谋福。",
    keywords: ["照顾", "耐心", "温柔", "可靠"],
    quote:
      "你温和、耐心、责任感强，很容易习惯性地照顾别人。你表面柔和，其实内里很能扛。",
  },
  ISFP: {
    character: "画家",
    description:
      "平凡人呐，他们才不敬畏艺术呢，因为他们永远得不到它，表里不一，贪婪无厌，聒噪无用，根本没有人能与我讨论艺术的真谛。",
    keywords: ["感性", "审美", "自由", "表达"],
    quote:
      "你有自己的审美和感受方式，不喜欢被外界硬性定义。你敏感但不脆弱，更重视真实和表达。",
  },
  ISTP: {
    character: "击球手",
    description: "滚烫的巨浪，似乎在告诫我，不要再对任何人好脸色。",
    keywords: ["冷静", "直接", "实战感", "判断"],
    quote:
      "你冷静、干脆、擅长临场判断。面对问题时你通常不会慌，而是直接进入处理状态。",
  },
  ESTJ: {
    character: "律师",
    description: "就要结束了，这段漫长、苦闷的旅行 玛莎，地狱见。",
    keywords: ["执行", "秩序", "理性", "组织力"],
    quote:
      "你逻辑清楚，执行明确，对规则和秩序很敏感。你不喜欢效率低下，也不喜欢别人把事情搞乱。",
  },
  ESFJ: {
    character: "小女孩",
    description: "光越是纯粹的地方，阴影就越是深邃贪婪。",
    keywords: ["陪伴", "情感", "亲近", "共情"],
    quote:
      "你重视关系，也很在意人与人之间的情绪流动。你会让人觉得柔软、亲近、有陪伴感。",
  },
  ESFP: {
    character: "前锋",
    description: "生活很严酷，有时候你不得不暂时放弃自己最喜欢的东西。",
    keywords: ["冲劲", "热烈", "行动力", "现场感"],
    quote:
      "你有冲劲、有存在感，也很容易在现场成为焦点。你喜欢动起来，不喜欢长时间被束缚住。",
  },
  ESTP: {
    character: "慈善家",
    description: "人们愿意给予那些好人信赖，所以我正试图做一个好人。",
    keywords: ["机敏", "胆量", "现实", "速度感"],
    quote:
      "你现实、直接、反应快，往往更相信先行动再调整。你对环境变化很敏锐，也擅长当机立断。",
  },
};

let currentIndex = 0;
let scores = {};

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const loadingScreen = document.getElementById("loadingScreen");
const resultScreen = document.getElementById("resultScreen");

const specialScreenShenguang = document.getElementById(
  "specialScreen-shenguang",
);
const specialScreenKebi = document.getElementById("specialScreen-kebi");
const specialScreenXiaoqi = document.getElementById("specialScreen-xiaoqi");
const specialScreenZhupo = document.getElementById("specialScreen-zhupo");
const specialScreenWaiwai = document.getElementById("specialScreen-waiwai");
const specialScreenXiaoyang = document.getElementById("specialScreen-xiaoyang");
const specialScreenXiaojin = document.getElementById("specialScreen-xiaojin");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const copyBtn = document.getElementById("copyBtn");

const dimensionTag = document.getElementById("dimensionTag");
const counterText = document.getElementById("counterText");
const questionTitle = document.getElementById("questionTitle");
const optionsWrap = document.getElementById("optionsWrap");
const progressBar = document.getElementById("progressBar");

const easterEggBox = document.getElementById("easterEggBox");
const memberAnswer = document.getElementById("memberAnswer");
const memberSubmitBtn = document.getElementById("memberSubmitBtn");
const memberMessage = document.getElementById("memberMessage");

function resetScores() {
  scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
}

function showScreen(target) {
  [
    startScreen,
    quizScreen,
    loadingScreen,
    resultScreen,
    specialScreenShenguang,
    specialScreenKebi,
    specialScreenXiaoqi,
    specialScreenZhupo,
    specialScreenWaiwai,
    specialScreenXiaoyang,
    specialScreenXiaojin,
  ].forEach((screen) => {
    if (screen) screen.classList.remove("active");
  });

  if (target) {
    target.classList.add("active");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz() {
  currentIndex = 0;
  resetScores();
  if (memberAnswer) memberAnswer.value = "";
  if (memberMessage) memberMessage.textContent = "";
  if (easterEggBox) easterEggBox.classList.add("hidden");
  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentIndex];
  dimensionTag.textContent = `维度：${q.dimension}`;
  counterText.textContent = `第 ${currentIndex + 1} / ${questions.length} 题`;
  questionTitle.textContent = q.text;
  progressBar.style.width = `${(currentIndex / questions.length) * 100}%`;

  optionsWrap.innerHTML = "";
  q.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.innerHTML = `
      <div class="option-key">${option.key}</div>
      <div class="option-text">${option.text}</div>
    `;
    btn.addEventListener("click", () => handleAnswer(option.type));
    optionsWrap.appendChild(btn);
  });

  if (currentIndex === 15) {
    if (easterEggBox) easterEggBox.classList.remove("hidden");
    if (memberMessage) memberMessage.textContent = "";
    if (memberAnswer) memberAnswer.value = "";
  } else {
    if (easterEggBox) easterEggBox.classList.add("hidden");
  }
}

function handleAnswer(type) {
  scores[type] += 1;
  currentIndex += 1;

  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    progressBar.style.width = "100%";
    showLoadingAndResult();
  }
}

function buildMbti() {
  return [
    scores.E >= scores.I ? "E" : "I",
    scores.S >= scores.N ? "S" : "N",
    scores.T >= scores.F ? "T" : "F",
    scores.J >= scores.P ? "J" : "P",
  ].join("");
}

function calculatePercent(a, b) {
  const total = a + b;
  if (!total) return 50;
  return Math.round((a / total) * 100);
}

function showLoadingAndResult() {
  showScreen(loadingScreen);
  setTimeout(() => {
    renderResult();
    showScreen(resultScreen);
  }, 1300);
}

function renderResult() {
  const mbti = buildMbti();
  const result = resultsMap[mbti];

  document.getElementById("resultMbti").textContent = mbti;
  document.getElementById("resultCharacter").textContent = result.character;
  document.getElementById("resultDescription").textContent = result.description;
  document.getElementById("resultQuote").textContent = result.quote;

  const resultImage = document.getElementById("resultImage");
  if (resultImage) {
    resultImage.src = `${mbti}.png`;
    resultImage.alt = `${mbti} 对应角色图片`;
    resultImage.onerror = () => {
      resultImage.style.display = "none";
    };
    resultImage.style.display = "block";
  }

  const keywordsWrap = document.getElementById("keywordsWrap");
  keywordsWrap.innerHTML = "";
  result.keywords.forEach((word) => {
    const el = document.createElement("span");
    el.className = "keyword";
    el.textContent = word;
    keywordsWrap.appendChild(el);
  });

  const scoreList = document.getElementById("scoreList");
  scoreList.innerHTML = "";

  const bars = [
    {
      label: `E ${scores.E} / I ${scores.I}`,
      percent: calculatePercent(scores.E, scores.I),
    },
    {
      label: `S ${scores.S} / N ${scores.N}`,
      percent: calculatePercent(scores.S, scores.N),
    },
    {
      label: `T ${scores.T} / F ${scores.F}`,
      percent: calculatePercent(scores.T, scores.F),
    },
    {
      label: `J ${scores.J} / P ${scores.P}`,
      percent: calculatePercent(scores.J, scores.P),
    },
  ];

  bars.forEach((item) => {
    const wrapper = document.createElement("div");
    wrapper.className = "score-item";
    wrapper.innerHTML = `
      <label>${item.label}</label>
      <div class="meter"><span style="width:${item.percent}%"></span></div>
    `;
    scoreList.appendChild(wrapper);
  });

  if (copyBtn) {
    copyBtn.onclick = async () => {
      const text = `我测出来的结果是：${mbti}｜${result.character}\n${result.quote}\n快来测测你在第五人格里最像谁。`;
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "已复制";
        setTimeout(() => {
          copyBtn.textContent = "复制结果文案";
        }, 1500);
      } catch (err) {
        alert("复制失败，请手动复制。\n\n" + text);
      }
    };
  }
}

function handleMemberAnswer() {
  if (!memberAnswer || !memberMessage) return;

  const answer = memberAnswer.value.trim();

  if (answer === "神光") {
    showScreen(specialScreenShenguang);
  } else if (answer === "科比") {
    showScreen(specialScreenKebi);
  } else if (answer === "小七") {
    showScreen(specialScreenXiaoqi);
  } else if (answer === "猪婆") {
    showScreen(specialScreenZhupo);
  } else if (answer === "歪歪") {
    showScreen(specialScreenWaiwai);
  } else if (answer === "小阳") {
    showScreen(specialScreenXiaoyang);
  } else if (answer === "小槿") {
    showScreen(specialScreenXiaojin);
  } else {
    memberMessage.textContent = "并非喵喵喵成员！";
  }
}

if (startBtn) startBtn.addEventListener("click", startQuiz);
if (restartBtn) restartBtn.addEventListener("click", startQuiz);

if (memberSubmitBtn) {
  memberSubmitBtn.addEventListener("click", handleMemberAnswer);
}

if (memberAnswer) {
  memberAnswer.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      handleMemberAnswer();
    }
  });
}

document.querySelectorAll(".backHomeBtn").forEach((btn) => {
  btn.addEventListener("click", () => {
    showScreen(startScreen);
  });
});

document.querySelectorAll(".backQuestionBtn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentIndex = 15;
    showScreen(quizScreen);
    renderQuestion();
  });
});

resetScores();
