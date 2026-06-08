# 大模型方向求职主页

这是一个面向求职展示的个人主页站点，用来把大模型学习体系、项目映射、方法论和可验证证据整理成可公开访问的在线页面。

## 本地启动

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## 测试

```bash
npm run test
npm run check
```

## GitHub Pages 部署

仓库内已经包含 `.github/workflows/deploy.yml`，推送到 `main` 分支后即可自动发布。

建议后续使用以下两种仓库名之一：

1. `你的用户名.github.io`
2. `llm-career-home`

## 发布前建议替换

- `src/data/siteContent.ts` 中的个人定位文案
- GitHub、邮箱、简历等外部链接
- 项目与证据页中的真实公开链接
