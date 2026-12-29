// node android/build.cjs — JDK 21, Android platform/build tools 35.
const fs=require('node:fs'),p=require('node:path'),{execFileSync:run}=require('node:child_process');
process.chdir(p.resolve(__dirname,'..'));
const work=p.resolve('.devtools/apk'),secret=p.resolve('.yenikoy-signing');
const sdk=process.env.ANDROID_HOME||'.devtools';
const tools=p.resolve(process.env.BUILD_TOOLS||sdk+'/build-tools/35.0.0');
const api=p.resolve(process.env.ANDROID_JAR||sdk+'/platforms/android-35/android.jar');
const java=p.resolve(process.env.JAVA_HOME,'bin');
const exe=process.platform==='win32'?'.exe':'';
const call=(cmd,...args)=>run(cmd+exe,args.map(v=>p.isAbsolute(v)?p.relative(process.cwd(),v):v),{stdio:'inherit'});
const j=(cmd,...args)=>call(java+'/'+cmd,...args);
const tool=(cmd,...args)=>call(tools+'/'+cmd,...args);
const apk=p.resolve('release/Yenikoy-Android.apk');
for(const dir of [work+'/assets',work+'/classes',work+'/res/drawable-nodpi','release',secret])fs.mkdirSync(dir,{recursive:true,mode:0o700});
run(process.execPath,['build.cjs'],{stdio:'inherit'});
for(const f of ['index.html','CDLA-Permissive-2.0.txt','yenikoy-buildings.geojson','yenikoy-map.json'])fs.copyFileSync('dist/'+f,work+'/assets/'+f);
fs.copyFileSync('steam-art/icon.png',work+'/res/drawable-nodpi/icon.png');
tool('aapt2','compile','--dir',work+'/res','-o',work+'/res.zip');
tool('aapt2','link','-I',api,'--manifest','android/AndroidManifest.xml','-A',work+'/assets','-o',work+'/base.apk',work+'/res.zip');
j('javac','-encoding','UTF-8','-source','8','-target','8','-classpath',api,'-d',work+'/classes','android/Game.java');
j('jar','cf',work+'/code.jar','-C',work+'/classes','.');
j('java','-cp',tools+'/lib/d8.jar','com.android.tools.r8.D8','--lib',api,'--min-api','26','--output',work,work+'/code.jar');
j('jar','uf',work+'/base.apk','-C',work,'classes.dex');
tool('zipalign','-f','4',work+'/base.apk',work+'/aligned.apk');
const key=secret+'/yenikoy.p12',pass=secret+'/password';
if(!fs.existsSync(key)){
  fs.writeFileSync(pass,require('node:crypto').randomBytes(32).toString('hex'),{flag:'wx',mode:0o600});
  j('keytool','-genkeypair','-alias','yenikoy','-keystore',key,'-storetype','PKCS12','-storepass:file',pass,'-keyalg','RSA','-keysize','3072','-validity','10000','-dname','CN=Yenikoy');
}
const sign=(...args)=>j('java','-jar',tools+'/lib/apksigner.jar',...args);
sign('sign','--ks',key,'--ks-pass','file:'+pass,'--v4-signing-enabled','false','--out',apk,work+'/aligned.apk');

