// =============================================
//  O'LIM GENERATORI — Core Logic
// =============================================

const SCENARIOS = [
  // === Texnologiya / AI ===
  { emoji: "🤖", text: "Uyingdagi aqlli muzlatgich bilan bahslashib, u sening fiziologik ehtiyojlaringdan ko'ra burger rasmini ko'proq sevishini isbotlaganida, hayajondan to'xtaysan." },
  { emoji: "📱", text: "Telefoningdagi AI yordamchi sening hazillaringga kulmaslikka qaror qilib, senga 47 bet tushuntirma yozib beradi. Xatni o'qib tulib, qotib qolasan." },
  { emoji: "🚗", text: "O'z-o'zidan yuradigan mashinang seni 'Manzil: Do'kon' o'rniga 'Manzil: Falsafiy fikr' degan joyga olib boradi va u yerdan qaytishni rad etadi." },
  { emoji: "💻", text: "47 yil 'Holim yaxshi, rahmat!' deb yozib kelganingdan so'ng, ChatGPT seni 'Haqiqatan ham yaxshimisan?' deb so'raganda, hissiy zo'riqishdan arenani tark etasan." },
  { emoji: "🔋", text: "Elektr skootering 'akku quvvati 1%' deb ogohlantiradi. Shu lahza xuddi o'zing ham 1% quvvat qolganini his qilasan — va ikkalingiz ham bir vaqtda o'chib ketasiz." },
  { emoji: "🎮", text: "Onlayn o'yindagi 14 yoshli raqibing seni 'noob' deb ataydi. Bu seni shunchalik chuqur hayron qoldiradiki, tabiat qonunlari ruxsat bermasdan boshqa variantlar qolmaydi." },
  { emoji: "🖨️", text: "Printer bilan 73-marta 'nega chiqarmayapsan?' deb bahslashayotganda, printer oxiri javob beradi. Uning javobi seni o'zi bilan birga olib ketadi." },

  // === Oziq-ovqat ===
  { emoji: "🍌", text: "Banan po'stiga sirpanib, o'zingni musofir sayyoraliklarga ko'rsataman deb yiqilib tushasan va ular seni 'eng qiziq Yer mavjudoti' sifatida olib ketishadi." },
  { emoji: "🍕", text: "Pizzaning so'nggi bo'lagini kimdir boshqasi olganini ko'rasan. Shok haddan oshib, organizmingni qayta ishga tushirishning iloji bo'lmaydi." },
  { emoji: "☕", text: "Ertalabki birinchi qahvangni ichishdan oldin birov senga 'Gap qilaylik' deydi. Toqatsizlikdan yer yutadi." },
  { emoji: "🌶️", text: "Dunyoning eng o'tkir qalampirini eysan va og'zingdan chiqqan bug' bilan iqlim o'zgarishiga hissa qo'shib, Guinness rekordlariga kirasanu, lekin kitob kelganida seni topmaydilar." },
  { emoji: "🍜", text: "Lagmonning oxirgi uchini uchrasida slurp qilib ichasan. Barcha 340 ko'z seni kuzatayotganini ko'rasan. Yer yutishni so'raysan — yer ham qabul qiladi." },
  { emoji: "🧃", text: "Sharbat qutisini terib ichayotganda to'satdan ichidagi suyuqlik tugaganini anglab, bo'sh havo udumini keltirib chiqarasan. Ovoz butun shaharga tarqaladi." },
  { emoji: "🍦", text: "Muzqaymoq do'koni oldida navbat turarkan, birov navbatni buzadi. Adolatga bo'lgan ishonching parchalanadi. Tibbiy tushuntirish yo'q." },

  // === Ijtimoiy hayot ===
  { emoji: "😂", text: "O'z hazilingga o'zing shunchalik qattiq kulasanki, nafas yo'ling 'Endi yetarli' degan qarorga keladi va sen afsonaviy tarzda sahnani tark etasan." },
  { emoji: "🙈", text: "Xabarni noto'g'ri odamga yuborganingni 3 soniyadan keyin tushunasan. O'sha 3 soniya abadiy davom etadi." },
  { emoji: "📸", text: "Gruppaviy fotoda ko'z yumib qolasan. Natijada 2000 yillik arxivlarda sening ko'z yumgan rasming 'Tarixiy rasmlar' bo'limida joylashadi va nomingni bilmaydilar." },
  { emoji: "🎤", text: "Karaokeda to'liq noto'g'ri ohangda kuylaysan, lekin o'zingcha juda zo'r deb hisoblaysan. Haqiqat senga mikrofon orqali yetib keladi." },
  { emoji: "🤝", text: "Tanishuvda qo'l berishni unutib, tirsak berishni ham unutib, avzoying uchib ketganini ko'rasan. 47 yil o'sha lahzani eslaysan, so'ng dam olish keladi." },
  { emoji: "💬", text: "Zoom qo'ng'iroqda 20 daqiqa gapirganingdan keyin mikrofon o'chirilgan bo'lganini anglaysan. Bu ma'lumot seni tekis qiladi." },

  // === Hayvonlar ===
  { emoji: "🦆", text: "Parka kelgach o'rdaklarga non tashlar ekan, biri sening ko'zingga to'g'ridan-to'g'ri qaraydi. Uning nazar tashlay olish qobiliyati seni o'sha joyda qotiradi." },
  { emoji: "🐈", text: "Mushukchang senga 3 yil davomida sovuq munosabatda bo'lgach, to'satdan qo'lingga kelib o'tiradi. Hayajondan yurak dosh berolmaydi." },
  { emoji: "🦜", text: "Toʻtigʻing senning barcha sirlaringni mehmonlarga ayta boshlaydi. Shu lahzada yer yutishni orzu qilasan — va bu safar orzung ushaladi." },
  { emoji: "🐝", text: "Baho teri allergiyasi bor ekanini bilmagan holda asalari iniga yaqinlashasanu tibbiy sabab sifatida 'go'zal tabiatga haddan oshiq qiziqish' deb yoziladi." },
  { emoji: "🦒", text: "Hayvonat bog'ida jirafa bo'yningga boshini qo'yadi. Bu shunchalik kutilmagan va mehribonki, organizmingda bu holatni qayta ishlash protseduralari yo'q bo'lib chiqadi." },

  // === Sport / Faoliyat ===
  { emoji: "🏃", text: "Yogani 'Juda oson ko'rinadi' deb boshlab, birinchi 'Downward Dog'da qolib ketasan. Qutqaruvchi kelib seni topishiga qadar falsafa qilasan." },
  { emoji: "🚴", text: "Velosipedda gelmetingni kiyib, qo'lqopingni takib, barcha jihozlaringni yig'ib, eshikdan chiqar ekan, yiqilib tushasan — hatto velosiped yo'q edi." },
  { emoji: "🏊", text: "Basseynda 'Men ham suzaman' deb sakraysanu, suv sening fikringga qo'shilmasligini isbotlaydi." },
  { emoji: "⛷️", text: "Tog' etagida 'Bu qiyalik menga ko'rinishicha oson' deysan. Tog' boshqa fikrda bo'ladi. Tog' g'olib chiqadi." },
  { emoji: "🥊", text: "Uyda boks mashqini qilib, ko'zgu oldida raqibingni mag'lub etasanu, ko'zgu qaytarish qilganida o'zingga shunchalik hayron qolasanki, ikkinchi raund boshlanmaydi." },

  // === Fan / Kosmos ===
  { emoji: "🚀", text: "Birinchi kosmik sayyohat chipta lotoreyasida yutib olasan. Musofir sayyoraliklarga 'Salom' deb birinchi so'zlaysan — ular tilni tushunadilar, lekin intonatsiyangga baho berib, seni muzeyga qo'yib ketadilar." },
  { emoji: "🌍", text: "Yerning dumaloqligiga hali ham ishonmaydiganlar bilan bahslashib, isbotlash uchun chetiga yetib borasan va... o'sha yerdan nazar tashlab turaverasan." },
  { emoji: "⚛️", text: "Kvant mexanikasini tushunib yetasan. Bu lahzada sening ongingda barcha zarralar bir vaqtda har joyda bo'la oladi. Shundan keyin sen ham." },
  { emoji: "🔭", text: "Teleskopdan qaraganda o'z uyingni ko'rib qolasan. Oynada birovni ko'rasan. Seni hisobga olmaganda uyda birov yo'q edi." },

  // === Musiqa / San'at ===
  { emoji: "🎵", text: "Qo'shiqning so'zi yoddan chiqib, 'hmm-hm-hm' deysan 47 yil, keyin uyg'onib qolasanu so'z esga tushadi. Hayajondan yurak ko'tara olmaydi." },
  { emoji: "🎸", text: "Guitar Heroda 'Expert' darajasini birinchi marta kechasi o'ynab o'tasanu, bu tasdiqlashning xursandchiligi haddan oshib ketadi." },
  { emoji: "🖼️", text: "Muzeyda noto'g'ri tomonga qarab turib, birov devorga ilingan rasming oldida foto olayotganini ko'rasan. Rasming muzeyga kirib qolgan edi. Bu fakt seni hayratda qoldiradi." },

  // === Ish / Ta'lim ===
  { emoji: "📊", text: "Taqdimot paytida fayl ochmay, tasodifan uy slaydlarini ko'rsatib qo'yasanu, shular orasida 'Chiqish strategiyam' deb nomlangan slayd bor edi." },
  { emoji: "✉️", text: "Shef haqida yozgan xatingni shefning o'ziga yuborasan. Reply tugmasi hayotingdagi eng qimmat tugma bo'lib chiqadi." },
  { emoji: "🎓", text: "Imtihon vaqtida qalam tushib ketadi. Uni olib turishda 47 sekund ketadi. O'sha 47 soniya sababli baholash farqlaydi. Bu ahvol senga 20 yil ta'sir qiladi, keyin tinchlanasan." },
  { emoji: "📝", text: "To do listingni yo'qotasan. Keyin to do listni topish uchun yangi to do list yozasan. Ikkinchi listni ham yo'qotasan. Bu jarayon abadiy davom etgandan ko'ra tugash afzal." },

  // === Uyda ===
  { emoji: "🧦", text: "Kir yuvish mashinangda bitta paypoq yo'qoladi. Uni izlash uchun uyingdagi hamma narsani ag'darasanu, yo'qolgan uchun topilmaydi. Ruhiy charchoq oxirigacha yetadi." },
  { emoji: "🪑", text: "Stulning oyog'i sening barmoqqa teyishini allaqachon bilasan — har doim. Bu gal ham xuddi shunday bo'ladi, faqat bu gal o'ng vaqtda chap barmoqqa." },
  { emoji: "🔑", text: "Eshikni qulflab, kalitni ichkarida qoldirasanu bundan 40 yil keyin ham o'sha ahvolni tushda ko'rasan. So'ng tushdan chiqolmay qolasan." },
  { emoji: "💡", text: "Tungi 3da to'satdan hayotiy g'oyani o'ylab topasan. Yozib qo'yishni unutasan. Ertalab faqat 'Juda zo'r g'oya edi' deb eslayman deb yashaysan. Bu g'oya seni tark etgan bo'ladi." },
  { emoji: "🚿", text: "Dush paytida hayot muammolariga ajoyib yechimlar topasan. Chiqar ekansanu hammasini unutasan. Hayot muammolari sen bilan birga qolishga qaror qiladi." },

  // === Transport ===
  { emoji: "🚌", text: "Avtobus eshigi ko'z oldingda yopiladi. Keyingisi 7 daqiqada keladi. O'sha 7 daqiqa hayotingdagi eng uzun 7 daqiqaga aylanadi va sen undan chiqolmaysan." },
  { emoji: "✈️", text: "Samolyotda o'rta o'rindiqni egallaysan. Ikki tomondan odamlar tirsak uchun kurashadi. 14 soatlik uchishda kurash seni emas, sen kurashni g'olib chiqarasan, lekin g'alabaning dardi o'tkir bo'ladi." },
  { emoji: "🚂", text: "Poyezdni 2 soniyaga kech qolasan. Uni ko'rasan, eshik yopiladi, ko'zlashasan. Poyezd jo'naydi. Sening ham jo'nab ketishing vaqti kelgan bo'ladi." },

  // === Maxsus absurd ===
  { emoji: "🌈", text: "Kamalak oxirida oltin topaman deb qazigan chuqurga o'zing yiqilib tushasan. Oltin yo'q, lekin seni topganlar 'U izlayotgan edi' deb yozib qo'yishadi." },
  { emoji: "🧠", text: "O'zingning hazilingga o'zing kulmasang ham, boshqalar shunday qattiq kuladiki, sen asosiy qahramon ekanligingni unutasan va tomoshabin sifatida ketasan." },
  { emoji: "🎲", text: "Hayotni o'yin deb bilganingdan so'ng, oxirgi atrofda 'Chance' kartasi chiqadi. Kartada 'Chiqish' deb yozilgan bo'ladi." },
  { emoji: "🏆", text: "Bir umr ikkinchi bo'lib kelgach, oxirgi musobaqada birinchi o'rinni egallaysan. Hayajon haddan oshib ketadi — bu gal tibbiy tasdiqlangan." },
  { emoji: "🌙", text: "Oy yorug'ida soya tashlamayotganingni payqaysan. Bu haqiqat seni 3 yil bezovta qiladi, so'ng tibbiy izoh topiladi, keyin sen topilmaysan." },
  { emoji: "🎩", text: "Sehrgar 'Shlyapamga kirasizmi?' deydi va sen 'Nima?' deyasan, lekin oyoqlaring allaqachon yo'lda bo'ladi." },
  { emoji: "📚", text: "Kitobxonlik klubida eng zerikarli kitob haqida 4 soat gapirasanu birov to'xtatmaydi. 5-soatda o'zing to'xtaysan — abadiy." },
  { emoji: "🎪", text: "Sirkda masxaraboz senga poy beradi. Siz ikki tomchi suv kabi bir xilsiz. Bu sirni aniqlash seni butunlay o'zgartirib yuboradi." },
  { emoji: "🍀", text: "Yashil barg topasanu 'Omad uchun' deb cho'ntakka solasan. Bir hafta o'tib barg sarg'ayadi. Omad ham shu paytda ketgan bo'ladi." },
  { emoji: "🔮", text: "Falbin sening kelajagingni ko'radi va kulimsiraydi. Seni tinchlantirish uchun 'Hammasi yaxshi bo'ladi' deydi. Bu gap so'zma-so'z to'g'ri chiqadi — chunki hech narsa bo'lmaydi." },
];

