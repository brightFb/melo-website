const MELO_APP_LINKS = {
  appStore: 'https://apps.apple.com/us/app/soluu-live-voice-video/id6751105936',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.iencravke.ceinwink&gl=QA'
};

document.querySelectorAll('[data-store="ios"]').forEach(link => link.href = MELO_APP_LINKS.appStore);
document.querySelectorAll('[data-store="android"]').forEach(link => link.href = MELO_APP_LINKS.googlePlay);
