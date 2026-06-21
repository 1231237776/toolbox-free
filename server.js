const http = require("http"), fs = require("fs"), path = require("path");
const dir = "D:\\桌面\\aiiiiiiiiiii\\toolbox";
const types = {".html":"text/html;charset=utf-8",".css":"text/css",".js":"application/javascript",".png":"image/png",".jpg":"image/jpeg",".svg":"image/svg+xml",".ico":"image/x-icon"};
http.createServer((req, res) => {
  const f = path.join(dir, req.url === "/" ? "index.html" : req.url.split("?")[0]);
  const ext = path.extname(f).toLowerCase();
  fs.readFile(f, (e,d) => {
    if (e) { res.writeHead(404); res.end("404"); return; }
    res.writeHead(200, {"Content-Type": types[ext] || "application/octet-stream"});
    res.end(d);
  });
}).listen(5678, "127.0.0.1", () => { fs.writeFileSync(dir + "\\server.pid", String(process.pid)); });