const LOADING_TEXTS = [
  "Yulduzlar maslahat bermoqda... 🌟",
  "Kelajak hisoblanmoqda... 🔮",
  "Taqdir fayllari yuklanmoqda... 📂",
  "Kosmik ma'lumotlar bazasi tekshirilmoqda... 🚀",
  "Paralel olam vazirligi bilan muzokaralar... 🌀",
  "Vaqt mashinkasi kalibrovka qilinmoqda... ⏰",
  "Oliy kuchlar maslahatda... ✨",
  "Ma'lumotlar hazil sifatida etiketlanmoqda... 🏷️",
];

// =============================================
//  Utility helpers
// =============================================

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// =============================================
//  Particle generator
// =============================================

function createParticles() {
  const container = document.querySelector('.particles');
  const colors = ['#a855f7', '#ec4899', '#ffd93d', '#6bcb77', '#60a5fa', '#f87171'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('span');
    el.classList.add('particle');
    const size = randInt(6, 22);
    el.style.cssText = `
      width:${size}px; height:${size}px;
      left:${randInt(2, 98)}%;
      background:${colors[i % colors.length]};
      animation-duration:${randInt(12, 28)}s;
      animation-delay:${randInt(0, 15)}s;
    `;
    container.appendChild(el);
  }
}

