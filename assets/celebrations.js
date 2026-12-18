// Synchronous, before the portrait is parsed. The default drum and map live in styles.css.
(() => {
  const script = document.currentScript;
  const root = document.documentElement;
  const preview = new URLSearchParams(location.search);
  const fixed = {227:'doctors-day',228:'m0228',308:'womens-day',315:'m0315',323:'m0323',
    506:'dien-bien-phu',507:'dien-bien-phu',617:'m0617',827:'m0828',828:'m0828',1020:'vn-womens-day',1120:'teachers-day'};
  const festivals = [...Object.values(fixed),'new-year','tet','kings','reunion','bastille','national-day','christmas'];
  const animals = 'monkey rooster dog pig rat buffalo tiger cat dragon snake horse goat'.split(' ');
  // Vietnam civil dates for 28/12 (previous lunar year), 1/1 and 10/3. Non-leap months.
  const lunar = [
    '02-15 02-17 04-26', '02-04 02-06 04-16', '01-24 01-26 04-04', '02-11 02-13 04-23', '01-31 02-02 04-12', // 2026
    '01-21 01-23 04-01', '02-09 02-11 04-19', '01-28 01-31 04-09', '02-16 02-19 04-28', '02-05 02-08 04-17', // 2031
    '01-25 01-28 04-06', '02-12 02-15 04-24', '02-01 02-04 04-13', '01-22 01-24 04-03', '02-10 02-12 04-20', // 2036
    '01-30 02-01 04-10', '01-19 01-22 04-29', '02-07 02-10 04-19', '01-27 01-30 04-07', '02-14 02-17 04-26', // 2041
    '02-03 02-06 04-15', '01-23 01-26 04-04', '02-11 02-14 04-22', '01-31 02-02 04-11', '01-21 01-23 04-01', // 2046
    '02-09 02-11 04-20', '01-29 02-01 04-09', '02-16 02-18 04-28', '02-05 02-08 04-17', '01-25 01-28 04-06', // 2051
    '02-13 02-15 04-24', '02-01 02-04 04-13', '01-22 01-24 04-02', '02-10 02-12 04-21', '01-30 02-02 04-10', // 2056
    '01-19 01-21 03-31', '02-07 02-09 04-19', '01-26 01-29 04-08', '02-14 02-17 04-26', '02-03 02-05 04-15', // 2061
    '01-23 01-26 04-04', '02-11 02-14 04-23', '02-01 02-03 04-11', '01-20 01-23 04-01', '02-08 02-11 04-20', // 2066
    '01-28 01-31 04-09', '02-16 02-19 04-27', '02-04 02-07 04-16', '01-24 01-27 04-05', '02-13 02-15 04-24', // 2071
    '02-02 02-05 04-13', '01-22 01-24 04-02', '02-10 02-12 04-21', '01-30 02-02 04-11', '01-19 01-22 03-30', // 2076
    '02-06 02-09 04-18', '01-26 01-29 04-07', '02-14 02-17 04-26', '02-04 02-06 04-14', '01-23 01-26 04-03', // 2081
    '02-11 02-14 04-22', '02-01 02-03 04-12', '01-21 01-24 04-01', '02-08 02-10 04-20', '01-28 01-30 04-09', // 2086
    '02-15 02-18 04-28', '02-05 02-07 04-16', '01-24 01-27 04-05', '02-13 02-15 04-24', '02-02 02-05 04-13', // 2091
    '01-23 01-25 04-02', '02-09 02-12 04-21', '01-29 02-01 04-11', '01-18 01-21 04-29', '02-06 02-09 04-18', // 2096
  ];
  const clock = timeZone => new Intl.DateTimeFormat('en-GB', {
    timeZone, year:'numeric', month:'2-digit', day:'2-digit'
  });
  const vn = clock('Asia/Ho_Chi_Minh'), fr = clock('Europe/Paris');
  function occasion(now) {
    const [day, month, year] = vn.format(now).split('/').map(Number);
    const md = month*100+day;
    const forced = preview.get('festival');
    if (forced === 'world') return null;
    if (festivals.includes(forced)) {
      const requested = Number(preview.get('year'));
      // Preview the approaching January during December. Live dates are handled below.
      const displayYear = forced==='new-year' && month===12 ? year+1 : year;
      return {id:forced,year:Number.isInteger(requested) && requested >= 2026 && requested <= 2100 ? requested : displayYear};
    }
    const row = lunar[year-2026];
    if (row && md <= 429) {
      const date = Date.UTC(year,month-1,day);
      const [start,tet,kings] = row.split(' ').map(value=>Date.parse(year+'-'+value+'T00:00:00Z'));
      if (date >= start && date <= tet+4*86400000) return {id:'tet',year};
      // 29 April coincides with the tenth lunar day in 2042 and 2099.
      if (date >= kings-86400000 && date <= kings) return {id:'kings',year};
    }
    if (fixed[md]) return {id:fixed[md],year};
    if (md >= 429 && md <= 501) return {id:'reunion',year};
    if (/^1[34]\/07\//.test(fr.format(now))) return {id:'bastille',year};
    if (md >= 901 && md <= 903) return {id:'national-day',year};
    if (md >= 1222 && md <= 1226) return {id:'christmas',year};
    if (md === 1231 || md <= 102) return {id:'new-year',year:md===1231?year+1:year};
    return null;
  }

  const resources = name => new URL(name+'?v='+script.dataset.version, script.src).href;
  const files = {'dien-bien-phu':'palace',kings:'procession',reunion:'palace',bastille:'bastille-14-7','doctors-day':'doctors-day-27-2'};
  const editions = {}; // Optional approved filename override keyed by festival-year.
  let loaded=false, last, timer;
  function refresh() {
    const now=Date.now();
    clearTimeout(timer);
    timer=setTimeout(refresh,3600000-now%3600000+100);
    const current=occasion(now);
    const key=current ? current.id+'-'+current.year : '';
    if (key===last) return;
    last=key;
    delete root.dataset.couverture;
    delete root.dataset.mark;
    root.style.removeProperty('--mark-mask');
    if (!current) {
      window.currentFestival=null;
      root.style.removeProperty('--hero-mask');
      window.renderCouverture?.(null);
      return;
    }
    const {id,year}=current;
    const animal=animals[year%12];
    const suffix=id==='tet'?'tet-'+animal:files[id]||id;
    const file=editions[key] || (id==='m0617'?'cover-m0617.mp4':null) || (id==='new-year'?'world.webp':'cover-'+suffix+'.webp');
    const url=window.offlineCovers?.[file] || resources(file);
    const mark=id.startsWith('m');
    if(mark){
      root.dataset.mark=id;
      root.style.removeProperty('--hero-mask');
    }else root.dataset.couverture=id;
    if(id!=='m0617')root.style.setProperty(mark?'--mark-mask':'--hero-mask','url("'+url+'")');
    if (!loaded) {
      loaded=true;
      const css=document.createElement('link'), js=document.createElement('script');
      css.rel='stylesheet';
      css.href=resources('couverture.css');
      js.src=resources('couverture.js');
      js.onload=()=>window.renderCouverture?.(window.currentFestival);
      document.head.append(css,js);
    }
    window.currentFestival={...current,animal,mark,url,clip:id==='m0617'?url:null};
    window.renderCouverture?.(window.currentFestival);
  }
  refresh();
  window.addEventListener('pageshow',refresh);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
})();
