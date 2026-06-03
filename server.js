/*
TODO:
P0：
✅ 允许删除/编辑工作台
✅ 允许工作台可以edit多个视频

1. 商品Brief 允许用户edit结果
2. 生成剧本
  2.1 连接ai api，
  2.2 按照ai prompt agent -angle selector，topic，hook，review 生成剧本
3. 根据剧本生成分镜提示词：
  3.1 分镜提示词允许用户edit提示词，
  3.2 分镜提示词可以直接生成分镜图
  3.3 合并提示词部分和分镜图部分
4. 生成视频提示词连接分镜
  4.1 连接ai api
  4.2 允许用户edit视频提示词，重新生成分镜视频

P1
1. 根据上传类目，分析目前线上产品爆款逻辑，拆解因子
2. 根据上传产品，生成定制化的脚本
*/

const express = require("express");
const path = require("path");

const app = express();
const HOST = process.env.HOST || "0.0.0.0";
const PORT = Number(process.env.PORT) || 3000;
const MAX_PORT_RETRIES = 10;

// Serve static files from current directory
app.use(
  express.static(path.join(__dirname), {
    maxAge: 0,
    etag: false,
  }),
);

// SPA fallback
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

function startServer(port, attempt = 0) {
  const server = app.listen(port, HOST, () => {
    console.log(`✅  带货AI 已启动: http://localhost:${port}`);
  });

  server.on("error", (err) => {
    if (err.code === "EADDRINUSE" && attempt < MAX_PORT_RETRIES) {
      const nextPort = port + 1;
      console.log(`⚠️  端口 ${port} 已被占用，尝试使用 ${nextPort}...`);
      startServer(nextPort, attempt + 1);
      return;
    }

    console.error(`❌  服务启动失败: ${err.message}`);
    process.exit(1);
  });
}

startServer(PORT);