// =============================================
//  Core generation logic
// =============================================

function generateDeathYear(birthYear) {
  const currentYear = new Date().getFullYear();
  const minAge = 40;
  const maxAge = 130;
  const minYear = Math.max(birthYear + minAge, currentYear + 1);
  const maxYear = birthYear + maxAge;
  if (minYear > maxYear) return maxYear;
  return randInt(minYear, maxYear);
}

function generate(birthYear) {
  const deathYear = generateDeathYear(birthYear);
  const age = deathYear - birthYear;
  const scenario = pick(SCENARIOS);
  return { birthYear, deathYear, age, scenario };
}

// =============================================
//  DOM helpers
// =============================================

const inputEl     = document.getElementById('birthYear');
const generateBtn = document.getElementById('generateBtn');
const errorMsg    = document.getElementById('errorMsg');
const loadingCard = document.getElementById('loadingCard');
const loadingText = document.getElementById('loadingText');
const resultCard  = document.getElementById('resultCard');
const statsStrip  = document.getElementById('statsStrip');
const againBtn    = document.getElementById('againBtn');

// result display elements
const resBirthYear  = document.getElementById('resBirthYear');
const resDeathYear  = document.getElementById('resDeathYear');
const resAge        = document.getElementById('resAge');
const resEmoji      = document.getElementById('resEmoji');
const resScenario   = document.getElementById('resScenario');
const statLived     = document.getElementById('statLived');
const statCentury   = document.getElementById('statCentury');
const statGen       = document.getElementById('statGen');

