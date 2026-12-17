// Civil dates in Vietnam (UTC+7). Each pair is lunar 1/1 and non-leap 10/3.
// Cross-checked with Vietnamese lunar tables and independent astronomical calculations.
(() => {
  const lunar = [
    '02-17 04-26', '02-06 04-16', '01-26 04-04', '02-13 04-23', '02-02 04-12', // 2026
    '01-23 04-01', '02-11 04-19', '01-31 04-09', '02-19 04-28', '02-08 04-17', // 2031
    '01-28 04-06', '02-15 04-24', '02-04 04-13', '01-24 04-03', '02-12 04-20', // 2036
    '02-01 04-10', '01-22 04-29', '02-10 04-19', '01-30 04-07', '02-17 04-26', // 2041
    '02-06 04-15', '01-26 04-04', '02-14 04-22', '02-02 04-11', '01-23 04-01', // 2046
    '02-11 04-20', '02-01 04-09', '02-18 04-28', '02-08 04-17', '01-28 04-06', // 2051
    '02-15 04-24', '02-04 04-13', '01-24 04-02', '02-12 04-21', '02-02 04-10', // 2056
    '01-21 03-31', '02-09 04-19', '01-29 04-08', '02-17 04-26', '02-05 04-15', // 2061
    '01-26 04-04', '02-14 04-23', '02-03 04-11', '01-23 04-01', '02-11 04-20', // 2066
    '01-31 04-09', '02-19 04-27', '02-07 04-16', '01-27 04-05', '02-15 04-24', // 2071
    '02-05 04-13', '01-24 04-02', '02-12 04-21', '02-02 04-11', '01-22 03-30', // 2076
    '02-09 04-18', '01-29 04-07', '02-17 04-26', '02-06 04-14', '01-26 04-03', // 2081
    '02-14 04-22', '02-03 04-12', '01-24 04-01', '02-10 04-20', '01-30 04-09', // 2086
    '02-18 04-28', '02-07 04-16', '01-27 04-05', '02-15 04-24', '02-05 04-13', // 2091
    '01-25 04-02', '02-12 04-21', '02-01 04-11', '01-21 04-29', '02-09 04-18', // 2096
  ];
  const stems = 'Canh Tân Nhâm Quý Giáp Ất Bính Đinh Mậu Kỷ'.split(' ');
  const branches = 'Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi'.split(' ');
  const animals = 'Monkey Rooster Dog Pig Rat Buffalo Tiger Cat Dragon Snake Horse Goat'.split(' ');
  const day = 86400000;
  const vietnam = 7 * 3600000;
  const paris = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', month: '2-digit', day: '2-digit' });
  function easter(y) {
    // Gregorian computus.
    const a = y % 19, b = Math.floor(y / 100), c = y % 100;
    const h = (19*a+b-Math.floor(b/4)-Math.floor((b-Math.floor((b+8)/25)+1)/3)+15)%30;
    const l = (32+2*(b%4)+2*Math.floor(c/4)-h-c%4)%7;
    const n = h+l-7*Math.floor((a+11*h+22*l)/451)+114;
    return Date.UTC(y,Math.floor(n/31)-1,n%31+1);
  }
  function occasion(now) {
    const local = new Date(now + vietnam);
    const y = local.getUTCFullYear(), m = local.getUTCMonth(), d = local.getUTCDate();
    const date = Date.UTC(y,m,d), md = (m+1)*100+d;
    const row = lunar[y-2026];
    const event = (id, year=y) => ({id, year});
    if (row) {
      const [tet, kings] = row.split(' ').map(value=>Date.parse(y+'-'+value+'T00:00:00Z'));
      if (date >= tet-2*day && date <= tet+4*day) return event('tet');
      if (date === kings) return event('kings');
    }
    if (md === 430 || md === 501) return event('reunion');
    if (md >= 901 && md <= 903) return event('vietnam');
    if (md === 1124) return event('culture');
    if (paris.format(now) === '14/07') return event('france');
    if (date === easter(y)) return event('easter');
    if (md >= 1220 && md <= 1226) return event('christmas');
    if (md === 1231 || md <= 102) return event('newyear',md===1231?y+1:y);
    return null;
  }

  // Original miniature portraits. The order follows the Vietnamese zodiac.
  const path = d => '<path d="'+d+'"/>';
  const spot = (x,y,r=1.6) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="currentColor" stroke="none"/>';
  const eyes = spot(24,33)+spot(40,33);
  const nose = '<path fill="currentColor" d="M29 39h6l-3 3z"/>';
  const whiskers = path('M23 41 9 38m14 7-13 3m31-7 14-3m-14 7 13 3');
  const muzzle = path('M20 44Q20 38 32 38T44 44Q44 51 32 51T20 44Z')+spot(27,44)+spot(37,44);
  const chin = 'Q12 51 32 53Q52 51 51 34';
  const ears = path('M17 25C3 20 4 41 17 39M47 25C61 20 60 41 47 39');
  const art = {
    Monkey: ears+path('M13 34C12 19 23 14 29 14L27 9Q47 11 51 34M13 34'+chin+'M32 29C22 14 12 35 23 40Q19 50 32 53Q45 50 41 40C52 35 42 14 32 29ZM28 45Q32 48 36 45')+eyes+spot(32,39),
    Rooster: path('M18 45Q11 18 34 22Q49 22 47 37L43 50Q31 55 18 45ZM21 24C9 11 25 8 27 17C24 4 40 4 37 18C47 6 55 22 43 26M46 30 57 36 47 39M42 42C55 40 53 55 44 52Q37 50 42 42M17 33 8 44 17 42 13 50 22 48')+spot(37,31,2),
    Dog: path('M17 35Q14 15 32 15T47 35Q47 52 32 52T17 35ZM21 18Q10 10 7 34Q8 47 17 37M43 18Q54 10 57 34Q56 47 47 37M32 42Q28 48 25 44M32 42Q36 48 39 44')+eyes+nose,
    Pig: path('M13 34'+chin+'M13 34Q13 18 32 18T51 34M14 28 10 13Q21 12 24 19M50 28 54 13Q43 12 40 19')+eyes+muzzle,
    Rat: path('M19 30C0 32 9 5 23 13Q29 15 28 23M45 30C64 32 55 5 41 13Q35 15 36 23M17 34Q17 22 32 22T47 34Q42 51 32 52Q22 51 17 34Z')+eyes+whiskers+path('M29 46h6l-3 3Z'),
    Buffalo: path('M19 25Q5 24 6 9Q11 21 24 18Q32 15 40 18Q53 21 58 9Q59 24 45 25M19 25 22 40M45 25 42 40M19 26 8 28Q10 36 20 33M45 26 56 28Q54 36 44 33M27 21 32 25 37 21')+eyes+muzzle,
    Tiger: path('M13 34'+chin+'M13 34Q12 16 32 16T51 34M14 27C3 16 18 5 23 18M50 27C61 16 46 5 41 18M32 17V28M26 19 28 25M38 19 36 25M14 31 19 34M15 39 21 40M50 31 45 34M49 39 43 40M32 42Q28 48 25 45M32 42Q36 48 39 45')+eyes+nose,
    Cat: path('M13 34'+chin+'M13 34 14 12 26 22Q32 20 38 22L50 12 51 34M19 26 18 21 22 25M45 26 46 21 42 25M32 42Q30 47 27 45M32 42Q34 47 37 45')+eyes+nose+whiskers,
    Dragon: path('M23 22 14 9M18 15 10 14M41 22 50 9M46 15 54 14M20 38 10 32 16 30 10 21 23 24 32 14 41 24 54 21 48 30 54 32 44 38 41 45M20 38 23 45M19 28 27 31M45 28 37 31M23 42Q7 38 9 51M41 42Q57 38 55 51M26 50 32 56 38 50')+eyes+muzzle,
    Snake: path('M27 28C12 23 20 10 32 11Q46 10 46 21Q46 28 36 29C30 35 54 31 51 44C48 58 8 54 12 43Q14 38 23 38C15 53 49 45 37 41Q19 37 27 28ZM25 20 13 20M14 20 9 16M14 20 9 24M35 16 40 20 35 24')+spot(27,17),
    Horse: path('M13 44 24 28 24 15 31 20 37 10 39 21Q52 23 55 47L49 43 49 53 38 49 36 36 28 41 24 49Q19 54 13 44ZM39 21Q46 29 46 37M23 30 33 21M16 40 24 45')+spot(30,29)+spot(18,45),
    Goat: path('M23 24Q17 12 27 7Q25 16 30 21M41 24Q47 12 37 7Q39 16 34 21M19 27Q32 16 45 27L40 43 32 50 24 43ZM19 27 8 25Q10 35 21 33M45 27 56 25Q54 35 43 33M27 46 32 56 37 46')+eyes+nose,
    christmas: path('M32 13 19 29H25L15 40H22L11 51H53L42 40H49L39 29H45ZM32 51V56M32 4V12M28 8H36M13 14V22M9 18H17M50 10V18M46 14H54')+spot(30,27,2)+spot(36,37,2)+spot(27,44,2),
    newyear: path('M30 50Q28 33 18 26M34 50Q35 40 43 34M19 11V16M19 29V34M7 23H12M26 23H31M10 14 14 18M10 32 14 28M28 14 24 18M45 15V20M45 33V38M34 26H39M51 26H56M37 18 40 21M53 18 50 21M53 34 50 31M16 52H48')+spot(19,23)+spot(45,26),
    kings: path('M9 50H55M14 45H50M18 45V33M46 45V33M26 45V33M38 45V33M10 30Q18 32 23 25H41Q46 32 54 30L48 35H16ZM16 21Q24 22 32 12Q40 22 48 21L44 25H20ZM32 8V13M23 51 20 56M41 51 44 56'),
    reunion: path('M7 46Q32 37 57 46M12 52Q32 46 52 52M19 42V32H45V42M23 32V22H41V32M26 22V15H38V22M32 15V7L42 10 32 12M14 37H8V44M50 37H56V44M28 41V36H36V41'),
    france: path('M32 6V12M28 27 32 12 36 27M26 27H38V31H26ZM28 31 24 39M36 31 40 39M21 39H43V43H21ZM23 43 15 54H23Q32 39 41 54H49L41 43M10 54H54M14 13V21M10 17H18M48 9V17M44 13H52'),
    vietnam: '<path fill="currentColor" stroke="none" d="M32 9 37 25 54 25 40 35 45 51 32 41 19 51 24 35 10 25 27 25Z"/>',
    culture: path('M32 49Q8 31 32 10Q56 31 32 49ZM32 49Q12 48 12 21Q21 23 24 30M32 49Q52 48 52 21Q43 23 40 30M32 49Q11 55 5 35L15 36M32 49Q53 55 59 35L49 36M19 55H45'),
    easter: path('M32 9C20 9 12 30 14 41C17 58 47 58 50 41C52 30 44 9 32 9ZM18 25Q32 31 46 25M15 37 23 33 32 39 41 33 49 37M17 44Q32 49 47 44')+spot(32,20,2)
  };
  // Optional one-year SVG replacement, keyed by event and celebration year.
  // Leave empty to repeat the standard artwork, including the 12-year zodiac.
  const editions = {};
  function render() {
    const strip = document.getElementById('occasion');
    const current = occasion(Date.now());
    if (!current) {
      strip.hidden = true;
      strip.replaceChildren();
      return;
    }
    const {id, year} = current;
    const key = id + year;
    if (!strip.hidden && strip.dataset.key === key) return;
    const vi = document.documentElement.lang === 'vi';
    const index = year % 12;
    const animal = animals[index];
    const cycle = stems[year%10]+' '+branches[index];
    const title = {
      christmas: ['Wishing you a peaceful Christmas','Chúc một mùa Giáng sinh an lành'],
      newyear: ['Happy New Year '+year,'Chúc mừng năm mới '+year],
      tet: ['Happy Tết · Year of the '+animal,'Chúc mừng năm mới '+cycle],
      kings: ['In remembrance of the Hùng Kings','Thành kính tưởng nhớ các Vua Hùng'],
      reunion: ['Reunification Day & International Workers’ Day','Mừng ngày Thống nhất đất nước và Quốc tế Lao động'],
      france: ['Bonne fête nationale, la France !','Chúc mừng Quốc khánh Pháp'],
      vietnam: ['Proud to be Vietnamese · National Day','Tự hào Việt Nam · Mừng Quốc khánh 2/9'],
      culture: ['Celebrating Vietnamese Culture Day','Tôn vinh văn hóa Việt Nam'],
      easter: ['Wishing you a joyful Easter','Chúc mừng lễ Phục sinh']
    }[id][vi ? 1 : 0];
    const date = {
      christmas: '25 · 12', newyear: '01 · 01', tet: vi ? 'Xuân '+year : cycle+' · '+year,
      kings: vi ? '10 · 3 âm lịch' : 'Giỗ Tổ Hùng Vương',
      reunion: '30/4 – 1/5', france: '14 juillet', vietnam: vi ? '02 · 09 · 1945' : '2 September',
      culture: '24 · 11', easter: vi ? 'Phục sinh' : 'Easter'
    }[id];
    strip.dataset.event = id;
    strip.dataset.key = key;
    strip.innerHTML = '<div class="occasion-inner"><svg aria-hidden="true" viewBox="0 0 64 64">'+
      (editions[key] || art[id==='tet'?animal:id])+'</svg><div><span></span><strong></strong></div></div>';
    strip.querySelector('span').textContent = date;
    strip.querySelector('strong').textContent = title;
    if (id==='france' && !vi) strip.querySelector('strong').lang = 'fr';
    strip.hidden = false;
  }
  let timer;
  function refresh() {
    clearTimeout(timer);
    if (document.hidden) return;
    render();
    // Midnight in Hanoi and Paris always falls on a whole UTC hour.
    timer = setTimeout(refresh,3600000-Date.now()%3600000+100);
  }
  if (typeof document !== 'undefined') {
    refresh();
    document.addEventListener('visibilitychange',refresh);
    window.addEventListener('pageshow',refresh);
  } else if (typeof module !== 'undefined') {
    module.exports = {occasion, easter, animals, art};
  }
})();
