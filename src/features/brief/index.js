"use strict";

// =====================================================================
const STYLE_OPTIONS = [
  "真实体验 + 效果对比",
  "专业测评 + 成分解析",
  "情感故事 + 生活场景",
  "达人种草 + 开箱展示",
  "教程教学 + 使用展示",
  "剧情植入 + 产品推荐",
  "用户证言 + 口碑营销",
];

const BRIEF_TEMPLATES = {
  美妆护肤: {
    features: [
      "快速吸收，轻薄不粘腻",
      "持久保湿，肌肤水润24小时",
      "温和无刺激，适合敏感肌",
      "提亮肤色，改善暗沉",
    ],
    pains: [
      "肌肤暗沉无光泽",
      "干燥起皮、脱妆",
      "毛孔粗大、出油",
      "色素沉着、不均匀",
    ],
    audience: "18-35岁注重肌肤护理的女性，追求高效护肤",
    audienceOptions: [
      "18-35岁注重肌肤护理的女性，追求高效护肤",
      "18-25岁学生党，预算有限但注重护肤品质",
      "25-40岁职场女性，追求快速见效的抗老护肤",
      "30-45岁成熟女性，重点关注修护和抗衰",
      "20-30岁敏感肌人群，寻找温和安心的护肤品",
    ],
    tone: "温柔自信、科学专业",
    toneOptions: [
      "温柔自信、科学专业",
      "亲切真实、生活化叙事",
      "专业权威、数据驱动",
      "感性治愈、情绪共鸣",
      "幽默活泼、轻松种草",
    ],
    hooks: [
      "护肤精华居然可以这样用？",
      "你的皮肤暗沉，可能是因为…",
      "用了3个月，皮肤真的变白了？",
    ],
    hookOptions: [
      "护肤精华居然可以这样用？",
      "你的皮肤暗沉，可能是因为…",
      "用了3个月，皮肤真的变白了？",
      "敏感肌终于找到救星了！",
      "这个成分搭配绝了，皮肤科医生都推荐",
      "为什么网红都在用这款护肤品？",
      "测评了50款，这个才是真正有用的",
      "你还在花冤枉钱买大牌？试试这个",
    ],
  },
  服装配饰: {
    features: [
      "高品质面料，亲肤柔软",
      "精致做工，版型立体显瘦",
      "多场景百搭，穿搭利器",
      "时尚设计，引领潮流",
    ],
    pains: [
      "穿不出气质感",
      "找不到百搭单品",
      "网购服装踩雷频繁",
      "价格高品质低",
    ],
    audience: "20-35岁时尚敏感的都市白领女性",
    audienceOptions: [
      "20-35岁时尚敏感的都市白领女性",
      "18-25岁追求潮流的年轻女性",
      "25-40岁注重品质感的成熟女性",
      "学生党，追求时尚性价比",
      "30-45岁妈妈群体，兼顾时尚与舒适",
    ],
    tone: "时尚潮流、自信优雅",
    toneOptions: [
      "时尚潮流、自信优雅",
      "休闲随性、亲切自然",
      "精致品味、专业搭配",
      "活力阳光、年轻态表达",
      "知性优雅、气质先行",
    ],
    hooks: [
      "这件衣服让我上了热搜",
      "穿对衣服，气场大了三倍",
      "万能百搭单品，闭眼入！",
    ],
    hookOptions: [
      "这件衣服让我上了热搜",
      "穿对衣服，气场大了三倍",
      "万能百搭单品，闭眼入！",
      "显瘦神器！穿上直接瘦10斤",
      "这条裙子我反复回购了5次",
      "同事问我去哪买的，笑而不答",
      "穿了它才明白什么叫气质",
      "花200元穿出了2000元的感觉",
    ],
  },
  食品饮料: {
    features: [
      "天然原料，无添加防腐剂",
      "营养丰富，健康美味",
      "方便快捷，随时享用",
      "独特口感，回味无穷",
    ],
    pains: [
      "市售零食不健康",
      "工作忙没时间做饭",
      "营养补充不够全面",
      "口味单调，提不起食欲",
    ],
    audience: "25-40岁注重健康饮食的都市人群",
    audienceOptions: [
      "25-40岁注重健康饮食的都市人群",
      "18-30岁注重营养但爱吃零食的年轻人",
      "健身减脂人群，追求低卡高蛋白",
      "宝妈群体，注重家庭健康饮食",
      "老人和小孩都适合的全家健康食品",
    ],
    tone: "温暖亲切、健康生活",
    toneOptions: [
      "温暖亲切、健康生活",
      "活力阳光、美食分享",
      "专业营养、科普教育",
      "情感温馨、家庭场景",
      "幽默轻松、美食测评",
    ],
    hooks: ["这个零食吃了还想吃！", "减肥期间也能安心吃", "全家老小都爱的口味"],
    hookOptions: [
      "这个零食吃了还想吃！",
      "减肥期间也能安心吃",
      "全家老小都爱的口味",
      "健身党的新宠，口感还这么好？",
      "这款零食的配料表太干净了",
      "吃货必看！这个味道真的绝了",
      "营养师推荐的，真的健康又好吃",
      "囤了100包，怕断货！",
    ],
  },
  数码电器: {
    features: [
      "高性能处理器，流畅运行",
      "超长续航，全天陪伴",
      "智能互联，一体化体验",
      "简洁设计，轻薄便携",
    ],
    pains: [
      "电池不耐用，随时焦虑",
      "卡顿发热，影响效率",
      "功能复杂，上手困难",
      "价格虚高，性价比低",
    ],
    audience: "20-40岁科技爱好者、商务人士",
    audienceOptions: [
      "20-40岁科技爱好者、商务人士",
      "18-28岁追求性价比的学生和年轻人",
      "30-50岁商务人士，注重效率和品质",
      "游戏玩家，追求极致性能体验",
      "数码小白，需要简单易上手的设备",
    ],
    tone: "专业理性、高效科技",
    toneOptions: [
      "专业理性、高效科技",
      "真实测评、客观中立",
      "极客精神、深度拆解",
      "幽默风趣、科技科普",
      "商务精英、品质生活",
    ],
    hooks: [
      "这款手机让我卸载了充电宝",
      "续航真的到了18小时！",
      "同价位性能最强的选择",
    ],
    hookOptions: [
      "这款手机让我卸载了充电宝",
      "续航真的到了18小时！",
      "同价位性能最强的选择",
      "测评了20款，这个才是王者",
      "打游戏不发热？真的假的？",
      "买之前对比了一个月，值了",
      "这个配置卖这个价格太良心了",
      "用了一年还是第一款手机的感觉",
    ],
  },
  家居日用: {
    features: [
      "优质材料，经久耐用",
      "人性化设计，使用方便",
      "美观大方，提升颜值",
      "性价比超高，值得购买",
    ],
    pains: [
      "家居收纳混乱",
      "产品用不了多久就坏",
      "设计丑陋，影响心情",
      "品质不稳定",
    ],
    audience: "25-45岁注重生活品质的家庭用户",
    audienceOptions: [
      "25-45岁注重生活品质的家庭用户",
      "新婚或新家装修的年轻夫妇",
      "追求精致生活的单身都市白领",
      "有孩子的家庭，注重安全和实用",
      "租房族，追求高颜值低价格的家居",
    ],
    tone: "温馨实用、品质生活",
    toneOptions: [
      "温馨实用、品质生活",
      "家居达人、生活美学",
      "实用测评、干货分享",
      "温馨家庭、情感共鸣",
      "极简主义、品质升级",
    ],
    hooks: [
      "家里乱成这样，直到买了它",
      "这个神器一上架就断货！",
      "买了不用绝对后悔",
    ],
    hookOptions: [
      "家里乱成这样，直到买了它",
      "这个神器一上架就断货！",
      "买了不用绝对后悔",
      "家的颜值提升了，心情都好了",
      "租房党也值得拥有精致生活",
      "用了才知道之前的都是凑合",
      "这个解决了我最头疼的收纳问题",
      "强迫症必备！整洁到强迫症发作",
    ],
  },
  运动户外: {
    features: [
      "专业运动材料，吸湿排汗",
      "符合人体工学设计，舒适贴合",
      "多功能适配，多场景使用",
      "耐用抗磨，经得住高强度运动",
    ],
    pains: [
      "运动装备不专业影响发挥",
      "运动后湿黏不舒适",
      "装备太重，增加负担",
      "普通装备容易损坏",
    ],
    audience: "20-40岁运动爱好者，注重运动表现",
    audienceOptions: [
      "20-40岁运动爱好者，注重运动表现",
      "健身房常客，追求专业训练装备",
      "户外爱好者，注重功能性和耐久性",
      "运动新手，需要入门级专业装备",
      "职业运动员或运动达人",
    ],
    tone: "活力激情、专业运动",
    toneOptions: [
      "活力激情、专业运动",
      "专业权威、运动科学",
      "励志正能量、突破自我",
      "轻松活泼、全民健身",
      "极限挑战、征服自我",
    ],
    hooks: [
      "跑步配速提升了30秒！",
      "这装备让我爱上了健身",
      "专业运动员都在用的装备",
    ],
    hookOptions: [
      "跑步配速提升了30秒！",
      "这装备让我爱上了健身",
      "专业运动员都在用的装备",
      "穿上它，运动状态不一样了",
      "健身一年，这个是最值的投资",
      "运动小白的救星！入门必备",
      "教练推荐的，真的有效果",
      "这个装备让我多跑了5公里",
    ],
  },
  母婴用品: {
    features: [
      "安全认证材料，无毒无害",
      "符合宝宝成长发育需求",
      "易清洗易消毒，卫生放心",
      "贴心设计，家长省心好用",
    ],
    pains: [
      "担心产品安全问题",
      "宝宝用品选择困难",
      "清洗消毒麻烦",
      "不知道哪款适合宝宝年龄段",
    ],
    audience: "25-35岁新手父母，特别是宝妈",
    audienceOptions: [
      "25-35岁新手父母，特别是宝妈",
      "备孕和孕期准妈妈，提前了解母婴用品",
      "有0-3岁宝宝的家庭，刚需购买",
      "有3-6岁孩子的家庭，注重教育和成长",
      "二胎或多孩家庭，需要高性价比产品",
    ],
    tone: "温柔关怀、专业育儿",
    toneOptions: [
      "温柔关怀、专业育儿",
      "真实妈妈分享、亲身体验",
      "专业儿科推荐、科学育儿",
      "轻松幽默、宝宝日常",
      "感性温馨、亲子情感",
    ],
    hooks: [
      "终于找到了让宝宝安心睡觉的方法！",
      "宝妈必看！这个让带娃轻松10倍",
      "儿科医生推荐的母婴产品",
    ],
    hookOptions: [
      "终于找到了让宝宝安心睡觉的方法！",
      "宝妈必看！这个让带娃轻松10倍",
      "儿科医生推荐的母婴产品",
      "宝宝第一次用就爱上了！",
      "这个成分表太干净了，放心用",
      "月嫂阿姨都在推荐的好物",
      "新手爸妈必备清单，少走弯路",
      "宝宝大哭原来是这个原因",
    ],
  },
  default: {
    features: [
      "品质卓越，口碑保障",
      "性价比超高，物超所值",
      "功能强大，使用便捷",
      "用户好评如潮",
    ],
    pains: [
      "找不到性价比高的产品",
      "产品质量参差不齐",
      "购买体验不够好",
      "不确定是否适合自己",
    ],
    audience: "18-45岁广泛用户群体",
    audienceOptions: [
      "18-45岁广泛用户群体",
      "18-30岁年轻消费者，注重性价比",
      "30-50岁成熟消费者，注重品质",
      "追求生活品质的中高消费人群",
      "实用主义者，关注功能性价值",
    ],
    tone: "真实可信、价值驱动",
    toneOptions: [
      "真实可信、价值驱动",
      "专业测评、客观中立",
      "亲切分享、种草推荐",
      "幽默活泼、轻松有趣",
      "感性共鸣、情感连接",
    ],
    hooks: [
      "这个产品改变了我的生活",
      "同价位最值得买的选择",
      "买了就回不去了！",
    ],
    hookOptions: [
      "这个产品改变了我的生活",
      "同价位最值得买的选择",
      "买了就回不去了！",
      "用了才知道以前有多将就",
      "这个真的可以闭眼入！",
      "测评了很多款，这个是最好的",
      "性价比炸裂，不买真的亏了",
      "朋友看到都问我在哪买的",
    ],
  },
};

