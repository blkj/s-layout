# s-layout
基于 Stencil 的轻量级响应式布局 Web Components  
一行代码搞定「Header + Main/Sidebar + Footer」结构，零依赖、原生支持 SSR。

## 安装
npm i s-layout

## 一行代码跑起来
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>s-layout demo</title>
  <script type="module">
    import 's-layout/dist/s-layout.esm.js';
  </script>
  <style>body{margin:0;font-family:sans-serif}</style>
</head>
<body>
  <s-layout>
    <div slot="header">Header</div>
    <div slot="main">Main Content</div>
    <div slot="sidebar">Sidebar</div>
    <div slot="footer">Footer</div>
  </s-layout>
</body>
</html>

## 插槽一览
| 插槽名   | 说明 |
|----------|------|
| header   | 顶部区域，最大高度 150 px，内容超出内部滚动 |
| main     | 主内容区，自适应剩余高度 |
| sidebar  | 侧边栏，固定 200 px 宽 |
| footer   | 底部区域，固定 3 px 高 |

## 开发
git clone https://github.com/blkj/s-layout.git
cd s-layout && npm i
npm start        # 本地开发
npm run build    # 构建产物

## License
MIT © [blkj](https://github.com/blkj)
