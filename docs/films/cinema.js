'use strict';
const $=s=>document.querySelector(s);
const root='https://github.com/pbrau014/dwbot3-downloads/releases/download/admiralty-films-v1/';
const video=$('#player'), start=$('#start'), cc=$('#cc'), pace=$('#pace'), names=['complete','1','2','3','4','5','6','7','8'];
let selected=-1, cur=-1, captions=false, track, chapterButtons=[], assembled='';
function make(tag,cls,txt){
 const node=document.createElement(tag); if(cls)node.className=cls;
 if(txt!==undefined)node.textContent=txt; return node;
}
function clock(s){return [Math.floor(s/3600),Math.floor(s/60)%60,Math.floor(s)%60].map(n=>('0'+n).slice(-2)).join(':')}
function fileSize(n){return n>=1e9?(n/1e9).toFixed(2)+' GB':(n/1e6).toFixed(0)+' MB'}
function title(i){return i?'Book '+films[i].roman+' · '+films[i].title:'Complete edition'}
function asset(n,txt){const a=make('a','',txt);a.href=root+n;return a}
function captionStatus(){cc.setAttribute('aria-pressed',String(captions));cc.title=captions?'Turn English captions off':'Turn English captions on'}
function applyCC(){
 if(track){track.track.mode=captions?'showing':'hidden';captionStatus()}
}
cc.onclick=()=>{captions=!captions;applyCC()};
video.textTracks.addEventListener('change',()=>{
 if(track && track.readyState!==3 && video.textTracks[0]===track.track){
  captions=track.track.mode==='showing';captionStatus()
 }
});
function applySpeed(){video.defaultPlaybackRate=video.playbackRate=Number(pace.value);video.preservesPitch=true}
pace.onchange=applySpeed;
function warn(s){$('#problem').textContent=s;$('#problem').hidden=!s}
function play(){
 start.hidden=true;
 video.play().catch(e=>{if(e.name!=='AbortError'){start.hidden=false;warn('Playback could not start here. Try the play button again or download this film and its captions below.')}})
}
start.onclick=play;
video.addEventListener('playing',()=>{warn('');start.hidden=true});
video.addEventListener('error',()=>{if(video.getAttribute('src')){start.hidden=false;warn('The stream was interrupted. Reload the page or use the MP4 download link.')}});
function highlight(){
 const toc=films[selected].toc;let idx=0;
 while(idx+1<toc.length && toc[idx+1].at<=video.currentTime)idx++;
 if(idx===cur)return;
 if(chapterButtons[cur])chapterButtons[cur].removeAttribute('aria-current');
 cur=idx;const b=chapterButtons[cur];b.setAttribute('aria-current','true');
 const box=$('#chapters');
 if(!box.matches(':hover')&&!box.matches(':focus-within')){
  const rb=b.getBoundingClientRect(),rl=box.getBoundingClientRect();
  if(rb.top<rl.top||rb.bottom>rl.bottom)box.scrollTop+=rb.top-rl.top-10
 }
}
let showingCredits=false;
function syncUrl(){
 const u=new URL(location.href);u.searchParams.set('film',names[selected]);u.hash='watch';
 if(showingCredits)u.searchParams.set('start','credits');else u.searchParams.delete('start');
 $('#tab').href=u.href;return u
}
function select(i,fromClick=false,credits=false){
 showingCredits=i===0&&credits;$('#credits').hidden=i!==0;
 if(i<0||i>8)return;
 const f=films[i];selected=i;cur=-1;video.pause();warn('');
 video.replaceChildren();video.poster='cover-'+i+'.jpg';
 video.src=root+f.base+'.mp4'+(i===0?'?edition=finale':'');video.setAttribute('aria-label',title(i));
 track=make('track');track.kind='captions';track.srclang='en';track.label='English';
 track.src='captions-'+i+'.vtt'+(i===0?'?edition=finale':'');track.onerror=()=>warn('The English caption track could not load. The SRT download is available below.');
 video.append(track);video.load();if(showingCredits)video.currentTime=f.toc[77].at;applySpeed();applyCC();
 start.textContent=i?'▶  Play Book '+f.roman:showingCredits?'▶  Play dance credits':'▶  Play complete film';start.hidden=false;
 $('#title').textContent=title(i);$('#summary').textContent=f.summary;
 $('#now').textContent=(i?'BOOK '+f.roman:'BOOKS I–VIII')+'   /   '+clock(f.time)+'   /   1080p';
 $('#count').textContent=(i?f.toc.length+' chapters':'77 chapters + closing credits')+'  ·  '+clock(f.time);
 $('#prev').disabled=i===0;$('#next').disabled=i===8;
 $('#mp4').href=root+f.base+'.mp4';$('#mp4').textContent='↓ MP4 · '+fileSize(f.size);$('#srt').href=root+f.base+'.srt';
 const nav=$('#chapters');nav.replaceChildren();nav.scrollTop=0;
 chapterButtons=f.toc.map((c,j)=>{
  const li=make('li'),b=make('button'),first=make('span'),small=make('span','chapter',c.book);
  first.append(small,c.title);b.append(first,make('time','',clock(c.at)));li.append(b);nav.append(li);
  b.onclick=()=>{
   if(video.readyState===0){video.addEventListener('loadedmetadata',()=>{if(selected===i)video.currentTime=c.at},{once:true})}
   else video.currentTime=c.at;
   play();if(innerWidth<791)video.scrollIntoView({block:'center'})
  };return b
 });
 highlight();document.querySelectorAll('.card').forEach((b,n)=>b.setAttribute('aria-current',String(n+1===i)));
 const u=syncUrl();
 if(fromClick){history.pushState({},'',u);video.scrollIntoView({block:'center'});start.focus({preventScroll:true});play()}
}
$('#prev').onclick=()=>select(selected-1,true);$('#next').onclick=()=>select(selected+1,true);
$('#credits').onclick=()=>chapterButtons[77].click();
$('#whole').onclick=e=>{e.preventDefault();select(0,true)};
films.forEach((f,i)=>{
 if(i){
  const b=make('button','card'),img=make('img'),info=make('span','info');
  img.src='cover-'+i+'.jpg';img.alt='';img.width=1280;img.height=720;img.loading='lazy';
  info.append(make('span','no','BOOK '+f.roman+'   /   '+clock(f.time)),make('span','booktitle',f.title),make('span','syn',f.summary),make('span','nowplay','▶  Play book'));
  b.append(img,info);b.onclick=()=>select(i,true);$('#shelf').append(b)
 }
 const row=make('div','row'),t=make('div'),links=make('div','links');
 t.append(make('b','',i?f.roman:'I–VIII'),i?f.title:'Complete edition');
 const m=asset(f.base+'.mp4','↓ MP4 · '+fileSize(f.size));m.id='book-'+i;
 const c=asset(f.base+'.srt','↓ SRT');m.setAttribute('aria-label',title(i)+' MP4');c.setAttribute('aria-label',title(i)+' captions');
 links.append(m,c);row.append(t,links);$('#downloads-list').append(row)
});
$('#captions').href=root+'Admiralty-Captions.zip';$('#sums').href=root+'SHA256SUMS.txt';
async function downloadBatch(complete){
 const all=$('#all'),everything=$('#everything'),msg=$('#download-status');all.disabled=everything.disabled=true;
 const list=films.map((f,i)=>$('#book-'+i)).slice(1);
 if(complete)list.push($('#book-0'),$('#captions'));
 try{
  for(const [index,link] of list.entries()){
   msg.textContent='Requesting file '+(index+1)+' of '+list.length+'. Allow multiple downloads if prompted.';
   link.click();await new Promise(r=>setTimeout(r,2100))
  }
  msg.textContent=list.length+' downloads requested. Check your browser’s downloads and use the individual links for any files it blocked.'
 }finally{all.disabled=everything.disabled=false}
}
$('#all').onclick=()=>downloadBatch(false);
$('#everything').onclick=()=>downloadBatch(true);
parts.forEach((p,i)=>$('#parts').append(asset(p.name,'↓ Part '+(i+1)+' · '+fileSize(p.size))));
$('#parts').append(asset('Admiralty-Original.srt','↓ Original SRT'));
const files=$('#files'),save=$('#save'),msg=$('#join');
files.onchange=async()=>{
 save.hidden=true;if(assembled){URL.revokeObjectURL(assembled);assembled=''}
 files.disabled=true;
 try{
  const picks=Array.from(files.files).sort((a,b)=>a.name.slice(-3).localeCompare(b.name.slice(-3)));
  if(picks.length!==parts.length)throw Error('Select all '+parts.length+' parts together.');
  for(let i=0;i<parts.length;i++){
   const f=picks[i],spec=parts[i];
   if(f.size!==spec.size)throw Error('Check the size and name of part '+(i+1)+'.');
   for(let n=0;n<spec.blocks.length;n++){
    msg.textContent='Checking part '+(i+1)+' of '+parts.length+' · '+Math.floor(100*n/spec.blocks.length)+'%';
    const piece=await f.slice(n*blockSize,(n+1)*blockSize).arrayBuffer();
    const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',piece)),b=>b.toString(16).padStart(2,'0')).join('');
    if(digest!==spec.blocks[n])throw Error('Check part '+(i+1)+'. Its contents do not match the master.')
   }
  }
  assembled=URL.createObjectURL(new Blob(picks,{type:'video/mp4'}));save.href=assembled;save.download='Admiralty-Original.mp4';save.hidden=false;
  msg.textContent='All parts verified. Save the original MP4 before leaving this page.'
 }catch(e){msg.textContent=e.message}
 finally{files.disabled=false}
};
function fromUrl(){const qs=new URL(location.href).searchParams,id=Math.max(0,names.indexOf(qs.get('film')));const end=id===0&&qs.get('start')==='credits';if(id!==selected||end!==showingCredits)select(id,false,end)}
window.addEventListener('popstate',fromUrl);
video.ontimeupdate=highlight;fromUrl();

