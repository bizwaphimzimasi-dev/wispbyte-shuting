const http=require('http'),fs=require('fs'),path=require('path');
const PORT=process.env.PORT||process.env.SERVER_PORT||15520;
const SRC='http://111.91.21.138/works/';
const FILES=['english7-unit7-test.html','geography7-exam.html','geography7-quiz.html','history7-8-quiz.html','math7-equation-quiz.html','math7-quiz.html','math7-stats-chart-quiz.html','math7-weak-quiz.html','unit7-12words-pronunciation.mp3','portfolio/about.html','portfolio/ai-workflow.html','portfolio/assets/css/studio.css','portfolio/assets/css/style.css','portfolio/assets/favicon.svg','portfolio/assets/images/sculpture.webp','portfolio/assets/js/data.js','portfolio/assets/js/fx.js','portfolio/assets/js/main.js','portfolio/awards.html','portfolio/cases/account-rules.html','portfolio/cases/ai-training.html','portfolio/cases/bwhr-reporting.html','portfolio/cases/data-governance.html','portfolio/cases/finance-rpa.html','portfolio/cases/hackathon-agents.html','portfolio/cases/index.html','portfolio/cases/llm-toolchain.html','portfolio/cases/meeting-assistant.html','portfolio/cases/operations-assistant.html','portfolio/cases/qingyao.html','portfolio/cases/robot-platform.html','portfolio/cases/starlive.html','portfolio/index.html','portfolio/projects.html','portfolio/skills.html','portfolio/timeline.html','portfolio/tools.html'];
const DIR=path.join(__dirname,'public');fs.mkdirSync(DIR,{recursive:true});
async function sync(){for(const f of FILES){try{const r=await fetch(SRC+f);if(r.ok){fs.mkdirSync(path.dirname(path.join(DIR,f)),{recursive:true});fs.writeFileSync(path.join(DIR,f),Buffer.from(await r.arrayBuffer()));console.log('synced',f)}}catch(e){console.log('sync fail',f,e.message)}}}
sync();setInterval(sync,6*3600*1000);
const TYPES={'.html':'text/html; charset=utf-8','.mp3':'audio/mpeg','.mp4':'video/mp4','.png':'image/png','.jpg':'image/jpeg','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]);
  if(p==='/'){const items=fs.readdirSync(DIR).sort().map(f=>`<li><a href="/${encodeURIComponent(f)}">${f}</a></li>`).join('');
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
    return res.end(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>姝婷学习材料</title><h2>姝婷学习材料</h2><p><a href="/portfolio/">冯捷个人项目展示集</a></p><ul>${items}</ul>`);}
  if(p.endsWith('/'))p+='index.html';const file=path.normalize(path.join(DIR,p));if(!file.startsWith(DIR)){res.writeHead(403);return res.end('forbidden')}
  if(!fs.existsSync(file)){res.writeHead(404);return res.end('not found')}
  res.writeHead(200,{'Content-Type':TYPES[path.extname(file)]||'application/octet-stream'});
  fs.createReadStream(file).pipe(res);
}).listen(PORT,()=>console.log('alex-node listening on port',PORT));
// qq-contact sync
