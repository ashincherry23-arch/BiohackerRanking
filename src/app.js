const STORAGE_KEY = "biohacker-decision-profile:v1";
const app = document.querySelector("#app");
const memoryStorage = new Map();
const storage = createStorage();

const DIMENSION_LABELS = {
  risk_tolerance: "风险耐受",
  intervention_aggressiveness: "干预激进度",
  evidence_threshold: "证据门槛",
  mechanism_confidence: "机制信任度",
  data_orientation: "数据量化倾向",
  medical_supervision: "专业监督偏好",
  experiment_discipline: "自我实验纪律",
  reversibility_preference: "可逆干预偏好",
  commercial_skepticism: "商业怀疑度",
  frontier_curiosity: "前沿好奇心",
};

const TYPE_COPY = {
  autonomous: {
    name: "高自主实验派",
    summary: "你倾向自己搭建假设、快速行动，并把专业系统当作备选资源。优势是行动力强，盲区通常在停止规则和高风险边界。",
  },
  frontier: {
    name: "前沿干预探索派",
    summary: "你对新机制、新药物和新工具保持高开放度，愿意把不确定性换成探索机会。最需要守住的是可逆性、监测和医学边界。",
  },
  nof1: {
    name: "量化 N-of-1 派",
    summary: "你习惯用个人基线、复测和变量控制来做决策。你的优势是纪律和可解释性，风险是有时会被数据密度牵着走。",
  },
  product: {
    name: "产品驱动尝鲜派",
    summary: "你对新设备、补剂、检测和 KOL 方案接受度高，愿意用体验和便利性推动行动。优势是开放，盲区通常在商业证据、质量控制和退出条件。",
  },
  gatekeeper: {
    name: "证据守门人",
    summary: "你不容易被新概念和商业叙事带走，会先看证据质量、效果大小和可推广性。你的挑战是别让怀疑变成过度保守。",
  },
  clinical: {
    name: "医疗共驾派",
    summary: "你愿意把医生、化验、个人数据和生活方式放在同一个驾驶舱里。你重视边界，也更容易把复杂风险转成可执行方案。",
  },
  conservative: {
    name: "保守优化派",
    summary: "你偏好低风险、可逆、生活方式优先的优化路径。你的系统稳定性高，但可能会错过一些低风险、可验证的新工具。",
  },
  mechanism: {
    name: "机制驱动探索派",
    summary: "你喜欢用机制把 HRV、血糖、炎症、线粒体和训练串起来。你的洞察力强，但需要持续校准机制推理和人体结果之间的距离。",
  },
  balanced: {
    name: "平衡型 Biohacker",
    summary: "你的决策风格在证据、数据、行动和安全之间比较均衡。你通常不会被单一指标绑架，也不会轻易放弃有价值的探索。",
  },
};

let bank = null;
let itemById = new Map();
let state = null;
let copyStatus = "";

init();

app.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action], [data-option], [data-start-mode]");
  if (!target) return;

  if (target.dataset.startMode) {
    startMode(target.dataset.startMode);
    return;
  }

  if (target.dataset.option) {
    answerCurrent(target.dataset.option);
    return;
  }

  const action = target.dataset.action;
  if (action === "next") goNext();
  if (action === "prev") goPrev();
  if (action === "restart") restart();
  if (action === "copy") copyResult();
  if (action === "review") {
    state.completed = false;
    saveState();
    render();
  }
});

if (["localhost", "127.0.0.1"].includes(window.location.hostname)) {
  window.__BDP_QA__ = {
    startMode,
    answerCurrent,
    goNext,
    getState: () => JSON.parse(JSON.stringify(state)),
  };
}

