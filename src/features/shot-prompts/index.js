"use strict";

// =====================================================================
// SHOT PROMPTS
// =====================================================================
const SHOT_TYPES = [
  { type: "hook", label: "开场钩子", emoji: "⚡" },
  { type: "pain", label: "痛点展示", emoji: "😣" },
  { type: "product", label: "产品亮相", emoji: "✨" },
  { type: "demo", label: "功能演示", emoji: "🔍" },
  { type: "proof", label: "效果展示", emoji: "🎯" },
  { type: "social", label: "用户好评", emoji: "⭐" },
  { type: "offer", label: "限时优惠", emoji: "🔥" },
  { type: "cta", label: "行动号召", emoji: "🛒" },
];

const SHOT_TEMPLATES = {
  hook: (ws) => ({
    title: "开场吸睛钩子",
    script: `你知道吗？90%的人都在用错误的方式使用${ws.productName}！今天我来告诉你正确的用法。`,
    description: "3秒内抓住观众注意力，引发好奇心，制造悬念",
    prompt: `Close-up extreme macro shot, ${ws.productName} product, dramatic lighting, dark moody background, purple and blue gradient, bokeh effect, cinematic quality, 9:16 vertical`,
  }),
  pain: (ws) => ({
    title: "用户痛点共鸣",
    script: `每天精心护肤，但${ws.category}问题依然存在？效果不明显？你是不是也有这样的困扰？`,
    description: "展示用户使用前的痛苦状态，引发情感共鸣",
    prompt: `Moody dramatic portrait showing skin concern, soft lighting, emotional expression, warm tones, product problem visualization, cinematic 9:16`,
  }),
  product: (ws) => ({
    title: "产品精彩亮相",
    script: `今天主角来了！${ws.productName}——专为解决你的${ws.category}烦恼而生。`,
    description: "产品英雄镜头，突出包装设计和品质感",
    prompt: `Hero product shot, ${ws.productName}, premium packaging, studio lighting, white and gold tones, luxury feel, sharp detail, 9:16 vertical format`,
  }),
  demo: (ws) => ({
    title: "核心功能演示",
    script: `看！敷上之后你能感受到……就是这种感觉！成分直达肌底，快速起效。`,
    description: "特写演示产品核心功能，展示质地/效果",
    prompt: `Product application close-up macro, skin texture, absorption demonstration, clean hands, soft natural lighting, beauty photography, 9:16`,
  }),
  proof: (ws) => ({
    title: "使用效果对比",
    script: `使用前vs使用后——就是这么明显！坚持用了28天，差别你们自己看！`,
    description: "前后对比效果展示，增强产品可信度",
    prompt: `Before and after comparison split screen, skin improvement visualization, natural lighting, clean aesthetic, result-focused composition, 9:16`,
  }),
  social: (ws) => ({
    title: "用户真实好评",
    script: `已经有超过10万用户在用了！来看看她们怎么说——`,
    description: "展示真实用户评价截图或口播，建立社会认同",
    prompt: `Social proof testimonial visual, star ratings, user review aesthetic, warm tones, trust elements, mobile screenshot style, 9:16`,
  }),
  offer: (ws) => ({
    title: "限时优惠展示",
    script: `现在下单！原价199，限时特价只要99！仅剩最后200份，先到先得！`,
    description: "强调价格优势和紧迫感，促进转化",
    prompt: `Sale promotion visual, price tag highlight, urgent red and gold colors, discount badge, countdown feel, promotional poster aesthetic, 9:16`,
  }),
  cta: (ws) => ({
    title: "行动号召结尾",
    script: `心动不如行动！点击下方购物车，现在下单享受专属优惠！记得关注我！`,
    description: "明确行动指引，引导下单和关注",
    prompt: `Call to action shot, shopping cart icon, product packaging with purchase button, bright energetic colors, conversion-focused, 9:16`,
  }),
};

