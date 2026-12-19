# 段落 DuanLuo.cn — 在线段落工具集

静态站点（GitHub Pages 托管，自定义域名 duanluo.cn）。围绕「段落」提供一组在线工具，全部在浏览器本地运行，不上传任何用户数据。

## 页面结构

| 文件 | 说明 |
|------|------|
| `index.html` | 首页：品牌介绍 + WordPress 博文格式化工具（原版功能）+ 工具卡片导航 + 常见问题 |
| `count.html` | 段落统计：字数 / 段落数 / 句数 / 阅读时长 + 逐段明细 |
| `split.html` | 段落拆分 / 合并：断行合并成自然段，长段落按标点拆分 |
| `indent.html` | 首行缩进排版：中文首行缩进、清理空行、标点修正，可输出 HTML |
| `dedupe.html` | 段落去重：删除重复段落/行，忽略空白差异，可排序 |
| `shuffle.html` | 段落打乱：随机重排段落顺序，可固定首尾段 |
| `assets/style.css` | 全站共享样式（含深色模式变量，改主题色改这里） |
| `assets/site.js` | 全站共享脚本（主题切换、复制、文本处理公共函数） |
| `data/friend-links.json` | **友链数据源**（改这里，不用逐页改 HTML） |
| `tools/update_links.py` | 把友链数据源同步到所有页面 |
| `sitemap.xml` / `sitemap_index.xml` / `sitemap1.xml` | 搜索引擎收录配套（sitemap 索引 + 两份 sitemap） |
| `llms.txt` / `ai.txt` | AI 与搜索爬虫适配（站点说明 + 抓取/引用许可声明） |
| `robots.txt` | 爬虫规则：显式允许 AI 爬虫，声明 3 个 sitemap 入口 |
| `index-bak.html`、`tl.html`、`tlong.html` | 历史遗留文件，未纳入站点导航，请勿删除（原样保留） |

## 日常操作

### 添加 / 修改友情链接

1. 编辑 `data/friend-links.json`（`contact_html` 可选，留空则页脚只显示友链列表）：

```json
{
  "contact_html": "",
  "links": [
    { "name": "对方站点名称", "url": "https://对方网址.com/" }
  ]
}
```

2. 在站点根目录运行同步脚本（需要本机装有 Python 3）：

```
python tools/update_links.py
```

3. 提交并推送：

```
git add -A
git commit -m "更新友情链接"
git push origin main
```

推送后 GitHub Pages 自动发布，1~2 分钟内 duanluo.cn 全站页脚的友链区块同步生效。

> 如果暂时没有 Python 环境，也可以直接编辑各 HTML 文件中
> `<!-- FRIEND-LINKS:START -->` 与 `<!-- FRIEND-LINKS:END -->` 之间的内容（6 个页面都要改）。
> 用 `python tools/update_links.py --check` 可检查页面与数据源是否一致。

### 部署

仓库 `main` 分支即站点源（GitHub Pages，`.nojekyll` 已就位，CNAME 指向 duanluo.cn）。
`git push origin main` 即为上线。

### 回滚

- 本次升级前的原始版本已打标签：`pre-upgrade-2026-10-15`
  ```
  git checkout pre-upgrade-2026-10-15   # 查看原版
  git revert <升级提交>                  # 或整体回滚升级
  ```
- 另有一份未压缩备份副本（含全部原文件）：见本机 `duanluo_backup_2026-10-15` 目录。

## 待办 / 占位

- [ ] （可选）如需在页脚友链列表下方显示一行合作说明或联系方式，填写 `data/friend-links.json` 的 `contact_html` 后运行 `python tools/update_links.py`。
- [ ] 收录到搜索引擎后，在百度/必应站长平台提交 `https://duanluo.cn/sitemap_index.xml`。
