const profiles={
  'luna-valentina':{name:'Luna Valentina',image:'luna.webp',tag:'TOP 1%',city:'Ho Chi Minh City',category:'Fashion',followers:'1.8M',rating:'4.9',posts:'326',about:'A fashion-forward creator known for polished evening looks, playful live updates and a warm, confident on-camera presence.'},
  'aria-noir':{name:'Aria Noir',image:'aria.webp',tag:'TRENDING',city:'Hanoi',category:'Nightlife',followers:'986K',rating:'4.8',posts:'281',about:'Late-night style, city stories and a relaxed personality make Aria one of the most-watched new profiles in Vietnam.'},
  'sofia-rae':{name:'Sofia Rae',image:'sofia.webp',tag:'LIVE',city:'Da Nang',category:'Lifestyle',followers:'742K',rating:'4.9',posts:'214',about:'Sofia mixes sunny lifestyle content with candid updates and frequent live moments from the coast.'},
  'ella-blonde':{name:'Ella Blonde',image:'ella-blonde.avif',tag:'NEW DROP',city:'London',category:'Beauty',followers:'631K',rating:'4.7',posts:'198',about:'Beauty routines, glamorous shoots and friendly behind-the-scenes updates from a fast-rising creator.'},
  'kiera':{name:'Kiera',image:'kiera.avif',tag:'POPULAR',city:'Los Angeles',category:'Lifestyle',followers:'892K',rating:'4.8',posts:'303',about:'Easygoing lifestyle stories, travel diaries and a steady stream of polished exclusive updates.'},
  'kira-chen':{name:'Kira Chen',image:'kira-chen.avif',tag:'TOP 3%',city:'Vancouver',category:'Fashion',followers:'817K',rating:'4.9',posts:'247',about:'Minimal fashion, beauty details and thoughtful conversations with an international audience.'},
  'layla-kelly':{name:'Layla Kelly',image:'layla-kelly.avif',tag:'LIVE',city:'Sydney',category:'Fitness',followers:'765K',rating:'4.8',posts:'225',about:'An energetic mix of fitness, beach lifestyle and upbeat live sessions.'},
  'rae':{name:'Rae',image:'rae.avif',tag:'RISING',city:'Toronto',category:'Cosplay',followers:'698K',rating:'4.7',posts:'184',about:'Colorful character looks, creative sets and an active community built around imagination.'},
  'lily-adrianne':{name:'Lily Adrianne',image:'lily-adrianne.avif',tag:'NEW DROP',city:'Manchester',category:'Glamour',followers:'654K',rating:'4.8',posts:'207',about:'Classic glamour with modern styling, plus regular photo sets and personal updates.'},
  'nephilim':{name:'Nephilim',image:'nephilim.avif',tag:'EXCLUSIVE',city:'Berlin',category:'Alternative',followers:'612K',rating:'4.7',posts:'176',about:'Alternative fashion, dark editorial moods and a distinctly artistic visual identity.'},
  'tams':{name:'Tams',image:'tams.avif',tag:'TRENDING',city:'Amsterdam',category:'Beauty',followers:'584K',rating:'4.8',posts:'191',about:'Beauty, travel and spontaneous daily updates with a bright and approachable tone.'},
  'phoebe-harris':{name:'Phoebe Harris',image:'phoebe-harris.avif',tag:'FAN FAVORITE',city:'Brighton',category:'Travel',followers:'529K',rating:'4.9',posts:'169',about:'Coastal travel, relaxed fashion and authentic conversations with a loyal audience.'}
};
const key=document.body.dataset.profile;const p=profiles[key]||profiles['luna-valentina'];
const videoPosters={'luna-valentina':'01','sofia-rae':'02','kiera':'03','layla-kelly':'04','lily-adrianne':'05','tams':'06'};
if(videoPosters[key])p.image=`videos/creator-preview-${videoPosters[key]}.png`;
document.title=`${p.name} — Melo Creator Profile`;
document.querySelectorAll('[data-name]').forEach(x=>x.textContent=p.name);
document.querySelectorAll('[data-city]').forEach(x=>x.textContent=p.city);
document.querySelectorAll('[data-category]').forEach(x=>x.textContent=p.category);
document.querySelectorAll('[data-tag]').forEach(x=>x.textContent=p.tag);
document.querySelectorAll('[data-followers]').forEach(x=>x.textContent=p.followers);
document.querySelectorAll('[data-rating]').forEach(x=>x.textContent=p.rating);
document.querySelectorAll('[data-posts]').forEach(x=>x.textContent=p.posts);
document.querySelectorAll('[data-about]').forEach(x=>x.textContent=p.about);
const profileImage=p.image.startsWith('videos/')?`../assets/${p.image}`:`../assets/creators/${p.image}`;
document.querySelectorAll('[data-photo]').forEach(x=>{x.src=profileImage;x.alt=`${p.name} creator portrait`});
document.querySelectorAll('[data-preview]').forEach((x,i)=>x.style.backgroundImage=`url('${profileImage}')`);
document.querySelectorAll('.follow-btn').forEach(x=>{x.dataset.store=/Android/i.test(navigator.userAgent)?'android':'ios';x.target='_blank';x.rel='noopener';x.textContent='Follow in Soluu'});
document.querySelectorAll('.video-btn').forEach(x=>x.href=`../video-call.html?creator=${encodeURIComponent(key)}`);
const appPromoStyle=document.createElement('link');appPromoStyle.rel='stylesheet';appPromoStyle.href='../app-promo.css';document.head.appendChild(appPromoStyle);
const appPromoScript=document.createElement('script');appPromoScript.src='../app-promo.js?v=3';document.body.appendChild(appPromoScript);
