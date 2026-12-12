# 上海大学 849 分章节题库（网页版）

这是一个纯前端单页应用：无需服务器、无需数据库，题目和答案都在 `index.html` 里。

## 最快上线：Netlify Drop

1. 打开 https://app.netlify.com/drop
2. 把本文件夹（或 `上海大学849_分章节题库_网站包.zip`）拖进去
3. 等几秒，会得到一个 `https://xxx.netlify.app` 网址
4. 手机/电脑打开网址即可；Chrome/Edge 可“安装”为桌面应用，手机可“添加到主屏幕”

## GitHub Pages

1. 新建一个仓库，把 `index.html`、`manifest.webmanifest`、`sw.js`、两个图标上传到仓库根目录
2. Settings → Pages → Deploy from a branch → main → / (root)
3. 得到 `https://你的用户名.github.io/仓库名/`

国内访问 GitHub Pages 可能较慢；如果主要在国内用，建议用阿里云 OSS / 腾讯云 COS 的“静态网站”功能，或 Cloudflare Pages / Vercel。

## 本地预览 / 局域网

在 `site` 目录打开终端：

```bash
python -m http.server 8080
```

电脑访问 `http://127.0.0.1:8080`；同一 Wi-Fi 下手机访问 `http://电脑局域网IP:8080`。

## 当前题库内容

已收录 2002—2026 年上海大学 849（含 847/848/918/919/921 同源卷）真题共 483 题，按 10 个单元分类；跨单元题归入后一单元，并在答案后附“跨章说明”。2002—2022 年部分配图/表格在原扫描件中缺失，题干已注明“原卷不清”。

## 学习页面

- `index.html`：分章节题库（483 题，可按单元/年份筛选）
- `keypoints.html`：重点计算题与作图题总结（公式、套路、真题索引、刷题路线）
- `diagrams.html`：画图题图解（10 张原创示意图）
- `recite.html`：文字知识点背诵手册（69 条，必背 + 白话理解 + 真题出处，附 20 组易混对照）
- `history.html`：2015—2023 历年原文 OCR

## 更新题库

题库数据由 `quiz_data.py` 生成；修改后运行：

```bash
python build_quiz.py
python build_site.py
```

会重新生成 `index.html` 和网站包。

## 功能

- 按章节筛选、按年份筛选
- 上一题 / 下一题 / 随机一题
- “显示答案 / 隐藏答案”
- 快捷键：← → 切题，空格/回车显示答案
- 支持离线缓存（PWA），添加到主屏幕后像 App 一样打开
