const vm=require('vm'),fs=require('fs');const r=vm.runInNewContext(fs.readFileSync(require('path').join(__dirname,'../types.js'),'utf8')+';({TYPES,ORDER,ASK,ZIPS,DUO,duoOf,matesOf})');
const {ORDER,DUO,ZIPS,duoOf,matesOf,TYPES}=r;let miss=[];ORDER.forEach((a,i)=>ORDER.slice(i).forEach(b=>{if(!duoOf(a,b))miss.push(a+'-'+b)}));
console.log('types',ORDER.length,'pairs',Object.keys(DUO).length,'missing',miss,'zip types',ZIPS.length,'unknown',ZIPS.filter(k=>!TYPES[k]));
const L=Object.values(DUO).flatMap(d=>d.slice(1));console.log('dupe lines',L.length-new Set(L).size,'longest',Math.max(...L.map(l=>l.length)));
for(const t of ZIPS)console.log(TYPES[t][0],'| 찰떡',TYPES[matesOf(t)[0]][0],'| 상극',TYPES[matesOf(t)[1]][0]);
if(miss.length||ZIPS.some(k=>!TYPES[k]))process.exit(1)
