const button = document.querySelector('.menu-btn');
const links = document.querySelector('.nav-links');
const languageButtons = document.querySelectorAll('.language-switch button');
const creators = [...document.querySelectorAll('.creator')];
const searchInput = document.querySelector('#profileSearch');
const filterButtons = document.querySelectorAll('.filter-chips button');

const profileSlugs = ['luna-valentina','aria-noir','sofia-rae','ella-blonde','kiera','kira-chen','layla-kelly','rae','lily-adrianne','nephilim','tams','phoebe-harris'];
const profileIntros = [
  'Silky fashion sets, late-night drops and a playful VIP diary.',
  'After-dark glamour with teasing previews and personal replies.',
  'Sun-soaked lifestyle moments, flirty reels and weekly live sessions.',
  'Soft blonde glamour, polished photo sets and surprise midnight posts.',
  'Confident curves, candid bedroom style and an irresistibly warm vibe.',
  'Editorial looks meet intimate behind-the-scenes updates.',
  'Fitness energy, bold outfits and subscriber-only video check-ins.',
  'Cosplay fantasies, custom themes and a mischievous sense of humor.',
  'Classic glamour with elegant lingerie styling and fresh weekly albums.',
  'Dark romance, alternative beauty and atmospheric private stories.',
  'Beauty rituals, close-up portraits and sweet one-to-one attention.',
  'Playful travel diaries, beach looks and spontaneous live moments.'
];
creators.forEach((creator, index) => {
  creator.style.setProperty('--rank', `'${String(index + 1).padStart(2, '0')}'`);
  const meta = creator.querySelector('.creator-meta');
  const action = document.createElement('a');
  action.className = 'profile-action'; action.href = `creator/${profileSlugs[index]}.html`; action.textContent = 'View profile';
  const intro = document.createElement('p');
  intro.className = 'creator-intro'; intro.textContent = profileIntros[index];
  meta.appendChild(intro);
  meta.appendChild(action);
});

const curatedProfiles = [
  ['Dani Wilde','alluring-01.avif','Lingerie · Auckland','312K','NEW','Emerald lace, intimate selfies and a confident girl-next-door spark.','07'],
  ['Marita Yara','alluring-02.avif','Lifestyle · Dubai','288K','RISING','Elegant curves, mirror moments and softly teasing daily updates.','08'],
  ['Sophie Alice','alluring-03.avif','Outdoor · Melbourne','271K','POPULAR','Sunny bikini energy, natural beauty and relaxed private chats.','09'],
  ['Lily Rae','alluring-04.avif','Glamour · Miami','254K','TRENDING','Close-up glamour, lace looks and new photo stories every week.','10'],
  ['Princess Yana','alluring-05.avif','Lingerie · Prague','238K','NEW','Daring black-lace styling with playful themed drops after dark.'],
  ['Charlotte Rose','alluring-06.avif','Glamour · Sydney','221K','EDITOR PICK','Red-hot mirror sets, polished curves and attentive fan replies.'],
  ['Lily V','alluring-07.avif','Lifestyle · London','204K','ONLINE','A silky, spontaneous diary with warm close-ups and flirty notes.'],
  ['Miss Noire','alluring-08.avif','Boudoir · Berlin','196K','RISING','Moody boudoir scenes, mysterious storytelling and private previews.'],
  ['Bella Treatz','alluring-09.avif','Curves · Brisbane','181K','POPULAR','Body-positive confidence, outdoor looks and cheerful daily posts.'],
  ['Bunny Spit','alluring-10.avif','Alternative · Toronto','174K','NEW','Dark-haired alt glamour, leather looks and cheeky cosplay energy.'],
  ['Eli Goth','alluring-11.avif','Alternative · São Paulo','163K','ONLINE','Tattooed after-dark style, bold silhouettes and exclusive room sets.'],
  ['Lacy Fields','alluring-12.avif','Country · Queensland','151K','NEW','Country-girl attitude, daring farm looks and playful weekend drops.']
];
const downloadedProfiles = (globalThis.downloadedCreatorProfiles || []).map(profile => [
  profile.name,
  profile.image,
  `${profile.category} · ${profile.city}`,
  profile.followers,
  profile.badge,
  profile.intro
]);
const extraProfiles = [...curatedProfiles, ...downloadedProfiles];
let extraLoaded = 0;
const loadMoreButton = document.querySelector('#loadMoreCreators');
const creatorCount = document.querySelector('#creatorCount');
function loadMoreProfiles() {
  const batchSize = matchMedia('(max-width: 600px)').matches ? 2 : 4;
  const batch = extraProfiles.slice(extraLoaded, extraLoaded + batchSize);
  batch.forEach((profile, offset) => {
    const article = document.createElement('article');
    article.className = 'creator c-demo';
    article.style.setProperty('--rank', `'${String(13 + extraLoaded + offset).padStart(2, '0')}'`);
    const media = profile[6]
      ? `<video class="creator-video" data-src="assets/videos/creator-preview-${profile[6]}.mp4" muted loop playsinline preload="none" poster="assets/videos/creator-preview-${profile[6]}.png" aria-label="${profile[0]} creator video preview"></video>`
      : `<img src="assets/creators/${profile[1]}" alt="${profile[0]} demonstration profile" loading="lazy">`;
    article.innerHTML = `<span class="hot">${profile[4]}</span><div class="creator-photo has-photo">${media}</div><div class="creator-meta"><div><h3>${profile[0]} <b>✓</b></h3><p>${profile[2]}</p></div><span>${profile[3]}</span><p class="creator-intro">${profile[5]}</p><a class="profile-action" href="#download">Get Soluu</a></div>`;
    document.querySelector('.creator-grid').appendChild(article); creators.push(article);
    article.querySelectorAll('.creator-video').forEach(video => { addCallPreviewChrome(video); videoObserver.observe(video); });
  });
  extraLoaded += batch.length;
  if (creatorCount) creatorCount.textContent = `Showing ${12 + extraLoaded} of ${12 + extraProfiles.length} profiles`;
  if (extraLoaded >= extraProfiles.length && loadMoreButton) { loadMoreButton.textContent = 'You have seen every creator'; loadMoreButton.disabled = true; }
  filterProfiles();
}
loadMoreButton?.addEventListener('click', loadMoreProfiles);
if (loadMoreButton) {
  const loadObserver = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting || extraLoaded >= extraProfiles.length) return;
    loadMoreButton.classList.add('is-loading');
    setTimeout(() => {
      loadMoreProfiles();
      loadMoreButton.classList.remove('is-loading');
      if (extraLoaded >= extraProfiles.length) loadObserver.disconnect();
    }, 220);
  }, { rootMargin: '0px 0px 120px', threshold: .05 });
  loadObserver.observe(loadMoreButton);
}

