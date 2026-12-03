# Hybrid Cache 存储图解

将 vLLM 与 SGLang 的 Cache 存储图解合并在同一页面，通过顶部按钮切换。

## 本地查看

双击 `index.html` 即可使用，无需安装依赖、启动服务器或联网。两套内容分别保留 9 张和 8 张原始图以及全部说明。页面支持键盘方向键切换、分别记住本次浏览时两套内容的滚动位置。禁用 JavaScript 时按顺序展示全部内容。

## 文件结构

- `index.html`：合并后的页面，全部 SVG 图片已内嵌。
- `assets/site.css`：顶部导航和移动端样式。
- `assets/site.js`：框架切换、键盘操作及页面定位。
- `.nojekyll`：静态发布标记。

## 上传 GitHub / 发布 Pages

1. 创建 GitHub 仓库，将本文件夹中的所有内容上传到仓库根目录（保留 `assets` 的目录结构）。
2. 在仓库 **Settings → Pages** 中，选择 **Deploy from a branch**。
3. 选择存放文件的分支（通常是 `main`）与 **/ (root)**，保存。
4. 部署完成后，用 Pages 设置页给出的地址打开网站。

入口为 `index.html`，所有资源均使用相对路径，可用于 GitHub Pages 项目站点。可在站点地址后加 `#vllm` 或 `#sglang` 直接打开对应框架；图编号的原有锚点也保留。打印时只打印当前选中的内容。

本文件夹可整体移动或直接作为仓库内容使用，不需要原始目录内的 Python、Markdown、证据文件或 figures 文件夹。原始两个 HTML 文件未修改。
