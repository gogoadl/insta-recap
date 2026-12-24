// 언어 파일마다 빠진 문구가 없는지, ZIP 유형끼리의 궁합 문구 45개가 다 있는지 검사
const vm=require('vm'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(R,f),'utf8');
const {LANG,ORDER,SCORE,ZIPS}=vm.runInNewContext([read('types.js'),...['ko','en','ja','zh'].map(k=>read(`lang/${k}.js`)),'({LANG,ORDER,SCORE,ZIPS})'].join('\n'));
let bad=0;const no=m=>{bad++;console.error(m)};
const shape=(a,b,at)=>{if(typeof a!==typeof b||Array.isArray(a)!==Array.isArray(b))return no(at+' 종류가 다름');if(typeof a==='function'){if(a.length!==b.length)no(at+' 인자 수가 다름')}else if(a&&typeof a==='object'){for(const k of new Set([...Object.keys(a),...Object.keys(b)]))k in a&&k in b?shape(a[k],b[k],at+'.'+k):no(at+'.'+k+' 한쪽에만 있음')}};
const pairs=ORDER.flatMap((a,i)=>ORDER.slice(i).map(b=>a+'-'+b));if(pairs.length!==136||pairs.some(p=>!(p in SCORE)))no('점수 빠짐');if(ZIPS.some(k=>!ORDER.includes(k)))no('ZIPS');
for(const[k,l]of Object.entries(LANG)){shape(LANG.ko,l,k);for(const p of pairs.filter(p=>p.split('-').every(t=>ZIPS.includes(t))))if(l.duo[p]?.length!==2||l.duo[p].some(s=>!s))no(k+' '+p);
  const L=Object.values(l.duo).flat(),dup=L.filter((s,i)=>L.indexOf(s)!==i);console.log(k,'유형',Object.keys(l.types).length,'궁합',Object.keys(l.duo).length,'가장 긴 줄',L.reduce((a,b)=>b.length>a.length?b:a),'겹치는 줄',dup.length?dup:0);
  if(k!=='ko'&&/[가-힣]/.test(read(`lang/${k}.js`)))no(k+'에 한국어가 남음')}
if(bad)process.exit(1)
