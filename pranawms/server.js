const http=require('http'),fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data'),F=path.join(dir,'db.json');fs.mkdirSync(dir,{recursive:true});
let D={};try{D=JSON.parse(fs.readFileSync(F,'utf8'))}catch(e){}
const save=()=>fs.writeFileSync(F,JSON.stringify(D));
const T={'.html':'text/html;charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png'};
const send=(r,c,b,t='text/plain')=>{r.writeHead(c,{'content-type':t});r.end(b)};
const PORT=process.env.PORT||3000;
http.createServer((q,r)=>{
 const u=q.url.split('?')[0],p=u.split('/');
 if(p[1]=='api'){
  if(p[2]=='_now'){const d=new Date(),z={timeZone:'Asia/Kolkata'};return send(r,200,JSON.stringify({d:d.toLocaleDateString('en-CA',z),t:d.toLocaleTimeString('en-GB',z),ms:d.getTime()}),'application/json')}
  const k=(p[2]||'').replace(/\W/g,'');let b='';
  q.on('data',c=>b+=c).on('end',()=>{try{
   if(q.method=='GET')return send(r,200,JSON.stringify(D[k]||null),'application/json');
   if(q.method=='PUT'){D[k]=JSON.parse(b);save();return send(r,200,'ok')}
   if(q.method=='POST'&&p[3]=='add'){(D[k]=D[k]||[]).push(JSON.parse(b));save();return send(r,200,'ok')}
   if(q.method=='POST'&&p[3]=='set'){const x=(D[k]||[]).find(v=>v.id==p[4]);if(x)Object.assign(x,JSON.parse(b));save();return send(r,200,'ok')}
   send(r,405,'no')}catch(e){send(r,400,'bad')}});return}
 const f=u=='/'?'index.html':u.slice(1);
 if(!/^(index\.html|(css|js|img)\/[\w.-]+)$/.test(f))return send(r,404,'not found');
 fs.readFile(path.join(__dirname,f),(e,d)=>e?send(r,404,'not found'):send(r,200,d,T[path.extname(f)]));
}).listen(PORT,()=>console.log('Warehouse Experts running on http://localhost:'+PORT));
