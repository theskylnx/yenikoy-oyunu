const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const {pipeline}=require('node:stream/promises');
const {ZipFile}=require('yazl');
const metadata=require('./package.json');
process.chdir(path.join(__dirname,'..'));
const files=['index.html','CDLA-Permissive-2.0.txt','yenikoy-buildings.geojson','yenikoy-map.json'];
const instructions=Buffer.from('YENİKÖY • Karadeniz Çiftliği\r\nArşivin tamamını bir klasöre çıkar. index.html dosyasını Chrome veya Edge ile aç. İnternet gerekmez. WebGL 2 yoksa oyun 2D açılır. Kayıt için aynı klasör ve tarayıcı profilini kullan. Taşımadan önce Ayarlar > Kayıt taşı ile JSON yedeği al. Gizli sekmede kayıt kalıcı olmayabilir.\r\n');
async function web(){
  const zip=new ZipFile();
  for(const f of files)zip.addFile('dist/'+f,f);
  zip.addBuffer(instructions,'OKU.txt');
  zip.end();
  await pipeline(zip.outputStream,fs.createWriteStream('dist/Yenikoy-Cevrimdisi.zip'));
}
const hashes={win32:'995589212d0daceb6e37e828dcc565765c343aba9bf2b7acbc4f912c8b1be3b3',linux:'fac4e412c83c71d4fe78c098aba46486db84e76e7511bce28dfe914ee2c737a3'};
async function build(platform){
  if(platform==='web')return web();
  if(!Object.hasOwn(hashes,platform))throw Error('win32 | linux | web');
  const win=platform==='win32', version='v'+metadata.devDependencies.electron;
  const name='electron-'+version+'-'+platform+'-x64.zip', archive='.devtools/'+name;
  fs.mkdirSync('.devtools',{recursive:true});
  if(!fs.existsSync(archive))execFileSync(process.platform==='win32'?'curl.exe':'curl',['-fsSL','--retry','3','-o',archive,'https://github.com/electron/electron/releases/download/'+version+'/'+name]);
  if(crypto.createHash('sha256').update(fs.readFileSync(archive)).digest('hex')!==hashes[platform])throw Error('SHA256 '+name);
  const dest='release/'+platform+'-x64', app=dest+'/resources/app';
  fs.mkdirSync(dest,{recursive:true});
  if(process.platform==='win32')execFileSync('tar.exe',['-xf',archive,'-C',dest]);
  else execFileSync('unzip',['-oq',archive,'-d',dest]);
  const ext=win?'.exe':'';
  fs.renameSync(dest+'/electron'+ext,dest+'/Yenikoy'+ext);
  fs.rmSync(dest+'/resources/default_app.asar',{force:true});
  fs.mkdirSync(app+'/dist',{recursive:true});
  for(const f of files)fs.copyFileSync('dist/'+f,app+'/dist/'+f);
  fs.copyFileSync('desktop/main.cjs',app+'/main.cjs');
  fs.copyFileSync('steam-art/icon.png',app+'/icon.png');
  const {name:pkg,version:v,main}=metadata;
  fs.writeFileSync(app+'/package.json',JSON.stringify({name:pkg,version:v,main}));
  const output='release/Yenikoy-'+(win?'Windows-x64.zip':'Linux-x64.tar.gz');
  const pack=win?new ZipFile():require('tar-stream').pack();
  const stream=fs.createWriteStream(output);
  const pending=win?pipeline(pack.outputStream,stream):pipeline(pack,require('node:zlib').createGzip({level:5}),stream);
  for(let rel of fs.readdirSync(dest,{recursive:true})){
    const file=path.join(dest,rel);
    if(!fs.statSync(file).isFile())continue;
    const entry='Yenikoy/'+rel.replaceAll('\\','/');
    if(win)pack.addFile(file,entry);
    else {
      const mode=/\/(Yenikoy|chrome-sandbox|chrome_crashpad_handler|[^/]+\.so.*)$/.test(entry)?0o755:0o644;
      await pipeline(fs.createReadStream(file),pack.entry({name:entry,mode,size:fs.statSync(file).size}));
    }
  }
  if(win)pack.end();else pack.finalize();
  await pending;
  console.log(output);
}
(async()=>{for(const target of process.argv.length>2?process.argv.slice(2):['web','win32','linux'])await build(target)})();

