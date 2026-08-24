const callProfiles = {
  'luna-valentina': ['Luna Valentina', 'assets/videos/creator-preview-01.png'], 'aria-noir': ['Aria Noir', 'assets/creators/aria.webp'],
  'sofia-rae': ['Sofia Rae', 'assets/videos/creator-preview-02.png'], 'ella-blonde': ['Ella Blonde', 'assets/creators/ella-blonde.avif'],
  'kiera': ['Kiera', 'assets/videos/creator-preview-03.png'], 'kira-chen': ['Kira Chen', 'assets/creators/kira-chen.avif'],
  'layla-kelly': ['Layla Kelly', 'assets/videos/creator-preview-04.png'], 'rae': ['Rae', 'assets/creators/rae.avif'],
  'lily-adrianne': ['Lily Adrianne', 'assets/videos/creator-preview-05.png'], 'nephilim': ['Nephilim', 'assets/creators/nephilim.avif'],
  'tams': ['Tams', 'assets/videos/creator-preview-06.png'], 'phoebe-harris': ['Phoebe Harris', 'assets/creators/phoebe-harris.avif']
};
const requestedCreator = new URLSearchParams(location.search).get('creator');
const creatorKey = callProfiles[requestedCreator] ? requestedCreator : 'luna-valentina';
const [creatorName, creatorPhoto] = callProfiles[creatorKey];
const profileUrl = `creator/${creatorKey}.html`;
document.title = `${creatorName} — Video Call Preview`;
document.querySelector('[data-call-name]').textContent = creatorName;
const callPhoto = document.querySelector('[data-call-photo]'); callPhoto.src = creatorPhoto; callPhoto.alt = `${creatorName} video call preview`;
document.querySelector('[data-exit-preview]').href = profileUrl;
const toast = document.querySelector('[data-call-toast]');
Object.assign(toast.style,{position:'fixed',zIndex:'20',left:'50%',bottom:'26px',transform:'translate(-50%,20px)',padding:'11px 17px',borderRadius:'99px',background:'#fff',color:'#43204e',fontSize:'12px',fontWeight:'800',boxShadow:'0 12px 35px #0007',opacity:'0',pointerEvents:'none',transition:'.2s'});
function showToast(message) { toast.textContent = message; toast.style.opacity = '1'; toast.style.transform = 'translate(-50%,0)'; clearTimeout(showToast.timer); showToast.timer = setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translate(-50%,20px)'; }, 1600); }
document.querySelector('[data-call-control="hangup"]').addEventListener('click', () => location.href = profileUrl);
document.querySelector('[data-call-control="gift"]').addEventListener('click', () => showToast('Open Soluu to send a gift'));
['mute', 'camera'].forEach(control => document.querySelector(`[data-call-control="${control}"]`).addEventListener('click', event => { const active = event.currentTarget.getAttribute('aria-pressed') !== 'true'; event.currentTarget.setAttribute('aria-pressed', String(active)); event.currentTarget.style.background = active ? '#fff' : ''; event.currentTarget.style.color = active ? '#5c286d' : ''; showToast(control === 'mute' ? (active ? 'Microphone muted' : 'Microphone on') : (active ? 'Camera off' : 'Camera on')); }));
