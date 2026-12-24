// 유형, 궁합 점수, 판정 규칙. 화면에 나오는 말은 전부 lang/ 폴더의 언어별 파일에 있음
const LANG={};let L;
const ORDER=["night","save","talk","maker","fan","weekend","heart","lurk","ghost","delete","filter","food","reels","ex","dm","second"];
// ZIP 기록으로 나올 수 있는 유형. 나머지 7개는 질문으로 만들던 때의 링크를 읽을 때만 씀
const ZIPS=["night","save","talk","maker","fan","weekend","heart","lurk","reels"];
// 예전 질문 링크(#duo2-) 읽기용. 질문 네 개의 보기마다 유형 점수. 보기 이름은 lang의 ask
const ASK=[
 [{reels:4,night:3,dm:1,save:1},{lurk:3,ex:3,ghost:1,second:1},{maker:3,delete:2,filter:2,talk:1},{weekend:4,ghost:2,heart:2,food:1}],
 [{heart:4,reels:1,fan:1,save:1},{talk:5,fan:2,maker:1},{ghost:5,lurk:3,weekend:1,night:1,save:1},{dm:5,ex:2,second:1}],
 [{food:5,filter:2},{maker:3,talk:1,delete:2,second:1},{save:5,fan:2,ex:1},{weekend:2,night:2,reels:1,lurk:1,ghost:1,heart:1,dm:1}],
 [{second:5,fan:1,talk:1,food:1},{fan:4,ex:3,night:2,lurk:1},{filter:5,food:1,heart:1,weekend:1},{delete:4,ghost:1,maker:1,dm:1,save:1,reels:1}]];
// 답 번호 네 개 → 유형. 동점이면 뒤쪽(새) 유형이 이김
function typeOf(ix){const p={};ix.forEach((k,i)=>{for(const[t,n]of Object.entries(ASK[i][k]))p[t]=(p[t]||0)+n});return ORDER.reduce((a,b)=>(p[b]||0)>=(p[a]||0)?b:a)}
// 궁합 기본 점수. 키는 ORDER에 적힌 순서대로 앞-뒤
const SCORE={
 'night-night':88,'night-save':21,'night-talk':85,'night-maker':67,'night-fan':33,'night-weekend':7,'night-heart':59,'save-save':12,
 'save-talk':38,'save-maker':44,'save-fan':29,'save-weekend':9,'save-heart':31,'talk-talk':92,'talk-maker':97,'talk-fan':48,
 'talk-weekend':24,'talk-heart':36,'maker-maker':51,'maker-fan':4,'maker-weekend':17,'maker-heart':90,'fan-fan':72,'fan-weekend':27,
 'fan-heart':19,'weekend-weekend':83,'weekend-heart':41,'heart-heart':62,'night-lurk':64,'save-lurk':35,'talk-lurk':28,'maker-lurk':79,
 'fan-lurk':46,'weekend-lurk':14,'heart-lurk':52,'lurk-lurk':69,'night-ghost':11,'save-ghost':18,'talk-ghost':6,'maker-ghost':23,
 'fan-ghost':31,'weekend-ghost':8,'heart-ghost':40,'lurk-ghost':74,'ghost-ghost':3,'night-delete':77,'save-delete':2,'talk-delete':13,
 'maker-delete':61,'fan-delete':37,'weekend-delete':10,'heart-delete':45,'lurk-delete':82,'ghost-delete':34,'delete-delete':57,'night-filter':48,
 'save-filter':33,'talk-filter':16,'maker-filter':86,'fan-filter':43,'weekend-filter':26,'heart-filter':91,'lurk-filter':22,'ghost-filter':29,
 'delete-filter':66,'filter-filter':95,'night-food':71,'save-food':88,'talk-food':54,'maker-food':80,'fan-food':39,'weekend-food':76,
 'heart-food':60,'lurk-food':42,'ghost-food':20,'delete-food':36,'filter-food':73,'food-food':89,'night-reels':94,'save-reels':50,
 'talk-reels':62,'maker-reels':56,'fan-reels':47,'weekend-reels':70,'heart-reels':84,'lurk-reels':53,'ghost-reels':15,'delete-reels':41,
 'filter-reels':38,'food-reels':65,'reels-reels':78,'night-ex':93,'save-ex':55,'talk-ex':5,'maker-ex':30,'fan-ex':68,
 'weekend-ex':44,'heart-ex':1,'lurk-ex':96,'ghost-ex':24,'delete-ex':17,'filter-ex':12,'food-ex':49,'reels-ex':58,
 'ex-ex':87,'night-dm':90,'save-dm':63,'talk-dm':98,'maker-dm':72,'fan-dm':51,'weekend-dm':32,'heart-dm':75,
 'lurk-dm':27,'ghost-dm':0,'delete-dm':25,'filter-dm':41,'food-dm':81,'reels-dm':99,'ex-dm':83,'dm-dm':92,
 'night-second':67,'save-second':21,'talk-second':74,'maker-second':59,'fan-second':88,'weekend-second':19,'heart-second':85,'lurk-second':54,
 'ghost-second':9,'delete-second':46,'filter-second':64,'food-second':52,'reels-second':37,'ex-second':7,'dm-second':43,'second-second':70};
const pairOf=(a,b)=>[a,b].sort((p,q)=>ORDER.indexOf(p)-ORDER.indexOf(q)).join('-');
// lang 파일의 궁합 문구 한 줄: 앞-뒤|첫 줄|둘째 줄
const duoText=s=>Object.fromEntries(s.trim().split('\n').map(l=>{const[k,...v]=l.split('|');return[k,v]}));
// [점수, 첫 줄, 둘째 줄]. 예전 링크에만 나오는 유형이 끼면 두 유형의 설명을 한 줄씩 보여줌
const duoOf=(a,b)=>{const k=pairOf(a,b),[p,q]=k.split('-');return[SCORE[k],...L.duo[k]||[L.types[p][1],p===q?L.both:L.types[q][1]]]};
// 가장 잘 맞는 유형과 최악인 유형 (자기 자신 제외)
const matesOf=t=>{const r=ZIPS.filter(k=>k!==t).sort((a,b)=>SCORE[pairOf(t,b)]-SCORE[pairOf(t,a)]);return[r[0],r.at(-1)]};
