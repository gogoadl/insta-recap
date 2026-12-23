// index.html이 부르는 파일 주소에 내용 해시를 붙인다. 배포 직후 옛 파일과 새 파일이 섞여 읽히는 걸 막음
// node tests/version.js          맞는지 검사
// node tests/version.js --write  해시 다시 쓰기
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),H=path.join(R,'index.html'),old=fs.readFileSync(H,'utf8');
const now=old.replace(/(types\.js|video\.mjs|lang\/\w+\.js)\?v=\w+/g,(_,f)=>f+'?v='+require('crypto').createHash('sha256').update(fs.readFileSync(path.join(R,f))).digest('hex').slice(0,8));
if(process.argv[2]==='--write'){fs.writeFileSync(H,now);console.log('version updated')}
else if(now!==old||(old.match(/\?v=\w{8}/g)||[]).length!==6){console.error('버전이 안 맞아요. node tests/version.js --write 를 실행하세요.');process.exit(1)}else console.log('version ok');
