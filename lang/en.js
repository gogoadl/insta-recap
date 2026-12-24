LANG.en={
 name:'English',loc:'en-US',html:'en',
 disp:'"Gasoek One"',mid:'"Gasoek One"',hw:400,sans:'"Gothic A1"',css:'Gasoek+One&family=Gothic+A1:wght@500;800',
 brand:'Insta4Cuts',
 ui:{
  dexopen:'All types',title:'Your year<br>on Instagram',lead:'Add your Instagram ZIP file to see your activity type, your yearly recap and how well you match with a friend.',
  zipin:'Get started with a ZIP',resume:'Back to my recap',foot:'A personal project, not affiliated with Instagram or Meta',
  homego:'Home',maskt:'Hide names',swap:'New photos',video:'Story video',share:'Match',save:'Save',
  zclose:'Close',inappt:'This page is open inside another app, so you may not be able to choose a file. Open it in Chrome or Safari.',outside:'Open in browser',
  upt:'Choose ZIP file',ups:'Keep it zipped. Select all files if there are several',privacy:'Your data and photos are processed only in this browser. Direct messages are never opened.',zget:'Don’t have a ZIP file?',
  step2:'Tap <b>Create export</b> → <b>Export to device</b>. Set the format to <b>JSON</b> and the date range to <b>All time</b>. Include posts to see your photos.',
  appopen:'Open Instagram app',webopen:'Open the request page',later:'Save link',easy2:'Tap <b>Export to device</b> → <b>Start export</b>.',
  xh:'Activity types',xclose:'Close',nickt:'Name shown to your friend',nnote:'The link includes only your name, type, like count, peak hour and most active month. It doesn’t include accounts you liked or your original data.',zgo:'Share match link',ncancel:'Cancel',
  lnote:'Copy the text below to share it.',lclose:'Close',sound:'Turn sound on',vshare:'Share to Story',vsave:'Save video',vclose:'Close',save4:'Save all four as one image',save1:'Save this card only',sclose:'Close',dnote:'Press and hold the image, or right-click it, to save.',close:'Close'},
 aria:{lang:'Language',year:'Year',rail:'Recap cards',prev:'Previous card',next:'Next card',upbar:'ZIP reading progress'},
 startInv:'See our match',heroInv:n=>['You and '+n,'See your match'],leadInv:(n,t,z)=>`${n}’s type is ${t}${z?' (based on real activity)':''}. Add your ZIP file to see your match score.`,
 step3:'When it’s ready, download it <b>within 4 days</b> and add it here.',easy1:y=>`Tap <b>Open the request page</b> and log in. Your ${y} data and the JSON format are already selected.`,viaweb:'Use the web',viaapp:'Use the app',byhand:'Find it manually',easyback:'Quick request',
 zipT:'Add your ZIP file',howT:'How to get your ZIP',back:'Back',laterDone:'Link copied. Paste it somewhere safe',
 route:app=>(app=='ios'?'Tap <b>Open Instagram app</b>, then in Settings: ':app=='and'?'Tap <b>Open Instagram app</b>. If the export page doesn’t show: profile → menu → ':'On instagram.com: More → Settings → ')+'<b>Accounts Center</b> (or Meta Account) → <b>Your information and permissions</b> → <b>Export your information</b>',
 where:{ios:'Look under <b>Recents</b>. Not there? <b>Browse → Downloads</b>.',and:'Open the picker’s top-left menu and tap <b>Downloads</b>.',pc:'It’s usually in <b>Downloads</b>.',name:' The name starts with <b>instagram-</b>.'},keep:' Save it with <b>Save to Files → Downloads</b>.',
 busy:'Large files may take a while. Keep this screen on.',reading:'Reading your data',looking:'Analyzing your photos',
 done:(n,p,inv,bad)=>`Analyzed ${n} records${p?` and ${p} photos`:''}.${inv?' Your match score uses real activity too.':''}${bad?` (${bad} unreadable files skipped)`:''}`,
 err:{notzip:'This isn’t a ZIP, or the download didn’t finish.',html:'This export is in HTML. Request it again from Instagram in JSON format.',empty:'No readable activity found. Check that the export is JSON and includes likes.',old:'This browser can’t read ZIPs. Update Chrome or Safari to the latest version.',read:'Couldn’t read the file. Download the ZIP again and retry.',novideo:'This browser can’t make videos. Open this page in the latest Chrome or Safari.',video:'Couldn’t make the video. Refresh and try again.',share:'Couldn’t open the share sheet. Save the video, then post it to your story.'},
 making:'Making',vnote:{ios:"Tap Save Video in the share sheet to add it to Photos.",saved:"Download started. Check your gallery or Downloads.",ok:'In the share sheet, pick Instagram → Story. Music included.',app:'Saving may not work inside this app. Open the page in Chrome or Safari.',pc:'Open this page on your phone to share straight to Instagram.'},
 text:t=>`My Instagram activity type is "${t}". Add your ZIP file to see our match score.`,copied:'Link copied. Share it with a friend',
 me:'Me',you:'You',anon:'Anon',friend:'Friend',
 year:y=>String(y),mon:m=>['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m],date(m,d){return this.mon(m)+' '+d},dow:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
 hour:h=>(h%12||12)+(h<12?' AM':' PM'),tick:h=>(h%12||12)+(h<12?'am':'pm'),
 why:{night:p=>`${p} of activity is midnight to 6 AM`,save:p=>`${p} of activity is saves`,talk:p=>`${p} of activity is comments`,maker:p=>`${p} of activity is posts and stories`,fan:p=>`${p} of likes go to one account`,weekend:p=>`${p} of activity is on weekends`,lurk:n=>`${n} actions a day on average`,reels:p=>`${p} of likes are Reels`,heart:n=>`${n} likes`},
 like:{t:'Likes you gave this year',unit:'',avg:n=>`${n} a day on average`,sub:(c,s)=>`${c} comments, ${s} saves`,top:'Accounts you liked most',none:'No liked accounts found',n:n=>n,hid:i=>'Hidden account '+i},
 time:{t:'Most active month',h:'Peak hour'},day:{t:'Most active day',n:n=>`${n} actions in one day`},
 type:{t:'Your activity type',good:n=>'Best match: '+n,bad:n=>'Most different: '+n},
 photo:{t:'Your year in photos',tone:'Photo colors by month',pose:[['Front view','A classic portrait'],['Side angle','A slight tilt'],['Close-up','A closer look'],['Full view','From a distance']],
  rank:(i,w)=>i?`#${i+1} ${w} photo`:`Your ${w} photo`,dark:['A darker mood','darkest'],vivid:['Vivid colors','most vivid'],gray:['Muted tones','most muted'],bright:['Bright and clear','brightest'],
  dawn:['Late-night post',(h,m)=>`Posted at ${h.replace(' ',`:${String(m).padStart(2,'0')} `)}`],gap:[n=>`First in ${n} days`,'Your return to posting'],long:[n=>`${n}-character caption`,'Your longest caption'],burst:[n=>`${n} posts in one day`,d=>'Posted on '+d],first:['First post',d=>d+', the start of your year'],twin:['A similar pair','Two photos that look alike'],
  any:[['A moment to remember','From your year'],['Everyday life','From your year'],['Worth another look','From your year'],['A shared moment','From your year']]},
 best:{t:'Your top 3 posts',n:n=>n+' interactions',parts:['Likes','Comments','Saves','Shares'],empty:['No post yet','Your next top post'],kind:{post:'post',story:'story',reel:'reel'}},
 match:{t:'Your Instagram match',real:' (real activity)',pts:n=>n+'%',rows:[n=>n+' likes',h=>'Active at '+h,m=>'Most active in '+m]},
 v:{who:n=>n+'’s Instagram',mine:'My Instagram',hook:'Year in review',duo:'Our match score',like:'Likes given this year',avg:n=>`${n} a day on average`,thief:'Most liked accounts',nobody:'No accounts',rank:i=>'#'+i,dayN:n=>n+' in one day',month:m=>`Most active in ${m}`,my:'My activity type',drum:['3','2','1'],end:'See your own'},
 ask:[["Watching Reels","Viewing stories","Checking viewers","Resting"],["Liking","Long comments","Replying later","Sharing with friends"],["Food photos","Live updates","Saving places","Eating right away"],["Several accounts","Search history","Unedited photos","Deleted posts"]],
 old:[['Morning','Afternoon','Evening','Late night'],['Likes','Saves','Comments','Posting','Viewing'],['A little every day','Mostly weekends','Favorite accounts']],
 both:'You use Instagram in similar ways',
 types:{"night":["Night Owl","Most active late at night"],
  "save":["Collector","Saves posts worth keeping"],
  "talk":["Conversationalist","Connects through comments"],
  "maker":["Creator","Shares everyday moments often"],
  "fan":["Devoted Fan","Supports one account consistently"],
  "weekend":["Weekend User","Most active on weekends"],
  "heart":["Supporter","Shows appreciation with likes"],
  "lurk":["Quiet Observer","Enjoys content without leaving a trace"],
  "ghost":["Relaxed Replier","Takes time to respond"],
  "delete":["Curator","Regularly tidies up posts"],
  "filter":["Photo Editor","Edits photos with care"],
  "food":["Food Photographer","Captures every meal"],
  "reels":["Reels Explorer","Enjoys watching Reels"],
  "ex":["Detail Seeker","Notices even small updates"],
  "dm":["Reels Sharer","Sends friends Reels they may like"],
  "second":["Multi-Account User","Uses an account for each purpose"]},
 duo:duoText(`
night-night|You’re both active late at night|An easy time to catch up
night-save|One is active at night|The other saves posts for later
night-talk|Comments continue late into the night|The conversation rarely stops
night-maker|Even late-night stories|Get an early view
night-fan|Your hours and interests differ|Try sharing what you each enjoy
night-weekend|You’re active at different times|Planning ahead will help
night-heart|Late-night posts still get a like|A simple way to stay in touch
save-save|You both have long saved lists|Try visiting one saved place together
save-talk|One saves, the other comments|Start a conversation with a saved post
save-maker|One shares useful posts|The other saves them
save-fan|You collect different things|Try comparing your saved lists
save-weekend|You both leave things for later|Set aside time on the weekend
save-heart|One saves and the other likes|You show interest in different ways
talk-talk|You both enjoy the comments|Your communication styles are very similar
talk-maker|Every new post gets a comment|You encourage each other
talk-fan|Once you find a shared topic|The conversation can go on
talk-weekend|Weekday comments get weekend replies|Allow some time for a response
talk-heart|Long comments are answered with likes|You express yourselves differently
maker-maker|You both post often|Remember to respond to each other’s posts
maker-fan|You follow different accounts closely|Share your news directly
maker-weekend|Stories expire before they’re seen|Save important ones as highlights
maker-heart|New posts get a quick like|A consistently supportive match
fan-fan|You’re both devoted to a favorite|Even better if it’s the same one
fan-weekend|There’s little time to share interests|Take time to talk on the weekend
fan-heart|One goes deep, the other goes wide|Your interests vary in scope
weekend-weekend|You’re both free on weekends|A good time to get together
weekend-heart|A week of posts is liked at once|Expect more weekend notifications
heart-heart|You often like each other’s posts|Try leaving a comment next time
night-lurk|You may be online at the same time|Try sending the first message
save-lurk|You both browse quietly|Share a post you enjoyed
talk-lurk|One speaks up, the other observes|No reply doesn’t mean it wasn’t seen
maker-lurk|Every post is quietly viewed|A loyal audience behind the scenes
fan-lurk|One shares, the other listens|They may know more than you expect
weekend-lurk|You’re each waiting to hear first|Start with a simple hello
heart-lurk|You like posts at very different rates|It doesn’t mean a lack of interest
lurk-lurk|You already know each other’s news|Comfortable without saying much
night-reels|You both watch late into the night|Great for trading recommendations
save-reels|One watches, the other collects|Plenty of recommendations to share
talk-reels|One Reel starts a conversation|You may meet in the comments
maker-reels|One creates, the other watches|Be the first to view a new video
fan-reels|Your favorites are different|You may discover something new
weekend-reels|Weekends are ideal for watching Reels|You enjoy a similar pace
heart-reels|You both enjoy a variety of Reels|You may get similar recommendations
lurk-reels|You both prefer to watch|Share a Reel you enjoyed
reels-reels|You enjoy Reels in the same way|Your recommendations should match well
`)};
