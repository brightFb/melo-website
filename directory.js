const people = [
  ['luna-valentina','Luna Valentina','luna.webp','Fashion','Ho Chi Minh City','TOP 1%',true,'Silky fashion sets, late-night drops and a playful VIP diary.'],
  ['aria-noir','Aria Noir','aria.webp','Nightlife','Hanoi','TRENDING',true,'After-dark glamour with teasing previews and personal replies.'],
  ['sofia-rae','Sofia Rae','sofia.webp','Lifestyle','Da Nang','LIVE',true,'Sun-soaked moments, flirty reels and weekly live sessions.'],
  ['ella-blonde','Ella Blonde','ella-blonde.avif','Beauty','London','NEW',true,'Soft blonde glamour and polished surprise midnight posts.'],
  ['kiera','Kiera','kiera.avif','Lifestyle','Los Angeles','POPULAR',true,'Confident curves, candid style and an irresistibly warm vibe.'],
  ['kira-chen','Kira Chen','kira-chen.avif','Fashion','Vancouver','TOP 3%',true,'Editorial looks meet intimate behind-the-scenes updates.'],
  ['layla-kelly','Layla Kelly','layla-kelly.avif','Fitness','Sydney','LIVE',true,'Fitness energy, bold outfits and subscriber video check-ins.'],
  ['rae','Rae','rae.avif','Cosplay','Toronto','RISING',true,'Cosplay fantasies, custom themes and mischievous humor.'],
  ['lily-adrianne','Lily Adrianne','lily-adrianne.avif','Glamour','Manchester','NEW',true,'Classic glamour, elegant lingerie styling and fresh albums.'],
  ['nephilim','Nephilim','nephilim.avif','Alternative','Berlin','EXCLUSIVE',true,'Dark romance, alternative beauty and atmospheric stories.'],
  ['tams','Tams','tams.avif','Beauty','Amsterdam','TRENDING',true,'Beauty rituals, close-up portraits and sweet attention.'],
  ['phoebe-harris','Phoebe Harris','phoebe-harris.avif','Travel','Brighton','FAVORITE',true,'Playful travel diaries, beach looks and spontaneous lives.'],
  ['demo','Dani Wilde','alluring-01.avif','Lingerie','Auckland','NEW',false,'Emerald lace, intimate selfies and a confident spark.'],
  ['demo','Marita Yara','alluring-02.avif','Lifestyle','Dubai','RISING',false,'Elegant curves, mirror moments and teasing daily updates.'],
  ['demo','Sophie Alice','alluring-03.avif','Outdoor','Melbourne','POPULAR',false,'Sunny bikini energy, natural beauty and relaxed chats.'],
  ['demo','Lily Rae','alluring-04.avif','Glamour','Miami','TRENDING',false,'Close-up glamour, lace looks and weekly photo stories.'],
  ['demo','Princess Yana','alluring-05.avif','Lingerie','Prague','NEW',false,'Daring black-lace styling with playful themed drops.'],
  ['demo','Charlotte Rose','alluring-06.avif','Glamour','Sydney','EDITOR PICK',false,'Red-hot mirror sets, polished curves and attentive replies.'],
  ['demo','Lily V','alluring-07.avif','Lifestyle','London','ONLINE',false,'A silky diary with warm close-ups and flirty notes.'],
  ['demo','Miss Noire','alluring-08.avif','Boudoir','Berlin','RISING',false,'Moody boudoir scenes, mystery and private previews.'],
  ['demo','Bella Treatz','alluring-09.avif','Curves','Brisbane','POPULAR',false,'Body-positive confidence, outdoor looks and daily posts.'],
  ['demo','Bunny Spit','alluring-10.avif','Alternative','Toronto','NEW',false,'Dark-haired alt glamour, leather looks and cosplay energy.'],
  ['demo','Eli Goth','alluring-11.avif','Alternative','São Paulo','ONLINE',false,'Tattooed after-dark style and exclusive room sets.'],
  ['demo','Lacy Fields','alluring-12.avif','Country','Queensland','NEW',false,'Country-girl attitude, daring looks and weekend drops.']
];

(globalThis.downloadedCreatorProfiles || []).forEach(profile => {
  people.push([
    'demo', profile.name, profile.image, profile.category, profile.city,
    profile.badge, false, profile.intro
  ]);
});

const list = document.querySelector('#directoryList');
const search = document.querySelector('#directorySearch');
const category = document.querySelector('#directoryCategory');
const more = document.querySelector('#directoryMore');
const count = document.querySelector('#directoryCount');
let visibleCount = 9;

function filtered() {
  const query = (search.value || '').toLowerCase();
  const selected = (category.value || 'all').toLowerCase();
  return people.filter(person => (!query || person.join(' ').toLowerCase().includes(query)) && (selected === 'all' || person[3].toLowerCase() === selected));
}

function render() {
  const matches = filtered();
  const shown = (search.value || category.value !== 'all') ? matches : matches.slice(0, visibleCount);
  list.innerHTML = '';
  shown.forEach((person, index) => {
    const card = document.createElement('article');
    card.className = 'directory-card';
    const href = person[6] ? `creator/${person[0]}.html` : 'index.html#download';
    const label = person[6] ? 'Open her profile →' : 'Unlock this profile →';
    card.innerHTML = `<img src="assets/creators/${person[2]}" alt="${person[1]} ${person[6] ? 'creator' : 'demonstration'} portrait" loading="lazy"><span class="rank">#${String(index + 1).padStart(2,'0')} · ${person[5]}</span><span class="online"></span><div class="directory-info"><h2>${person[1]}</h2><p class="directory-tags">${person[3]} · ${person[4]}</p><p class="directory-bio">${person[7]}</p><a href="${href}">${label}</a></div>`;
    list.appendChild(card);
  });
  count.textContent = `Showing ${shown.length} of ${matches.length} profiles`;
  more.hidden = shown.length >= matches.length;
}

function loadMore() { visibleCount = Math.min(visibleCount + 6, people.length); render(); }
search.addEventListener('input', render);
category.addEventListener('change', render);
more.addEventListener('click', loadMore);
document.querySelector('#clearFilters').addEventListener('click', () => { search.value = ''; category.value = 'all'; visibleCount = 9; render(); });
const autoLoader = new IntersectionObserver(entries => { if (entries[0].isIntersecting && !more.hidden) loadMore(); }, { rootMargin: '120px' });
autoLoader.observe(more);
render();