function generatePrompts() {
  const ws = getWs();
  const vp = getVp();
  if (!ws || !vp || !vp.brief) {
    alert("请先生成商品 Brief");
    return;
  }
  const numShots = parseInt(document.getElementById("cfg-shots").value) || 6;
  const duration = parseInt(document.getElementById("cfg-dur").value) || 30;
  const style = document.getElementById("cfg-style").value;
  const audience = document.getElementById("cfg-aud").value;
  document.getElementById("prompts-empty").classList.add("hidden");
  document.getElementById("shots-list").classList.add("hidden");
  const genEl = document.getElementById("prompts-gen");
  genEl.classList.remove("hidden");
  const genSteps = [
    "分析商品卖点…",
    "规划视频叙事结构…",
    "生成分镜脚本…",
    "优化提示词…",
    "完成！",
  ];
  let step = 0;
  const progBar = document.getElementById("prompts-prog");
  const stepEl = document.getElementById("prompts-gen-step");
  const taskId = addTask("prompts", `生成分镜提示词 · ${numShots} 个分镜`);
  const interval = setInterval(() => {
    step++;
    progBar.style.width =
      Math.min(Math.round((step / genSteps.length) * 100), 95) + "%";
    if (genSteps[step]) stepEl.textContent = genSteps[step];
    updateTaskProgress(taskId, Math.round((step / genSteps.length) * 100));
    if (step >= genSteps.length) {
      clearInterval(interval);
      setTimeout(() => {
        completeTask(taskId);
        const shots = buildShots(ws, numShots, duration, style, audience);
        vp.shots = shots;
        saveState();
        genEl.classList.add("hidden");
        renderShotsList(shots);
        document.getElementById("shots-list").classList.remove("hidden");
        updateNavBadges();
      }, 400);
    }
  }, 500);
}

function buildShots(ws, num, duration, style, audience) {
  const types = ["hook", "pain", "product", "demo", "proof", "cta"];
  if (num >= 7) types.splice(5, 0, "social");
  if (num >= 8) types.splice(5, 0, "offer");
  const selected = types.slice(0, num);
  const secDur = Math.floor(duration / num);
  return selected.map((type, i) => {
    const tpl = SHOT_TEMPLATES[type](ws);
    const typeInfo = SHOT_TYPES.find((t) => t.type === type);
    return {
      id: uid(),
      order: i + 1,
      type,
      typeLabel: typeInfo?.label || type,
      typeEmoji: typeInfo?.emoji || "🎬",
      title: tpl.title,
      script: tpl.script,
      description: tpl.description,
      imagePrompt: tpl.prompt + `, ${style} style, targeting ${audience}`,
      imageStatus: "idle",
      imageDataUrl: null,
      videoStatus: "idle",
      videoProgress: 0,
      videoDataUrl: null,
      duration: secDur,
    };
  });
}

function renderPrompts() {
  const vp = getVp();
  const hasShots = vp?.shots?.length > 0;
  document.getElementById("prompts-empty").classList.toggle("hidden", hasShots);
  document.getElementById("prompts-gen").classList.add("hidden");
  const list = document.getElementById("shots-list");
  if (hasShots) {
    list.classList.remove("hidden");
    renderShotsList(vp.shots);
  } else list.classList.add("hidden");
}

function renderShotsList(shots) {
  document.getElementById("shots-list").innerHTML = shots
    .map(
      (s) => `
    <div class="shot-card">
      <div class="shot-num">${s.order}</div>
      <div class="shot-content">
        <div class="shot-head">
          <span class="shot-title">${esc(s.title)}</span>
          <span class="shot-type-tag">${s.typeEmoji} ${esc(s.typeLabel)}</span>
          <span class="shot-dur">${s.duration}秒</span>
        </div>
        <div class="shot-script">${esc(s.script)}</div>
        <div class="shot-prompt-block">
          <div class="shot-prompt-label">图像提示词</div>
          <div class="shot-prompt-text">${esc(s.imagePrompt)}</div>
        </div>
      </div>
    </div>`,
    )
    .join("");
}