function generateBrief() {
  const ws = getWs();
  const vp = getVp();
  if (!ws || !vp) return;
  const tpl = BRIEF_TEMPLATES[ws.category] || BRIEF_TEMPLATES.default;
  document.getElementById("brief-empty").classList.add("hidden");
  document.getElementById("brief-card").classList.add("hidden");
  const genEl = document.getElementById("brief-gen");
  genEl.classList.remove("hidden");
  const steps = [
    "正在分析上传的素材…",
    "提取商品核心特征…",
    "分析目标用户痛点…",
    "构建营销传播框架…",
    "生成钩子文案…",
    "整理 Brief 内容…",
  ];
  let step = 0;
  const progBar = document.getElementById("brief-prog");
  const stepEl = document.getElementById("brief-gen-step");
  const taskId = addTask("brief", `生成商品 Brief · ${ws.productName}`);
  const interval = setInterval(() => {
    step++;
    const pct = Math.min(Math.round((step / steps.length) * 100), 95);
    progBar.style.width = pct + "%";
    if (steps[step]) stepEl.textContent = steps[step];
    updateTaskProgress(taskId, pct);
    if (step >= steps.length) {
      clearInterval(interval);
      setTimeout(() => {
        progBar.style.width = "100%";
        updateTaskProgress(taskId, 100);
        completeTask(taskId);
        const brief = buildBrief(ws, tpl);
        vp.brief = brief;
        saveState();
        genEl.classList.add("hidden");
        showBriefCard(brief);
        updateNavBadges();
      }, 400);
    }
  }, 600);
}