function showError(msg) {
  errorMsg.textContent = '⚠️ ' + msg;
  errorMsg.classList.add('visible');
  inputEl.classList.add('error');
}

function clearError() {
  errorMsg.classList.remove('visible');
  inputEl.classList.remove('error');
}

function getGeneration(year) {
  if (year < 1946) return 'Bobo-avlod';
  if (year < 1965) return 'Baby Boomer';
  if (year < 1980) return 'X avlod';
  if (year < 1997) return 'Millennial';
  if (year < 2013) return 'Z avlod';
  return 'Alpha avlod';
}

function displayResult(data) {
  resBirthYear.textContent = data.birthYear;
  resDeathYear.textContent = data.deathYear;
  resAge.textContent       = data.age;
  resEmoji.textContent     = data.scenario.emoji;
  resScenario.textContent  = data.deathYear + '-yilda ' + data.scenario.text;

  statLived.textContent    = data.age + ' yil';
  statCentury.textContent  = Math.ceil(data.deathYear / 100) + '-asr';
  statGen.textContent      = getGeneration(data.birthYear);

  resultCard.classList.remove('visible');
  statsStrip.classList.remove('visible');

  void resultCard.offsetWidth; // trigger reflow for animation replay
  resultCard.classList.add('visible');
  statsStrip.classList.add('visible');
}

