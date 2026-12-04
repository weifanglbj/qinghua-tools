const http = require('http');

const startedAt = Date.now();

function fmt(tz) {
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
  }).format(new Date());
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, service: 'qinghua-tools', uptime_s: Math.floor((Date.now() - startedAt) / 1000) }));
    return;
  }
  if (url.pathname === '/api/time') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      'Asia/Shanghai': fmt('Asia/Shanghai'),
      'UTC': fmt('UTC'),
      'Europe/Budapest': fmt('Europe/Budapest')
    }));
    return;
  }
  if (url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>qinghua-tools</title></head>
<body style="font-family:system-ui;max-width:640px;margin:40px auto;padding:0 16px">
<h1>qinghua-tools</h1>
<p>NextHub 免费档上的小工具服务，运行正常。</p>
<ul>
<li>上海时间：${fmt('Asia/Shanghai')}</li>
<li>UTC：${fmt('UTC')}</li>
<li>布达佩斯：${fmt('Europe/Budapest')}</li>
</ul>
<p><a href="/health">/health</a> · <a href="/api/time">/api/time</a></p>
</body></html>`);
    return;
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('not found');
});

server.listen(process.env.PORT || 3000, () => {
  console.log('qinghua-tools listening on', process.env.PORT || 3000);
});