function buildBrief(ws, tpl) {
  return {
    productName: ws.productName,
    category: ws.category,
    platform: ws.platform,
    features: tpl.features,
    pains: tpl.pains,
    audience: tpl.audience,
    tone: tpl.tone,
    hooks: tpl.hooks,
    duration: "15秒",
    style: "真实体验 + 效果对比",
    cta: `立即购买${ws.productName}，限时优惠！`,
  };
}

function showBriefCard(brief) {
  const card = document.getElementById("brief-card");
  card.classList.remove("hidden");
  document.getElementById("brief-body").innerHTML = `
    <div class="brief-section">
      <div class="brief-section-label">基本信息</div>
      <div class="brief-grid-2">
        <div class="brief-field"><span class="brief-field-name">商品名称</span><span class="brief-field-val">${esc(brief.productName)}</span></div>
        <div class="brief-field"><span class="brief-field-name">商品类目</span><span class="brief-field-val">${esc(brief.category)}</span></div>
        <div class="brief-field"><span class="brief-field-name">推广平台</span><span class="brief-field-val">${esc(brief.platform)}</span></div>
        <div class="brief-field"><span class="brief-field-name">视频时长</span><span class="brief-field-val">${brief.duration}</span></div>
        <div class="brief-field"><span class="brief-field-name">内容风格</span><span class="brief-field-val">${brief.style}</span></div>
        <div class="brief-field"><span class="brief-field-name">内容基调</span><span class="brief-field-val">${esc(brief.tone)}</span></div>
      </div>
    </div>
    <div class="brief-section">
      <div class="brief-section-label">核心卖点</div>
      <div class="brief-chips">${brief.features.map((f) => `<span class="brief-chip">${esc(f)}</span>`).join("")}</div>
    </div>
    <div class="brief-section">
      <div class="brief-section-label">用户痛点</div>
      <div class="brief-chips">${brief.pains.map((p) => `<span class="brief-chip accent">${esc(p)}</span>`).join("")}</div>
    </div>
    <div class="brief-section">
      <div class="brief-section-label">目标用户</div>
      <div class="brief-field-val">${esc(brief.audience)}</div>
    </div>
    <div class="brief-section">
      <div class="brief-section-label">开场钩子（参考）</div>
      <div class="brief-hooks">${brief.hooks.map((h) => `<div class="brief-hook">${esc(h)}</div>`).join("")}</div>
    </div>
    <div class="brief-section">
      <div class="brief-section-label">Call to Action</div>
      <div class="brief-chips"><span class="brief-chip success">${esc(brief.cta)}</span></div>
    </div>`;
}