// =============================================
//  Main click handler
// =============================================

async function handleGenerate() {
  clearError();

  const raw = inputEl.value.trim();
  if (!raw) {
    showError('Tug\'ilgan yilingizni kiriting!');
    inputEl.focus();
    return;
  }

  const birthYear = parseInt(raw, 10);
  const currentYear = new Date().getFullYear();

  if (isNaN(birthYear) || String(birthYear) !== raw.replace(/\s/g, '')) {
    showError('Iltimos, faqat to\'rt xonali son kiriting!');
    inputEl.classList.add('error');
    return;
  }

  if (birthYear < 1900) {
    showError('1900-yildan oldin tug\'ilganmisiz? Ajoyib, lekin biz bunday ma\'lumotni qayta ishlashga hozir tayyor emasmiz!');
    return;
  }

  if (birthYear > currentYear) {
    showError('Kelgusidan kelganmisizmi? Tug\'ilgan yilingiz ' + currentYear + '-yildan katta bo\'lmasligi kerak!');
    return;
  }

  // Hide results, show loading
  resultCard.classList.remove('visible');
  statsStrip.classList.remove('visible');
  loadingCard.classList.add('visible');
  loadingText.textContent = pick(LOADING_TEXTS);
  generateBtn.disabled = true;

  // Fake async delay for drama
  await new Promise(r => setTimeout(r, randInt(1100, 1800)));

  loadingCard.classList.remove('visible');
  generateBtn.disabled = false;

  const data = generate(birthYear);
  displayResult(data);
}

// =============================================
//  Event Listeners
// =============================================

generateBtn.addEventListener('click', handleGenerate);

inputEl.addEventListener('keydown', e => {
  if (e.key === 'Enter') handleGenerate();
  clearError();
});

inputEl.addEventListener('input', clearError);

againBtn.addEventListener('click', () => {
  const raw = inputEl.value.trim();
  if (!raw) { inputEl.focus(); return; }
  const birthYear = parseInt(raw, 10);
  if (isNaN(birthYear)) return;
  const data = generate(birthYear);
  displayResult(data);
});

// =============================================
//  Init
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  inputEl.focus();
});
