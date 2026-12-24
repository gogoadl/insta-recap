LANG.en={
 name:'English',loc:'en-US',html:'en',
 disp:'"Gasoek One"',mid:'"Gasoek One"',hw:400,sans:'"Gothic A1"',css:'Gasoek+One&family=Gothic+A1:wght@500;800',
 brand:'Insta4Cuts',
 ui:{
  dexopen:'All types',title:'One ZIP.<br>Insta exposed.',lead:'Drop in your Instagram ZIP. Get your type, a four-cut recap and a friend match, all from real receipts.',
  zipin:'Use my ZIP',resume:'Back to my cards',foot:'A personal project, not affiliated with Instagram or Meta',
  homego:'Home',maskt:'Hide names',swap:'Swap pics',video:'Story video',share:'Match',save:'Save',
  zclose:'Close',inappt:'You opened this inside another app, so picking a file may not work. Open it in Chrome or Safari.',outside:'Open in browser',
  upt:'Choose ZIP file',ups:'Don’t unzip it. Got several? Pick them all',privacy:'Your data and photos stay in this browser. DMs are never opened.',zget:'I don’t have a ZIP yet',
  step2:'Tap <b>Create export</b> → <b>Export to device</b>. Set the format to <b>JSON</b> and the date range to <b>All time</b>. Keep posts included or you won’t get photo cuts.',
  appopen:'Open Instagram app',webopen:'Open the request page',later:'Save link',easy2:'Tap <b>Export to device</b> → <b>Start export</b>.',
  xh:'You’re one of these',xclose:'Close',nickt:'Name your friend will see',nnote:'The link only holds your name, type, like count, peak hour and busiest month. No accounts you liked, no raw data.',zgo:'Send match link',ncancel:'Close',
  lnote:'Copy the text below and send it.',lclose:'Close',sound:'Sound on',vshare:'Share to Story',vsave:'Save video',vclose:'Close',save4:'Save all four as one',save1:'Just this card',sclose:'Close',dnote:'Press and hold the image, or right-click it, to save.',close:'Close'},
 aria:{lang:'Language',year:'Year',rail:'Recap cards',prev:'Previous card',next:'Next card',upbar:'ZIP reading progress'},
 startInv:'Get our score',heroInv:n=>[n+' pulled up.','Your turn.'],leadInv:(n,t,z)=>`${n} is a ${t}${z?' (real data, no arguing)':''}. Drop your ZIP to see your score.`,
 step3:'When it’s ready, download it <b>within 4 days</b> and drop it here.',easy1:y=>`Tap <b>Open the request page</b> and log in. Your ${y} data and the JSON format are already picked.`,viaweb:'Use the web',viaapp:'Use the app',byhand:'Do it by hand',easyback:'Easy way',
 zipT:'Add your ZIP',howT:'Get your ZIP',back:'Back',laterDone:'Link copied. Paste it in your notes',
 route:app=>(app=='ios'?'Tap <b>Open Instagram app</b>, then in Settings: ':app=='and'?'Tap <b>Open Instagram app</b>. If the export page doesn’t show: profile → menu → ':'On instagram.com: More → Settings → ')+'<b>Accounts Center</b> (or Meta Account) → <b>Your information and permissions</b> → <b>Export your information</b>',
 where:{ios:'Look under <b>Recents</b>. Not there? <b>Browse → Downloads</b>.',and:'Open the picker’s top-left menu and tap <b>Downloads</b>.',pc:'It’s usually in <b>Downloads</b>.',name:' The name starts with <b>instagram-</b>.'},keep:' Save it with <b>Save to Files → Downloads</b>.',
 busy:'Big files take a bit. Keep this screen on.',reading:'Reading',looking:'Judging your pics',
 done:(n,p,inv,bad)=>`Went through ${n} records${p?` and ${p} photos`:''}. Yikes.${inv?' Match score is from real data too.':''}${bad?` (Skipped ${bad} unreadable files)`:''}`,
 err:{notzip:'This isn’t a ZIP, or the download didn’t finish.',html:'This export is in HTML. Request it again from Instagram in JSON format.',empty:'No readable activity found. Check that the export is JSON and includes likes.',old:'This browser can’t read ZIPs. Update Chrome or Safari to the latest version.',read:'Couldn’t read the file. Download the ZIP again and retry.',novideo:'This browser can’t make videos. Open this page in the latest Chrome or Safari.',video:'Couldn’t make the video. Refresh and try again.',share:'Couldn’t open the share sheet. Save the video, then post it to your story.'},
 making:'Making',vnote:{ios:"Tap Save Video in the share sheet to add it to Photos.",saved:"Download started. Check your gallery or Downloads.",ok:'In the share sheet, pick Instagram → Story. Music included.',app:'Saving may not work inside this app. Open the page in Chrome or Safari.',pc:'Open this page on your phone to share straight to Instagram.'},
 text:t=>`My Insta type is "${t}" and it's from my actual data. Let's see our score. Scared?`,copied:'Link copied. Go send it',
 me:'Me',you:'You',anon:'Anon',friend:'Friend',
 year:y=>String(y),mon:m=>['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m],date(m,d){return this.mon(m)+' '+d},dow:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
 hour:h=>(h%12||12)+(h<12?' AM':' PM'),tick:h=>(h%12||12)+(h<12?'am':'pm'),
 why:{night:p=>`${p} of activity is midnight to 6 AM`,save:p=>`${p} of activity is saves`,talk:p=>`${p} of activity is comments`,maker:p=>`${p} of activity is posts and stories`,fan:p=>`${p} of likes go to one account`,weekend:p=>`${p} of activity is on weekends`,lurk:n=>`${n} actions a day. Barely breathing`,reels:p=>`${p} of likes are Reels`,heart:n=>`${n} likes and counting`},
 like:{t:'Likes I gave this year',unit:'',avg:n=>`${n} a day`,sub:(c,s)=>`${c} comments, ${s} saves`,top:'Who robbed me of my likes',none:'No liked accounts found',n:n=>n,hid:i=>'Secret account '+i},
 time:{t:'The month I lived on Insta',h:'Peak hour'},day:{t:'My thumb’s worst day',n:n=>`${n} actions in one day. Help`},
 type:{t:'My Insta type this year',good:n=>'Best: '+n,bad:n=>'Worst: '+n},
 photo:{t:'My photo awards',tone:'Color of my pics by month',pose:[['Straight on','Not a passport pic'],['The angle','Just tilted my head'],['Too close','Personal space, please'],['Way back','A friend took this one']],
  rank:(i,w)=>i?`#${i+1} ${w} pic`:`My ${w} pic`,dark:['Turn a light on','darkest'],vivid:['Saturation: max','loudest'],gray:['Who took the color','grayest'],bright:['My eyes','brightest'],
  dawn:['Go to sleep',(h,m)=>`Posted at ${h.replace(' ',`:${String(m).padStart(2,'0')} `)}`],gap:[n=>`Gone ${n} days`,'Then came back with this'],long:[n=>`${n}-letter caption`,'More essay than photo'],burst:[n=>`${n} in one day`,d=>d+'. What happened?'],first:['Strong start',d=>d+', first post of the year'],twin:['Couldn’t pick one','Two nearly identical pics'],
  any:[['Ate that','No crumbs left'],['Valid','Filter or not, valid'],['Why this one','Even I don’t know'],['Just posted it','Reasons pending']]},
 best:{t:'Top 3 posts that popped off',n:n=>n+' reacts',parts:['Likes','Comments','Saves','Shares'],empty:['Empty spot','Next viral post'],kind:{post:'post',story:'story',reel:'reel'}},
 match:{t:'Our Insta match',real:' (real data)',pts:n=>n+'%',rows:[n=>n+' likes',h=>'On at '+h,m=>'Busiest in '+m]},
 v:{who:n=>n+'’s Insta',mine:'My Insta',hook:'fully exposed',duo:'Our match score',like:'Likes I gave this year',avg:n=>`that’s ${n} a day`,thief:'My like thieves',nobody:'Nobody. Oof',rank:i=>'#'+i,dayN:n=>n+' in one day',month:m=>`Basically lived here in ${m}`,my:'So my type is',drum:['wait','wait for','wait for it'],end:'Your turn'},
 ask:[["Endless Reels","Story binge","Checking viewers","Passed out"],["Liked, didn't look","Five-line comment","Didn't see it","Sent to the chat"],["Phone eats first","Going live","Saved it first","Just ate"],["Alt accounts","Search history","Unedited pic","Deleted posts"]],
 old:[['Morning','Afternoon','Evening','Late night'],['Likes','Saves','Comments','Posting','Lurking'],['A bit every day','Weekend binge','Same few accounts']],
 types:{"night":["3 AM Ghost","Handing tomorrow-me the L"],
  "save":["Save Hoarder","Saves everything, reopens nothing"],
  "talk":["Comment Goblin","Nobody asked. Showed up anyway"],
  "maker":["Story Spammer","Live coverage of lunch, by no demand"],
  "fan":["One-Fave Stan","They still don't know you exist"],
  "weekend":["Weekend Rotter","The activity log says no plans"],
  "heart":["Like Machine","Likes everything. Likes mean nothing"],
  "lurk":["Lurk Ninja","Saw it all. \"Oh, I missed that\""],
  "ghost":["Seen-Zone Ghost","Replies in 3 days, on stories in 3 min"],
  "delete":["Serial Deleter","Gone in 5 minutes. We all saw it"],
  "filter":["Filter Fraud","Friends introduce themselves in person"],
  "food":["Food Chiller","47 pics later, the ramen is cold"],
  "reels":["Reels Zombie","\"Five more minutes.\" The sun is up"],
  "ex":["Stalk Detective","Knows your ex's new dog's name"],
  "dm":["Reels Courier","20 sent a day, one \"lol\" back"],
  "second":["Alt Octopus","Forgot which account this is"]},
 duo:duoText(`
night-night|Matching eye bags|At least you're falling apart together
night-save|Got 7 Reels at 3 AM|Saved them all, replied to none
night-talk|Comment banter at 3 AM|You both have class at 8
night-maker|First viewer on every story|Says nothing. That's a fan
night-fan|One gave up sleep|One gave up a social life
night-weekend|Sent Tuesday, read Saturday|At this point it's personal
night-heart|Liked a 3-year-old pic at 4 AM|Say it was an accident. Please
save-save|"Let's go here" for 3 years|You two don't want to meet
save-talk|Got tagged, saved it, vanished|Just say you're broke
save-maker|Takes the food spots and leaves|You're not a friend, you're a free blog
save-fan|One saves what they'll never read|One saves who they'll never meet
save-weekend|"Later" meets "this weekend"|Neither is ever looking at it
save-heart|One saves without reading|One likes without reading. Zero readers
talk-talk|Chatting under someone else's post|OP: do you two not have DMs?
talk-maker|Attention seeker, attention supplier|A perfect economy
talk-fan|Nobody asked about your fave|Nobody asked for the comment either
talk-weekend|Tagged Monday, "lol" on Saturday|One "lol" is a declaration of war
talk-heart|Wrote five lines, got one heart|A wall would've said more
maker-maker|Both only talk about themselves|Two radios, zero listeners
maker-fan|All 30 stories skipped|You've been muted for months
maker-weekend|Shows up after the stories expire|"So what did you do?" Unreal
maker-heart|Post it, liked in 0.1 seconds|This is what friends are for
fan-fan|Same fave? Instant soulmates|Different fave? War
fan-weekend|Two-hour fave briefing every weekend|Nodding along, watching Reels
fan-heart|One only ever loves one account|One liked an insurance ad
weekend-weekend|Two people with no weekend plans|Neither will suggest hanging out
weekend-heart|99+ notifications, feeling famous|It was all the same person
heart-heart|A thousand likes each way|Do you know each other's names?
night-lurk|Only two people online at 3 AM|Both saw the green dot. Both said nothing
save-lurk|Neither leaves a trace|Friend or bot? Hard to say
talk-lurk|Tagged them, they went under|They read it. You can't prove it
maker-lurk|That one view was always them|Acts surprised in person
fan-lurk|Nodded through 3 hours of fave talk|Already knew all of it
weekend-lurk|Both waiting for the other to ask|It's been two years
heart-lurk|One likes all, one likes nothing|The algorithm gave up on both
lurk-lurk|You both see everything|You both know you both see everything
night-ghost|Sent a 3 AM essay|Got "omg" next Wednesday
save-ghost|One saves, one leaves you on seen|This chat is a museum
talk-ghost|One won't stop, one won't answer|Not a friendship, a meditation
maker-ghost|Ignores your DM, first on your story|Caught, and not even sorry
fan-ghost|Sent 47 comeback updates|Seen. Seen. Seen.
weekend-ghost|Replies Saturday, answered next Saturday|That's 26 chats a year
heart-ghost|One at least taps a heart|One can't even do that. Take the L
lurk-ghost|Last text: last year's birthday|Somehow fully up to date on each other
ghost-ghost|Both think the other one ghosted|You're both right
night-delete|Posted at night, gone by morning|You're the only witness
save-delete|You saved it. They deleted it|That's on you for befriending them
talk-delete|Deleted while you typed five lines|You weren't commenting today anyway
maker-delete|One deletes nothing, one everything|Together you make one normal person
fan-delete|Deleted a pic with your fave in it|They were in the background. Still counts
weekend-delete|Checked in Saturday, blank feed|Thought they moved out
heart-delete|You hit like, the post vanished|You just liked thin air
lurk-delete|Already saw what you deleted|Won't say it. The eyes say it
ghost-delete|One never replies|One never leaves a message to reply to
delete-delete|You both deleted your pic together|Legally, this friendship has no proof
night-filter|Up till 4 AM fixing a jawline|Sleep would've done more
save-filter|Saved 200 editing tutorials|Skill can't be saved
talk-filter|Commented "who is this?"|Blocked by sundown
maker-filter|One shoots, one edits|Great teamwork. No truth anywhere
fan-filter|Edits their fave like a pro|Posts you raw
weekend-filter|Friday's pics finished on Sunday|Memories delayed in shipping
heart-filter|Edited or not, instant like|Honestly, kind of beautiful
lurk-filter|Has already seen the original|Silence costs one pizza
ghost-filter|"Does this look natural?" Seen|No answer is the answer
delete-filter|3 hours editing, up for 3 minutes|That's performance art
filter-filter|Each edits only themselves|The door behind you is bent
night-food|Sent a ramen pic at 3 AM|That's not love, that's violence
save-food|One shoots it, one saves it|Nobody has been to the restaurant
talk-food|"Where is this?" 12 times|It's in the caption. Read
maker-food|Live from menu to receipt|The owner loves you two
fan-food|Fave's photocard at the table|Nobody has taken a bite yet
weekend-food|Three-hour wait for brunch|Plus 30 minutes for photos
heart-food|Liked the worst restaurant's pic|So now you're going again
lurk-food|Knows every spot, says "anywhere"|You pick, they say it's mid
ghost-food|"Dinner?" No reply|Then posts dinner. With someone else
delete-food|Deleting the pic isn't un-eating it|The calories stay up
filter-food|Smoothed the skin on a dumpling|Now it looks like a pearl
food-food|Overhead shot turf war|Verdict: reshoot
night-reels|"You up?" "Yep." Every night|Six hours of sleep, combined
save-reels|Watched it, saved it, watched it|New information: zero
talk-reels|Met in a Reels comment section|You were both "studying"
maker-reels|One makes them, one skips in 0.5s|Still counts as a view. Thanks
fan-reels|Fancam to cooking video in 1 swipe|Blame the algorithm, not me
weekend-reels|Whole weekend in bed, separately|Counting it as hanging out
heart-reels|Swipe, like, swipe, like|Olympic-level thumbs
lurk-reels|Online 9 hours a day|"I barely use Insta"
ghost-reels|200 Reels watched, 0 DMs opened|There's a red dot. It's me
delete-reels|Deleted the app for 10 minutes|Quit together, relapsed together
filter-reels|"We should film this"|Learned 3 seconds of it. Gave up
food-reels|Watched 300 recipe Reels|Both ordered delivery
reels-reels|Hang out, stare at own phones|Occasionally show each other. That's it
night-ex|Joint investigation, 3 AM|Suspect: your ex
save-ex|One keeps evidence, one solves it|Faster than forensics
talk-ex|Commented while stalking|Case closed. So is the friendship
maker-ex|Found you from a story background|Close your curtains
fan-ex|Knew about the dating rumor weeks ago|You two should run a tabloid
weekend-ex|Never asks about your weekend|Already knows
heart-ex|Liked it mid-stalk|It was from 3 years ago. Move abroad
lurk-ex|One makes no sound, one no mistakes|Expect a call from the CIA
ghost-ex|Ignoring them won't work|They screenshotted "active 1m ago"
delete-ex|Screenshotted before you deleted|Not a friend, a backup server
filter-ex|Found the unedited original|Lunch is on you. Forever
food-ex|Zoomed in on the spoon reflection|"So who were you with?"
reels-ex|Found a clue in the Reels likes|Neither of you knows how to rest
ex-ex|Background checks, then friends|At least you're both verified
night-dm|20 Reels at 3 AM|You watched them all. That's love
save-dm|Saves it. Never says they watched|Gets packages, never opens them
talk-dm|One Reel, 300 messages|Confirmed: neither has anything to do
maker-dm|Sends you your own story|"Seen this?" I posted it
fan-dm|Every Reel is their fave's fancam|You muted, not blocked. Growth
weekend-dm|A week of Reels, all on Saturday|There goes the weekend
heart-dm|Hearts it in 0.1 seconds|You didn't watch it. We know
lurk-dm|"Oh yeah, I saw that." A month later|You could've said so
ghost-dm|312 Reels sent, 0 replies|That's a donation. Take the L
delete-dm|Sent, unsent, sent, unsent|"What was that?" Three times a day
filter-dm|"Try this filter" every day|A tip or an insult? Unclear
food-dm|50 "let's go here" Reels|Places visited: the usual one
reels-dm|One sends, one never stops watching|Infinite dopamine unlocked
ex-dm|Evidence, live-streamed to your DMs|Lying to you two is impossible
dm-dm|Sent each other the same Reel at once|The algorithm thinks you're one person
night-second|Sad posts on the alt at 3 AM|Totally fine on main by morning
save-second|Saved it. On which account?|You lost a day looking
talk-second|Liked their own comment from the alt|A friend saw. Said nothing
maker-second|7 likes, 5 are from alts|One more is this friend. Loyalty
fan-second|Four fan accounts|Main is a cover for the parents
weekend-second|5 follow requests on Saturday|All the same person
heart-second|Finds every alt, likes every post|Fan club: one member
lurk-second|Stalking is for the alt|Same profile pic, though
ghost-second|Ignored? Tries another account|All 8 ignored. Take the L
delete-second|One deletes, one multiplies|Instagram's servers are tired
filter-second|A different face on every account|Even friends can't pick the real one
food-second|Food account, 11 followers|8 of them are you
reels-second|Trains an algorithm per account|Even pets get less care
ex-second|Found all 8 alts|Pretends not to know, out of pity
dm-second|Same Reel sent from 8 accounts|Can I report this as spam?
second-second|A 16-person group chat|There are two of you
`)};