// =====================================================================
// BRIEF EDIT
// =====================================================================
function syncBriefButtons() {
  const editing = briefEditMode;
  document
    .getElementById("btn-edit-brief")
    ?.classList.toggle("hidden", editing);
  document
    .getElementById("btn-regen-brief")
    ?.classList.toggle("hidden", editing);
  document
    .getElementById("btn-brief-save")
    ?.classList.toggle("hidden", !editing);
  document
    .getElementById("btn-brief-cancel")
    ?.classList.toggle("hidden", !editing);
  const pill = document.getElementById("brief-tag-pill");
  if (pill)
    pill.textContent = editing ? "✏️  编辑 Brief" : "AI 生成 · 商品Brief";
}

function toggleBriefEdit() {
  briefEditMode = true;
  syncBriefButtons();
  const vp = getVp();
  if (!vp?.brief) return;
  document.getElementById("brief-body").innerHTML = renderBriefEditForm(
    vp.brief,
  );
}

function cancelBriefEdit() {
  briefEditMode = false;
  syncBriefButtons();
  const vp = getVp();
  if (vp?.brief) showBriefCard(vp.brief);
}

function saveBriefEdits() {
  const vp = getVp();
  if (!vp?.brief) return;
  const g = (id) => document.getElementById(id)?.value.trim();
  const collectList = (cls) =>
    Array.from(document.querySelectorAll("." + cls))
      .map((el) => el.value.trim())
      .filter(Boolean);
  vp.brief.productName = g("be-productName") || vp.brief.productName;
  vp.brief.duration = g("be-duration") || vp.brief.duration;
  vp.brief.style = g("be-style") || vp.brief.style;
  vp.brief.tone = g("be-tone") || vp.brief.tone;
  vp.brief.audience = g("be-audience") || vp.brief.audience;
  vp.brief.cta = g("be-cta") || vp.brief.cta;
  vp.brief.features = collectList("be-feature-input");
  vp.brief.pains = collectList("be-pain-input");
  vp.brief.hooks = collectList("be-hook-input");
  saveState();
  cancelBriefEdit();
}