function filterProfiles() {
  const query = (searchInput?.value || '').trim().toLowerCase();
  const active = document.querySelector('.filter-chips button.active')?.dataset.filter || 'all';
  creators.forEach((creator, index) => {
    const text = creator.textContent.toLowerCase();
    const matchesQuery = !query || text.includes(query);
    const matchesFilter = active === 'all' || (active === 'online' && index !== 8) || (active === 'vietnam' && index < 3) || (active === 'new' && (text.includes('new') || text.includes('rising')));
    creator.hidden = !(matchesQuery && matchesFilter);
  });
}
searchInput?.addEventListener('input', filterProfiles);
filterButtons.forEach(filter => filter.addEventListener('click', () => { filterButtons.forEach(item => item.classList.toggle('active', item === filter)); filterProfiles(); }));

const translations = { vi: {
  '.nav-links a:nth-child(1)': 'Creator', '.nav-links a:nth-child(2)': 'Xếp hạng', '.nav-links a:nth-child(3)': 'Hướng dẫn',
  '.nav-cta': 'Tải ứng dụng', '.hero h1': 'Tìm những creator<br><em>đáng để theo dõi.</em>',
  '.hero-copy > p': 'Khám phá hồ sơ nổi bật, nội dung miễn phí, tên tuổi thịnh hành và cập nhật độc quyền trong một nơi.',
  '.hero .text-link': 'Khám phá bảng xếp hạng <b>↘</b>', '.creator-showcase .section-heading h2': 'Creator miễn phí<br>nổi bật hiện nay',
  '.creator-showcase .section-heading > p': 'Danh sách được chọn lọc gồm creator nổi bật, hồ sơ miễn phí và những gương mặt đang thịnh hành.',
  '.discover .section-heading h2': 'Khám phá. Theo dõi.<br>Kết nối gần hơn.',
  '.discover .section-heading > p': 'Xem hồ sơ miễn phí, theo dõi nội dung độc quyền, xem live và gọi video khi creator hỗ trợ.',
  '.center-heading h2': 'Cách tốt hơn để tìm creator.', '.center-heading > p': 'Bảng xếp hạng chọn lọc, bộ lọc hữu ích và nhiều cách kết nối hơn.',
  '.feature-grid article:nth-child(1) h3': 'Xếp hạng chọn lọc', '.feature-grid article:nth-child(2) h3': 'Cập nhật độc quyền',
  '.feature-grid article:nth-child(3) h3': 'Kết nối video', '.safety-card h2': 'Khám phá với<br>sự tự tin hơn.',
  '.safety-card p': 'Xác minh độ tuổi, kiểm duyệt hồ sơ và công cụ báo cáo giúp việc khám phá an toàn hơn.',
  '.download-copy h2': 'Creator bạn yêu thích,<br>tất cả trong một nơi.',
  '.download-copy p': 'Sắp có mặt trên App Store. Tham gia sớm để khám phá và theo dõi creator tại Việt Nam.',
  '.download-copy .button': 'Đăng ký truy cập sớm'
}};
const englishCopy = {};
Object.keys(translations.vi).forEach(selector => { const el = document.querySelector(selector); if (el) englishCopy[selector] = el.innerHTML; });
languageButtons.forEach(langButton => langButton.addEventListener('click', () => {
  const lang = langButton.dataset.lang;
  document.documentElement.lang = lang;
  languageButtons.forEach(item => item.classList.toggle('active', item === langButton));
  Object.keys(translations.vi).forEach(selector => { const el = document.querySelector(selector); if (el) el.innerHTML = lang === 'vi' ? translations.vi[selector] : englishCopy[selector]; });
}));

button.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

links.addEventListener('click', (event) => {
  if (event.target.matches('a')) {
    links.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: .14 });

const creatorVideos = document.querySelectorAll('.creator-video');
function addCallPreviewChrome(video) {
  const frame = video.closest('.creator-photo');
  if (!frame || frame.querySelector('.creator-pip')) return;
  const pip = document.createElement('span');
  pip.className = 'creator-pip';
  pip.innerHTML = '<span class="pip-camera-off" aria-hidden="true"><i></i></span><small>YOU</small>';
  const state = document.createElement('span');
  state.className = 'creator-call-state';
  state.innerHTML = '<i></i> 1:1 PREVIEW';
  frame.append(pip, state);
}
const videoObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const video = entry.target;
    if (entry.isIntersecting) {
      if (!video.src) video.src = video.dataset.src;
      video.play().catch(() => {});
    } else video.pause();
  });
}, { rootMargin: '0px', threshold: .22 });
creatorVideos.forEach(video => { addCallPreviewChrome(video); videoObserver.observe(video); });

document.querySelectorAll('.creator, .bento-card, .feature-grid article, .safety-card').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});