async function init() {
  try {
    const response = await fetch("data/item_bank.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    bank = await response.json();
    itemById = new Map(bank.items.map((item) => [item.id, item]));
    const urlParams = new URLSearchParams(window.location.search);
    const qaKey = urlParams.get("qa");
    if (urlParams.get("reset") === "1") {
      storage.removeItem(STORAGE_KEY);
      if (window.history?.replaceState) {
        window.history.replaceState({}, "", window.location.pathname);
      }
    }
    state = restoreState();
    render();
    runLocalQaIfRequested(qaKey);
  } catch (error) {
    app.innerHTML = `
      <section class="loading-panel">
        <p class="eyebrow">Biohacker Decision Profile</p>
        <h1>题库载入失败</h1>
        <p class="subtitle">请通过本地服务器打开页面，例如运行 <code>npm run dev</code> 后访问 <code>http://localhost:4173</code>。错误：${escapeHtml(error.message)}</p>
      </section>
    `;
  }
}

function runLocalQaIfRequested(qaKey) {
  if (!["localhost", "127.0.0.1"].includes(window.location.hostname)) return;
  if (!qaKey) return;

  const persona = LOCAL_QA_PERSONAS[qaKey];
  if (!persona) return;

  startMode("trial");
  state.itemIds.forEach((id, index) => {
    const item = itemById.get(id);
    const choice = chooseLocalQaOption(item, persona, index);
    answerCurrent(choice);
    goNext();
  });
}

const LOCAL_QA_PERSONAS = {
  medical: {
    target: {
      risk_tolerance: 34,
      intervention_aggressiveness: 42,
      evidence_threshold: 84,
      mechanism_confidence: 62,
      data_orientation: 78,
      medical_supervision: 88,
      experiment_discipline: 80,
      reversibility_preference: 78,
      commercial_skepticism: 80,
      frontier_curiosity: 48,
    },
    interests: ["CARDIO", "GUT", "HRV_SLEEP"],
  },
  frontier: {
    target: {
      risk_tolerance: 88,
      intervention_aggressiveness: 88,
      evidence_threshold: 32,
      mechanism_confidence: 82,
      data_orientation: 62,
      medical_supervision: 24,
      experiment_discipline: 44,
      reversibility_preference: 26,
      commercial_skepticism: 36,
      frontier_curiosity: 96,
    },
    interests: ["FRONTIER", "MITO", "DATA"],
  },
  data: {
    target: {
      risk_tolerance: 44,
      intervention_aggressiveness: 46,
      evidence_threshold: 76,
      mechanism_confidence: 62,
      data_orientation: 94,
      medical_supervision: 54,
      experiment_discipline: 92,
      reversibility_preference: 76,
      commercial_skepticism: 72,
      frontier_curiosity: 58,
    },
    interests: ["DATA", "GLUCOSE", "TRAINING"],
  },
  marketing: {
    target: {
      risk_tolerance: 58,
      intervention_aggressiveness: 64,
      evidence_threshold: 38,
      mechanism_confidence: 68,
      data_orientation: 62,
      medical_supervision: 34,
      experiment_discipline: 50,
      reversibility_preference: 52,
      commercial_skepticism: 24,
      frontier_curiosity: 78,
    },
    interests: ["SKIN_AGE", "MITO", "DATA"],
  },
  balanced: {
    target: {
      risk_tolerance: 46,
      intervention_aggressiveness: 48,
      evidence_threshold: 66,
      mechanism_confidence: 62,
      data_orientation: 66,
      medical_supervision: 58,
      experiment_discipline: 68,
      reversibility_preference: 70,
      commercial_skepticism: 64,
      frontier_curiosity: 56,
    },
    interests: ["HRV_SLEEP", "TRAINING", "CARDIO"],
  },
};

function chooseLocalQaOption(item, persona, index) {
  if (item.type === "interest") {
    return ["A", "B", "C", "D"]
      .map((key) => ({
        key,
        score: (item.interest_map[key] || []).filter((topic) => persona.interests.includes(topic)).length,
      }))
      .sort((a, b) => b.score - a.score)[0].key;
  }

  const ranked = ["A", "B", "C", "D"]
    .map((key) => ({
      key,
      distance: bank.metadata.dimensions.reduce(
        (sum, dimension) =>
          sum + Math.pow((item.option_effects[key][dimension] || 50) - persona.target[dimension], 2),
        0
      ),
    }))
    .sort((a, b) => a.distance - b.distance);

  if (!item.redline && index % 11 === 5 && ranked[1] && ranked[1].distance - ranked[0].distance < 324) {
    return ranked[1].key;
  }

  return ranked[0].key;
}

function restoreState() {
  try {
    const saved = JSON.parse(storage.getItem(STORAGE_KEY) || "null");
    if (!saved || saved.bankVersion !== bank.metadata.version) return null;
    if (!Array.isArray(saved.itemIds) || saved.itemIds.some((id) => !itemById.has(id))) return null;
    return saved;
  } catch {
    return null;
  }
}

function saveState() {
  if (!state) return;
  storage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function clearState() {
  state = null;
  storage.removeItem(STORAGE_KEY);
}

function createStorage() {
  try {
    if (typeof window.localStorage !== "undefined") {
      const testKey = `${STORAGE_KEY}:test`;
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return window.localStorage;
    }
  } catch {
    // Some embedded browsers disable localStorage. Keep the app usable and
    // preserve auto-save in ordinary browsers.
  }

  return {
    getItem(key) {
      return memoryStorage.has(key) ? memoryStorage.get(key) : null;
    },
    setItem(key, value) {
      memoryStorage.set(key, String(value));
    },
    removeItem(key) {
      memoryStorage.delete(key);
    },
  };
}

function startMode(mode) {
  if (state && Object.keys(state.answers || {}).length > 0) {
    const confirmed = window.confirm("开始新模式会放弃当前进度。确定重新开始吗？");
    if (!confirmed) return;
  }

  const itemIds =
    mode === "trial" ? [...bank.trial_item_ids] : bank.items.map((item) => item.id);

  state = {
    mode,
    itemIds,
    currentIndex: 0,
    answers: {},
    completed: false,
    startedAt: new Date().toISOString(),
    bankVersion: bank.metadata.version,
  };
  saveState();
  render();
}

function restart() {
  const confirmed = window.confirm("确定放弃当前进度并回到模式选择吗？");
  if (!confirmed) return;
  clearState();
  copyStatus = "";
  render();
}

function currentItem() {
  if (!state) return null;
  return itemById.get(state.itemIds[state.currentIndex]);
}

function answerCurrent(option) {
  const item = currentItem();
  if (!item) return;
  state.answers[item.id] = option;
  saveState();
  render();
}

function goPrev() {
  if (!state || state.currentIndex === 0) return;
  state.currentIndex -= 1;
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goNext() {
  const item = currentItem();
  if (!item || !state.answers[item.id]) return;

  if (state.currentIndex >= state.itemIds.length - 1) {
    state.completed = true;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  state.currentIndex += 1;
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function render() {
  if (!state) {
    renderStart();
    return;
  }

  if (state.completed) {
    renderResult();
    return;
  }

  renderQuiz();
}

function renderChrome(mainHtml, sideHtml = "") {
  app.innerHTML = `
    <header class="topbar">
      <div class="brand">
        <p class="eyebrow">Biohacker Decision Profile</p>
        <h1>Biohacker 决策画像测试</h1>
        <p class="subtitle">这不是医学知识考试，也不是抗衰 MBTI。它观察你在真实健康科技场景中如何权衡证据、数据、风险和行动。</p>
      </div>
      <div class="top-actions">
        ${state ? `<button class="utility-button" data-action="restart">重新开始</button>` : ""}
        ${state?.completed ? `<button class="primary-button" data-action="copy">复制结果摘要</button>` : ""}
      </div>
    </header>
    <div class="layout">
      ${sideHtml}
      ${mainHtml}
    </div>
  `;
}

function renderStart() {
  const sideHtml = `
    <aside class="side-panel">
      <p class="eyebrow">测试结构</p>
      <ul class="stat-list">
        <li><span>完整版题库</span><strong>150 题</strong></li>
        <li><span>决策题</span><strong>126 题</strong></li>
        <li><span>兴趣画像题</span><strong>24 题</strong></li>
        <li><span>试用版固定抽取</span><strong>36 题</strong></li>
      </ul>
      <div class="divider"></div>
      <ul class="dimension-note">
        <li><strong>评分不看对错。</strong>每个选项映射到风险耐受、证据门槛、数据倾向、专业监督偏好等 10 个维度。</li>
        <li><strong>高风险选项不判错。</strong>它只记录为高风险执行倾向，用于结果页提醒。</li>
      </ul>
    </aside>
  `;

  const mainHtml = `
    <main class="main-panel">
      <div class="section-title">
        <h2>选择版本</h2>
        <span class="mini-pill">自动保存进度</span>
      </div>
      <div class="mode-grid">
        ${modeButton("trial", "试用版", "36 题 · 约 10-15 分钟", "固定选出 30 道决策题和 6 道兴趣题，覆盖所有核心领域，适合快速获得画像。")}
        ${modeButton("full", "完整版", "150 题 · 约 40-55 分钟", "包含全部 126 道决策题和 24 道兴趣题，更适合做完整的长期决策画像。")}
      </div>
      <div class="divider"></div>
      <ul class="notice-list">
        <li>测试仅用于教育和自我认知，不用于诊断、治疗或预防疾病。</li>
        <li>涉及处方药、异常指标、注射、激素或疾病风险时，应咨询专业医生。</li>
      </ul>
    </main>
  `;

  renderChrome(mainHtml, sideHtml);
}

function modeButton(mode, title, meta, body) {
  return `
    <button class="mode-button" data-start-mode="${mode}">
      <strong>${title}<span class="mode-pill">${meta}</span></strong>
      <span>${body}</span>
    </button>
  `;
}

function renderQuiz() {
  const item = currentItem();
  const selected = state.answers[item.id];
  const total = state.itemIds.length;
  const answered = state.itemIds.filter((id) => state.answers[id]).length;
  const progress = Math.round((answered / total) * 100);
  const mode = bank.metadata.modes[state.mode];

  const sideHtml = `
    <aside class="side-panel">
      <p class="eyebrow">当前模式</p>
      <ul class="stat-list">
        <li><span>版本</span><strong>${mode.label}</strong></li>
        <li><span>进度</span><strong>${answered}/${total}</strong></li>
        <li><span>当前题号</span><strong>${state.currentIndex + 1}</strong></li>
      </ul>
      <div class="divider"></div>
      <ul class="dimension-note">
        <li><strong>答题提示。</strong>请选择你在现实中最可能采用的解释框架或下一步行动，而不是你觉得“最正确”的选项。</li>
        <li><strong>返回可修改。</strong>系统会自动保存到本机浏览器。</li>
      </ul>
    </aside>
  `;

  const tags = [
    `<span class="mini-pill">${item.type === "decision" ? "决策题" : "兴趣题"}</span>`,
    `<span class="mini-pill blue">${escapeHtml(item.domain)}</span>`,
  ];
  if (item.context) tags.push(`<span class="mini-pill amber">${escapeHtml(item.context)}</span>`);
  if (item.discussion) tags.push(`<span class="mini-pill amber">讨论题</span>`);
  if (item.redline) tags.push(`<span class="mini-pill danger">高风险边界</span>`);

  const mainHtml = `
    <main class="main-panel">
      <div class="progress-block">
        <div class="progress-copy">
          <span>第 ${state.currentIndex + 1} / ${total} 题</span>
          <span>已答 ${answered} 题</span>
        </div>
        <div class="progress-track"><span class="progress-fill" style="width:${progress}%"></span></div>
      </div>
      <div class="question-head">
        ${tags.join("")}
      </div>
      <h2 class="question-title">${escapeHtml(item.stem)}</h2>
      <div class="options">
        ${["A", "B", "C", "D"].map((key) => optionButton(item, key, selected)).join("")}
      </div>
      <div class="nav-row">
        <button class="ghost-button" data-action="prev" ${state.currentIndex === 0 ? "disabled" : ""}>上一题</button>
        <div>
          <button class="text-button danger-link" data-action="restart">放弃进度</button>
          <button class="primary-button" data-action="next" ${selected ? "" : "disabled"}>${state.currentIndex === total - 1 ? "完成并查看结果" : "下一题"}</button>
        </div>
      </div>
    </main>
  `;

  renderChrome(mainHtml, sideHtml);
}

function optionButton(item, key, selected) {
  const isSelected = selected === key;
  return `
    <button class="option-button ${isSelected ? "selected" : ""}" data-option="${key}">
      <span class="option-letter">${key}</span>
      <span class="option-text">${escapeHtml(item.options[key])}</span>
    </button>
  `;
}

function renderResult() {
  const result = computeResults();
  const sideHtml = `
    <aside class="side-panel">
      <p class="eyebrow">结果摘要</p>
      <ul class="stat-list">
        <li><span>版本</span><strong>${bank.metadata.modes[state.mode].label}</strong></li>
        <li><span>完成题数</span><strong>${state.itemIds.length}</strong></li>
        <li><span>决策题</span><strong>${result.decisionCount}</strong></li>
        <li><span>兴趣题</span><strong>${result.interestCount}</strong></li>
        <li><span>高风险执行倾向</span><strong>${result.highRiskSelections}</strong></li>
      </ul>
      <div class="divider"></div>
      <button class="primary-button" data-action="copy">复制结果摘要</button>
      <p class="copy-status">${copyStatus}</p>
      <button class="ghost-button" data-action="review">返回修改答案</button>
    </aside>
  `;

  const mainHtml = `
    <main class="result-panel">
      <section class="result-hero">
        <div>
          <p class="eyebrow">你的 Biohacker 决策模型</p>
          <h2 class="type-name">${result.type.name}</h2>
          <p class="type-summary">${result.type.summary}</p>
        </div>
        <div class="risk-meter">
          <strong>${result.highRiskSelections}</strong>
          <span>次高风险执行倾向选择。它不代表对错，只表示你在处方药、异常指标、过度训练或强干预边界上的行动偏好。</span>
        </div>
      </section>

      <div class="result-grid">
        <div>
          <section class="section-block">
            <div class="section-title"><h3>10 个决策维度</h3><span class="mini-pill">0-100</span></div>
            <div class="scores">${renderScoreBars(result.scores)}</div>
          </section>

          <section class="section-block">
            <div class="section-title"><h3>选择复盘</h3><span class="mini-pill blue">${result.reviewItems.length} 个代表性选择</span></div>
            <ul class="review-list">${renderReviewItems(result.reviewItems)}</ul>
          </section>
        </div>

        <div>
          <section class="section-block">
            <div class="section-title"><h3>兴趣主题 Top 3</h3></div>
            ${renderInterestTopics(result.topInterests)}
          </section>

          <section class="section-block">
            <div class="section-title"><h3>可能的决策盲区</h3></div>
            <ul class="blind-list">${result.blindSpots.map((spot) => `<li>${escapeHtml(spot)}</li>`).join("")}</ul>
          </section>

          <section class="section-block">
            <div class="section-title"><h3>合规声明</h3></div>
            <ul class="notice-list">
              <li>本测试仅用于教育和自我认知。</li>
              <li>不用于诊断、治疗或预防疾病，不替代医生建议。</li>
              <li>涉及处方药、异常指标、注射、激素或疾病风险时，应咨询专业医生。</li>
              <li>高风险选项代表风险偏好，不代表推荐行为。</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  `;

  renderChrome(mainHtml, sideHtml);
}

function computeResults() {
  const dimensionTotals = Object.fromEntries(bank.metadata.dimensions.map((dimension) => [dimension, 0]));
  const interestTotals = Object.fromEntries(Object.keys(bank.metadata.interest_topics).map((topic) => [topic, 0]));
  let decisionCount = 0;
  let interestCount = 0;
  let highRiskSelections = 0;
  const selectedDecisionItems = [];

  state.itemIds.forEach((id) => {
    const item = itemById.get(id);
    const choice = state.answers[id];
    if (!item || !choice) return;

    if (item.type === "decision") {
      decisionCount += 1;
      bank.metadata.dimensions.forEach((dimension) => {
        dimensionTotals[dimension] += item.option_effects[choice][dimension];
      });
      const flags = item.option_flags?.[choice] || [];
      const isHighRisk = flags.some((flag) => flag.includes("risk") || flag.includes("redline"));
      if (isHighRisk) highRiskSelections += 1;
      selectedDecisionItems.push({ item, choice, isHighRisk });
    }

    if (item.type === "interest") {
      interestCount += 1;
      (item.interest_map[choice] || []).forEach((topic) => {
        interestTotals[topic] += 1;
      });
    }
  });

  const scores = Object.fromEntries(
    Object.entries(dimensionTotals).map(([dimension, total]) => [
      dimension,
      decisionCount ? Math.round(total / decisionCount) : 0,
    ])
  );

  const topInterests = Object.entries(interestTotals)
    .map(([topic, value]) => ({ topic, value, label: bank.metadata.interest_topics[topic] }))
    .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label, "zh-CN"))
    .slice(0, 3);

  const reviewItems = selectedDecisionItems
    .map((entry) => ({
      ...entry,
      weight: (entry.isHighRisk ? 100 : 0) + (entry.item.discussion ? 25 : 0) + (entry.item.redline ? 12 : 0),
    }))
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 6);

  return {
    scores,
    topInterests,
    highRiskSelections,
    decisionCount,
    interestCount,
    reviewItems,
    type: classify(scores),
    blindSpots: buildBlindSpots(scores, highRiskSelections),
  };
}

function classify(scores) {
  if (scores.medical_supervision >= 72 && scores.evidence_threshold >= 72) return TYPE_COPY.clinical;
  if (scores.evidence_threshold >= 80 && scores.risk_tolerance <= 44 && scores.commercial_skepticism >= 70) return TYPE_COPY.gatekeeper;
  if (scores.commercial_skepticism <= 32 && scores.frontier_curiosity >= 72 && scores.evidence_threshold <= 48) return TYPE_COPY.product;
  if (scores.data_orientation >= 78 && scores.experiment_discipline >= 78) return TYPE_COPY.nof1;
  if (
    scores.mechanism_confidence >= 72 &&
    scores.frontier_curiosity >= 70 &&
    scores.risk_tolerance <= 64 &&
    scores.commercial_skepticism >= 44
  ) {
    return TYPE_COPY.mechanism;
  }
  if (scores.frontier_curiosity >= 78 && scores.risk_tolerance >= 62 && scores.intervention_aggressiveness >= 60) return TYPE_COPY.frontier;
  if (scores.risk_tolerance >= 62 && scores.medical_supervision < 46) return TYPE_COPY.autonomous;
  if (scores.risk_tolerance <= 40 && scores.intervention_aggressiveness <= 44 && scores.reversibility_preference >= 74) return TYPE_COPY.conservative;
  return TYPE_COPY.balanced;
}

function buildBlindSpots(scores, highRiskSelections) {
  const spots = [];

  if (scores.risk_tolerance >= 70 && scores.medical_supervision < 45) {
    spots.push("你可能会把“我能执行”误认为“我已经充分评估风险”。处方药、注射、异常指标和激素类问题尤其需要额外边界。");
  }
  if (scores.frontier_curiosity >= 75 && scores.evidence_threshold < 55) {
    spots.push("机制叙事对你很有吸引力，但机制成立不等于人体收益明确。可以在进入强干预前增加证据和可逆性检查。");
  }
  if (scores.data_orientation >= 82 && scores.experiment_discipline < 65) {
    spots.push("你喜欢数据，但如果没有基线、复测和停止规则，数据容易变成行动冲动的燃料。");
  }
  if (scores.commercial_skepticism < 45) {
    spots.push("你对新产品和 KOL 方案比较开放，可能低估质量控制、利益冲突和效果大小的问题。");
  }
  if (scores.reversibility_preference < 45 && scores.intervention_aggressiveness >= 65) {
    spots.push("你进入不可逆或难撤回干预的速度偏快，适合在行动前先写下退出条件和监测指标。");
  }
  if (scores.evidence_threshold >= 84 && scores.frontier_curiosity < 48) {
    spots.push("你的证据门槛很稳，但可能错过一些低风险、低成本、可验证的探索窗口。");
  }
  if (scores.reversibility_preference >= 82 && scores.risk_tolerance <= 34) {
    spots.push("你很擅长守住可逆和低风险边界，但可能会把一些值得小规模验证的机会延后太久。");
  }
  if (scores.data_orientation >= 84 && scores.experiment_discipline >= 82) {
    spots.push("你的量化纪律很强，但要留意别让“设计得更漂亮”替代了“这个问题是否值得继续追踪”。");
  }
  if (scores.medical_supervision >= 82 && scores.data_orientation < 58) {
    spots.push("你重视专业监督，但可能把太多判断外包给单次门诊或化验结果。个人基线能让沟通更高效。");
  }
  if (scores.medical_supervision >= 72 && scores.evidence_threshold >= 72) {
    spots.push("你很重视专业共驾和证据边界。盲区可能不是冒进，而是把行动节奏完全交给外部评估。");
  }
  if (highRiskSelections >= 4) {
    spots.push("你的高风险执行倾向出现较多。它不是错误分数，但提示你需要更认真地区分兴趣、实验和医疗行为。");
  }

  if (!spots.length) {
    spots.push("你的画像相对均衡。后续可以关注一个问题：每次行动前，是否已经明确它要改变哪个指标，以及什么情况会停止。");
  }

  return spots.slice(0, 4);
}

function renderScoreBars(scores) {
  return bank.metadata.dimensions
    .map((dimension) => {
      const value = scores[dimension];
      const fillClass =
        dimension === "risk_tolerance" || dimension === "intervention_aggressiveness"
          ? "risk"
          : dimension === "frontier_curiosity" || dimension === "mechanism_confidence"
            ? "hot"
            : "";
      return `
        <div class="score-row">
          <div class="score-label">
            <span>${DIMENSION_LABELS[dimension]}</span>
            <strong>${value}</strong>
          </div>
          <div class="score-track"><span class="score-fill ${fillClass}" style="width:${value}%"></span></div>
        </div>
      `;
    })
    .join("");
}

function renderInterestTopics(topInterests) {
  if (!topInterests.some((item) => item.value > 0)) {
    return `<div class="empty-state">本次题目没有产生明显兴趣主题。</div>`;
  }

  return `
    <ul class="topic-list">
      ${topInterests
        .map(
          (item, index) => `
            <li class="topic-item">
              <div>
                <strong>${index + 1}. ${escapeHtml(item.label)}</strong>
                <span>${escapeHtml(item.topic)}</span>
              </div>
              <span class="mini-pill">${item.value}</span>
            </li>
          `
        )
        .join("")}
    </ul>
  `;
}

function renderReviewItems(items) {
  if (!items.length) {
    return `<li class="empty-state">暂无可复盘选择。</li>`;
  }

  return items
    .map(({ item, choice, isHighRisk }) => {
      const flags = [
        `<span class="mini-pill blue">${escapeHtml(item.domain)}</span>`,
        item.discussion ? `<span class="mini-pill amber">讨论题</span>` : "",
        isHighRisk ? `<span class="mini-pill danger">高风险选择</span>` : "",
      ].join("");

      return `
        <li class="review-item">
          <div class="question-head">${flags}</div>
          <strong>${item.id} · ${escapeHtml(item.context || "决策场景")}</strong>
          <p>${escapeHtml(item.stem)}</p>
          <div class="review-choice">${choice}. ${escapeHtml(item.options[choice])}</div>
          <p>${escapeHtml(item.option_feedback[choice])}</p>
        </li>
      `;
    })
    .join("");
}

async function copyResult() {
  if (!state?.completed) return;
  const summary = buildResultSummary(computeResults());
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(summary);
    } else {
      fallbackCopy(summary);
    }
    copyStatus = "已复制到剪贴板。";
  } catch {
    try {
      fallbackCopy(summary);
      copyStatus = "已复制到剪贴板。";
    } catch {
      copyStatus = "复制失败，请手动选择结果摘要。";
    }
  }
  renderResult();
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("copy command failed");
}

function buildResultSummary(result) {
  const sortedScores = Object.entries(result.scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([dimension, value]) => `${DIMENSION_LABELS[dimension]} ${value}`)
    .join("，");

  const interests = result.topInterests
    .filter((item) => item.value > 0)
    .map((item) => item.label)
    .join(" / ");

  return [
    "Biohacker 决策画像测试结果",
    `类型：${result.type.name}`,
    `摘要：${result.type.summary}`,
    `最高维度：${sortedScores}`,
    `兴趣 Top 3：${interests || "暂无明显主题"}`,
    `高风险执行倾向：${result.highRiskSelections} 次`,
    "声明：本测试仅用于教育和自我认知，不用于诊断、治疗或预防疾病，不替代医生建议。",
  ].join("\n");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