function renderBriefEditForm(brief) {
  const ws = getWs();
  const tpl = BRIEF_TEMPLATES[ws?.category] || BRIEF_TEMPLATES.default;

  const makeSelect = (id, options, currentVal) => {
    const all = options.includes(currentVal)
      ? options
      : [currentVal, ...options];
    return `<select id="${id}">${all
      .map(
        (o) =>
          `<option value="${esc(o)}"${o === currentVal ? " selected" : ""}>${esc(o)}</option>`,
      )
      .join("")}</select>`;
  };

  const listHtml = (items, cls, ph) =>
    items
      .map(
        (v) => `
    <div class="be-list-item">
      <input type="text" class="${cls}" value="${esc(v)}">
      <button class="be-del-btn" onclick="this.closest('.be-list-item').remove()">×</button>
    </div>`,
      )
      .join("");

  // Suggest hooks not already in the list
  const usedHooks = new Set(brief.hooks);
  const suggestHooks = (tpl.hookOptions || tpl.hooks).filter(
    (h) => !usedHooks.has(h),
  );

  return `<div class="brief-edit-form">
    <div class="brief-section">
      <div class="brief-section-label">基本信息</div>
      <div class="brief-grid-2">
        <div class="fg"><label>商品名称</label><input type="text" id="be-productName" value="${esc(brief.productName)}"></div>
        <div class="fg"><label>视频时长</label>
          <select id="be-duration">${["15秒", "30秒", "60秒", "90秒"]
            .map(
              (d) =>
                `<option${brief.duration === d ? " selected" : ""}>${d}</option>`,
            )
            .join("")}
          </select>
        </div>
        <div class="fg">
          <label>内容风格 <span class="label-hint">AI 推荐</span></label>
          ${makeSelect("be-style", STYLE_OPTIONS, brief.style)}
        </div>
        <div class="fg">
          <label>内容基调 <span class="label-hint">AI 推荐 · 按类目</span></label>
          ${makeSelect("be-tone", tpl.toneOptions, brief.tone)}
        </div>
      </div>
    </div>
    <div class="brief-section">
      <div class="brief-section-label">目标用户 <span class="label-hint">AI 推荐 · 按类目</span></div>
      ${makeSelect("be-audience", tpl.audienceOptions, brief.audience)}
    </div>
    <div class="brief-section">
      <div class="brief-section-label">核心卖点</div>
      <div class="be-list" id="be-features-list">${listHtml(brief.features, "be-feature-input", "输入卖点…")}</div>
      <button class="be-add-btn" onclick="addBeListItem('be-features-list','be-feature-input','输入卖点…')">＋ 添加卖点</button>
    </div>
    <div class="brief-section">
      <div class="brief-section-label">用户痛点</div>
      <div class="be-list" id="be-pains-list">${listHtml(brief.pains, "be-pain-input", "输入痛点…")}</div>
      <button class="be-add-btn" onclick="addBeListItem('be-pains-list','be-pain-input','输入痛点…')">＋ 添加痛点</button>
    </div>
    <div class="brief-section">
      <div class="brief-section-label">开场钩子</div>
      <div class="be-list" id="be-hooks-list">${listHtml(brief.hooks, "be-hook-input", "输入钩子文案…")}</div>
      <button class="be-add-btn" onclick="addBeListItem('be-hooks-list','be-hook-input','输入钩子文案…')">＋ 手动添加</button>
      ${
        suggestHooks.length > 0
          ? `
      <div class="be-suggest-block">
        <div class="be-suggest-label">AI 推荐钩子 <span class="label-hint">点击添加</span></div>
        <div class="be-suggestions">${suggestHooks
          .map(
            (h) =>
              `<span class="be-suggestion" onclick="addSuggestedHook(this,'${esc(h)}')">${esc(h)}</span>`,
          )
          .join("")}</div>
      </div>`
          : ""
      }
    </div>
    <div class="brief-section">
      <div class="brief-section-label">Call to Action</div>
      <input type="text" id="be-cta" value="${esc(brief.cta)}">
    </div>
  </div>`;
}

