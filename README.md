# Biohacker 决策画像测试

一个中文 Biohacker Decision Profile 网页产品。它不是医学知识考试，也不输出答对题数，而是根据用户在复杂健康科技场景中的选择，生成决策偏好画像。

## 启动

```bash
npm run dev
```

打开 `http://localhost:4173`。

## 重新生成题库

```bash
npm run generate
```

生成文件：`data/item_bank.json`。

## 校验题库

```bash
npm run validate
```

校验内容包括：

- 总题数 150
- 决策题 126，兴趣题 24
- 每题 4 个选项
- 决策题包含 10 个评分维度的 `option_effects`
- 决策题不包含非空 `answer`
- 兴趣题包含 `interest_map`
- 试用版固定题目 36 题，其中决策题 30、兴趣题 6
- 讨论题不少于 20，高风险边界题不少于 20
- 拦截明显低质量干扰项文案

## 文件结构

- `index.html`：单页入口
- `src/app.js`：答题流程、localStorage、评分函数和结果页
- `src/styles.css`：响应式界面样式
- `data/item_bank.json`：150 题题库和试用版固定 ID
- `scripts/generate_item_bank.js`：题库生成脚本
- `scripts/validate_item_bank.js`：题库校验脚本
- `scripts/serve.js`：无依赖本地静态服务器

## 合规声明

本测试仅用于教育和自我认知，不用于诊断、治疗或预防疾病，不替代医生建议。涉及处方药、异常指标、注射、激素或疾病风险时，应咨询专业医生。高风险选项代表风险偏好，不代表推荐行为。
