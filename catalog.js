document.documentElement.dataset.catalogStarted = 'yes';
const downloadedCreatorFiles = [
  'architect.avif','babaswrld.avif','baby_nicolexo.avif','bunnyyspit.avif','charsuncensored.avif','danielle_888.avif',
  'eligoth99.avif','ellablonde.avif','ellarose19.avif','ellierose-2.avif','ellierose.avif','emccarthy.avif',
  'faceless_tits.avif','faithryder.avif','farmgirllacy.avif','foxxyninjaog.avif','freetattooedmissjordan.avif','honeybee.avif',
  'image-2.webp','image-3.webp','image.webp','itsbellatreatz.avif','itsthatkiwigirl.avif','katyasun.avif',
  'kelseynz.avif','kiera-2.avif','kiera.avif','kirachen.avif','laylakellyvip.avif','lexiwhyte88.avif',
  'lilcutieraee-2.avif','lilcutieraee.avif','lilyadrianne.avif','lilyyy92y51.avif','lonelynephilim.avif','marita_yara.avif',
  'miss.avif','myprettylittlefilth.avif','nzcouple15.avif','only_tams8-2.avif','only_tams8.avif','phoebeharris.avif',
  'shicx.avif','slimthiccmick.avif','sophoalicexo.avif','tee-rouble.avif','user1814722.avif','veroaguasss.avif',
  'vibewithusnz-2.avif','vibewithusnz.avif','virgin_lily.avif','vvelvetkitty.jpg','waiwaiz.avif','ximenahotxxx.avif',
  'xxx_zarita-2.avif','xxx_zarita.avif','yesenianorieg.avif','yessica_castaneda.avif','yoourpriincess-2.avif','yoourpriincess.avif'
];

const creatorNameOverrides = {
  'image-2.webp':'Satin Noire','image-3.webp':'Blue Siren','image.webp':'Pink Fantasy',
  'nzcouple15.avif':'NZ After Dark','vibewithusnz.avif':'Vibe With Us','vibewithusnz-2.avif':'Vibe With Us VIP',
  'only_tams8.avif':'Tams Only','only_tams8-2.avif':'Tams After Hours','xxx_zarita.avif':'Zarita X',
  'xxx_zarita-2.avif':'Zarita Unlocked','yoourpriincess.avif':'Your Princess','yoourpriincess-2.avif':'Princess VIP'
};

const alluringIntros = [
  'A magnetic private diary filled with daring looks, late-night drops and close fan attention.',
  'Flirty previews, confident curves and new after-dark moments waiting beyond the feed.',
  'Soft glamour by day, irresistible energy by night, with intimate updates every week.',
  'Bold styling, playful eye contact and exclusive photo stories made to keep you curious.',
  'A tempting mix of candid selfies, dressed-up fantasies and subscriber-only surprises.',
  'Sultry sets, spontaneous videos and the kind of personal replies fans remember.',
  'Teasing angles, fearless confidence and fresh premium moments released throughout the week.',
  'Elegant, provocative and never predictable—follow for the next private reveal.',
  'A playful escape into lingerie looks, secret shoots and warm one-to-one chemistry.',
  'Unfiltered confidence, irresistible poses and exclusive drops made for returning fans.'
];
const creatorCategories = ['Glamour','Lingerie','Lifestyle','After Dark','Curves','Alternative','Couples','Cosplay'];
const creatorCities = ['London','Sydney','Auckland','Miami','Berlin','Toronto','Prague','Melbourne','Hanoi','Ho Chi Minh City'];

function creatorDisplayName(file) {
  if (creatorNameOverrides[file]) return creatorNameOverrides[file];
  return file.replace(/\.[^.]+$/,'').replace(/-2$/,' VIP').replace(/[_-]+/g,' ').replace(/\d+/g,'').trim().replace(/\b\w/g, letter => letter.toUpperCase());
}

globalThis.downloadedCreatorProfiles = downloadedCreatorFiles.map((file, index) => ({
  name: creatorDisplayName(file),
  image: `downloads/${file}`,
  category: creatorCategories[index % creatorCategories.length],
  city: creatorCities[index % creatorCities.length],
  badge: ['18+ NEW','TRENDING','AFTER DARK','FAN FAVORITE','VIP PICK'][index % 5],
  followers: `${148 + index * 9}K`,
  intro: alluringIntros[index % alluringIntros.length]
}));
document.documentElement.dataset.catalogCount = String(globalThis.downloadedCreatorProfiles.length);