function addSuggestedHook(el, text) {
  const list = document.getElementById("be-hooks-list");
  if (!list) return;
  const div = document.createElement("div");
  div.className = "be-list-item";
  div.innerHTML = `<input type="text" class="be-hook-input" value="${esc(text)}"><button class="be-del-btn" onclick="this.closest('.be-list-item').remove()">×</button>`;
  list.appendChild(div);
  el.classList.add("be-suggestion-used");
  el.onclick = null;
}

function addBeListItem(listId, inputClass, placeholder) {
  const list = document.getElementById(listId);
  if (!list) return;
  const div = document.createElement("div");
  div.className = "be-list-item";
  div.innerHTML = `<input type="text" class="${inputClass}" placeholder="${placeholder}"><button class="be-del-btn" onclick="this.closest('.be-list-item').remove()">×</button>`;
  list.appendChild(div);
  div.querySelector("input").focus();
}

function renderBrief() {
  const vp = getVp();
  briefEditMode = false;
  syncBriefButtons();
  document
    .getElementById("brief-empty")
    .classList.toggle("hidden", !!vp?.brief);
  document.getElementById("brief-gen").classList.add("hidden");
  const card = document.getElementById("brief-card");
  if (vp?.brief) {
    card.classList.remove("hidden");
    showBriefCard(vp.brief);
  } else card.classList.add("hidden");
}
