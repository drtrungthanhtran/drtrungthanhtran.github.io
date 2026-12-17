// Loaded only on holidays. International greetings have no historical apparatus.
(() => {
  const vi=document.documentElement.lang==='vi';
  const text=(en,vn)=>vi?vn:en;
  const greetings={
    christmas:{
      name:["Season's Greetings",'Chúc mừng Giáng sinh'],
      body:['To my colleagues, teachers and patients, I wish you a peaceful Christmas and time with those you love.',
            'Kính chúc các thầy cô, đồng nghiệp và người bệnh một mùa Giáng sinh an lành, ấm áp bên những người thân yêu.']
    },
    bastille:{
      name:['Joyeux 14 Juillet','Chúc mừng 14/7'],
      body:['Warm wishes to my colleagues and mentors in Toulouse, Paris and Brest. I hope you enjoy the celebrations with family and friends.',
            'Nhân dịp Quốc khánh Pháp, xin kính chúc các thầy cô và đồng nghiệp tại Toulouse, Paris và Brest một ngày lễ vui tươi bên gia đình và bạn bè.']
    },
    'new-year':{
      name:['Happy New Year','Chúc mừng Năm mới'],
      body:['Wishing you and your loved ones good health and happiness. I look forward to another year of learning from one another.',
            'Kính chúc mọi người và gia đình một năm mới mạnh khỏe, bình an. Mong chúng ta sẽ có thêm nhiều dịp gặp gỡ và học hỏi lẫn nhau.']
    }
  };
  const notes={
    tet:{
      name:['Vietnamese Lunar New Year','Tết Nguyên Đán'], date:['First day of the lunar year','Mùng 1 tháng Giêng'],
      body:['At Tết, families gather to honour ancestors and welcome spring. Peach blossoms in the north and yellow mai blossoms in the south welcome the new year. The zodiac animal recalls the woodblock prints of Đông Hồ.',
            'Tết là dịp gia đình sum họp, tưởng nhớ tổ tiên và đón xuân. Đào miền Bắc, mai miền Nam cùng báo xuân về. Hình con giáp gợi nhắc tranh Tết Đông Hồ.'],
      links:[['Vietnam Tourism','https://vietnam.travel/things-to-do/tet-vietnam-lunar-new-year/'],['UNESCO','https://ich.unesco.org/en/Decisions/20.COM/7.a.1']]
    },
    'doctors-day':{
      name:['Vietnamese Doctors’ Day','Ngày Thầy thuốc Việt Nam'], date:['27 February','27 tháng 2'],
      body:['Vietnam honours healthcare workers on 27 February. On this day I thank the teachers who guided me and the colleagues who care for patients alongside me.',
            'Ngày 27 tháng 2 là dịp tri ân những người làm công tác chăm sóc sức khỏe. Tôi xin cảm ơn các thầy cô đã dìu dắt tôi và các đồng nghiệp cùng tôi chăm sóc người bệnh.'],
      links:[['Vietnam.vn','https://www.vietnam.vn/en/bo-truong-bo-y-te-gui-thu-chuc-mung-cac-thay-thuoc-nguoi-lao-dong-nganh-y-te']]
    },
    kings:{
      name:['Hùng Kings’ Commemoration','Giỗ Tổ Hùng Vương'], date:['10th day of the third lunar month','Mùng 10 tháng Ba âm lịch'],
      body:['In Phú Thọ, families honour the Hùng Kings, the legendary founders of Vietnam. UNESCO recognised this tradition in 2012. The procession and birds come from the Ngọc Lũ drum rubbing published in 1929.',
            'Người Việt về Đền Hùng ở Phú Thọ để tưởng nhớ công dựng nước của các Vua Hùng. UNESCO ghi danh tín ngưỡng thờ cúng Hùng Vương ở Phú Thọ năm 2012. Đoàn người và chim bay được trích từ bản dập mặt trống Ngọc Lũ công bố năm 1929.'],
      links:[['UNESCO','https://ich.unesco.org/en/RL/worship-of-the-hung-kings-in-phu-tho-00735'],
             [text('History Museum','Bảo tàng Lịch sử'), 'https://baotanglichsu.vn/vi/Articles/1001/13602/gioi-thieu-bao-vat-quoc-gia-1-trong-djong-ngoc-lu-hien-vat-tieu-bieu-nhat-cua-nen-van-hoa-djong-son.html']]
    },
    reunion:{
      name:['Reunification Day','Ngày Thống nhất đất nước'], date:['30 April 1975 · Vietnam','30 tháng 4 năm 1975 · Việt Nam'],
      body:['On 30 April 1975, Tank 390 entered the grounds of Independence Palace in Saigon. Vietnam commemorates the end of the war and the country’s reunification on this date. International Workers’ Day follows on 1 May.',
            'Trưa 30 tháng 4 năm 1975, xe tăng 390 tiến vào Dinh Độc Lập ở Sài Gòn. Hình ảnh ấy gợi nhớ ngày chiến tranh kết thúc, non sông thu về một mối. Ngay sau đó là dịp kỷ niệm Quốc tế Lao động 1 tháng 5.'],
      links:[['Vietnam.vn','https://www.vietnam.vn/en/nghe-ban-tin-dac-biet-ngay-30-4-1975']]
    },
    'national-day':{
      name:['Vietnam’s National Day','Quốc khánh Việt Nam'], date:['2 September 1945','2 tháng 9 năm 1945'],
      body:['On 2 September 1945, President Hồ Chí Minh read the Declaration of Independence in Ba Đình Square, Hanoi. The illustration pairs a dotted map of Vietnam with the Hanoi Flag Tower.',
            'Ngày 2 tháng 9 năm 1945, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa. Hình minh họa đặt Cột cờ Hà Nội bên bản đồ đất nước.'],
      links:[['VGP','https://en.baochinhphu.vn/flag-hoisting-ceremony-in-celebration-of-77th-national-day-of-viet-nam-11122090110074799.htm']]
    },
  };

  function element(tag,cls,content) {
    const node=document.createElement(tag);
    node.className=cls;
    if(content) node.textContent=content;
    return node;
  }
  function newYearArt(stage,year) {
    // The calendar year and the finished fireworks remain visible with reduced motion.
    const art=element('div','year-art');
    art.setAttribute('aria-hidden','true');
    art.setAttribute('data-nosnippet','');
    art.append(element('span','year-engraving',String(year)));
    for(let i=0;i<3;i++) art.append(element('i','year-burst'));
    stage.prepend(art);
  }
  function decoration(parent,cls,tag='div'){
    const art=element(tag,cls);
    art.setAttribute('aria-hidden','true');
    art.setAttribute('data-nosnippet','');
    art.dataset.seasonArt='';
    parent.prepend(art);
    return art;
  }
  // The short-lived sparks are separate from the permanent engraved rays.
  function fireworks(stage,id){
    if(!['new-year','tet','reunion','bastille','national-day'].includes(id) ||
       matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sky=decoration(stage,'fireworks');
    for(let i=0;i<2;i++){
      const bloom=element('span','firework');
      for(let j=0;j<20;j++){
        const spark=element('i','');
        spark.style.setProperty('--angle',(18*j+9*i)+'deg');
        spark.style.setProperty('--reach',-(j%2?7:10)+'em');
        bloom.append(spark);
      }
      sky.append(bloom);
    }
    sky.lastElementChild.addEventListener('animationend',e=>{
      if(e.animationName==='spark-fall') sky.remove();
    });
  }
  function decorate(stage,id){
    if(id==='kings'){
      const birds=decoration(stage,'lac-flock');
      for(let i=0;i<3;i++) birds.append(element('i',''));
    }else if(id==='christmas'){
      decoration(stage,'noel-cap');
    }else if(id==='tet'){
      const scroll=decoration(stage,'tet-scroll','span');
      scroll.lang='vi';
      for(const word of ['Chúc','Mừng','Năm','Mới']) scroll.append(element('span','',word));
      decoration(stage,'peach');
      decoration(stage,'mai');
      const sparks=decoration(stage,'tet-sparks');
      for(let i=0;i<2;i++) sparks.append(element('i','year-burst'));
    }else if(id==='national-day'||id==='reunion'){
      const base=decoration(stage,id==='national-day'?'flag-tower':'tank-unit');
      base.append(element('i','silk'));
    }else if(id==='bastille'){
      const fireworks=decoration(stage,'french-sparks');
      for(let i=0;i<3;i++) fireworks.append(element('i','year-burst'));
    }
    const snow=id==='christmas';
    if((!snow&&id!=='tet')||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hero=stage.closest('.hero');
    const layer=decoration(snow?hero:stage,'season-motion');
    const count=snow?(innerWidth<768?41:72):11;
    for(let i=0;i<count;i++){
      const part=element('i','');
      part.style.left=(snow?(i*61.803%100):104+(i*29%38))+'%';
      part.style.top=(snow?-18+(i*47%88):9+(i*47%28))+'%';
      part.style.setProperty('--shift',((i*37%70)-35)+'px');
      part.style.animationDelay=(i*173%600)+'ms';
      part.style.setProperty('--size',(2+i*7%5)+'px');
      layer.append(part);
    }
  }
  function lunarName(year,animal){
    const stem='Canh Tân Nhâm Quý Giáp Ất Bính Đinh Mậu Kỷ'.split(' ')[year%10];
    const branch='Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi'.split(' ')[year%12];
    return {vi:stem+' '+branch,en:'Year of the '+animal[0].toUpperCase()+animal.slice(1)};
  }
  let controller;
  window.renderCouverture=current=>{
    const stage=document.querySelector('.portrait-stage');
    if(!stage) {
      document.addEventListener('DOMContentLoaded',()=>window.renderCouverture(window.currentFestival),{once:true});
      return;
    }
    controller?.abort();
    stage.closest('.hero').querySelectorAll('.couverture-caption-wrap,[data-season-art],.year-art').forEach(n=>n.remove());
    if(!current) return;
    const {id,year,animal}=current;
    const greeting=greetings[id];
    const {name,date,body,links=[]}=greeting || notes[id];
    const label=text(...name)+(id==='new-year'?' '+year:'');
    if(id==='new-year') newYearArt(stage,year);
    else decorate(stage,id);
    fireworks(stage,id);
    const wrap=element('div','couverture-caption-wrap');
    wrap.setAttribute('data-nosnippet','');
    const trigger=element('button','couverture-trigger');
    trigger.type='button';
    trigger.setAttribute('aria-expanded','false');
    trigger.setAttribute('aria-controls','cultural-note');
    const diamond=element('span','couverture-diamond','❖');
    diamond.setAttribute('aria-hidden','true');
    if(id==='bastille'&&!vi)trigger.lang='fr';
    const zodiac=id==='tet'?lunarName(year,animal):null;
    const short=zodiac?text('Tết · '+zodiac.en,'Tết '+zodiac.vi):label;
    trigger.append(diamond,element('span','',short));
    if(!greeting) trigger.append(element('span','dot','·'),element('span','info-cue',text('Cultural note','Ý nghĩa')));
    const card=element('aside','cultural-note');
    card.id='cultural-note';
    card.hidden=true;
    card.setAttribute('aria-labelledby','note-title');
    if(greeting){
      card.classList.add('greeting');
      card.removeAttribute('aria-labelledby');
      card.setAttribute('aria-label',label);
    }else{
      const title=element('h2','',label);
      title.id='note-title';
      const alt=element('p','other-language',name[vi?0:1]);
      alt.lang=vi?'en':'vi';
      let stamp=text(...date);
      if(zodiac){
        stamp+=' · '+(vi?zodiac.vi+' ':'')+year;
        alt.append(vi?' · '+zodiac.en:' '+zodiac.vi);
      }
      card.append(element('p','note-date',stamp),title,alt);
    }
    card.append(element('p','note-body',text(...body)));
    const foot=element('div','note-links');
    for(const [label,url] of links){
      const a=element('a','',label+' ↗');
      a.href=url;
      a.target='_blank';
      a.rel='noopener noreferrer';
      foot.append(a);
    }
    const close=element('button','note-close',text('Close','Đóng'));
    close.type='button';
    foot.append(close);
    card.append(foot);
    wrap.append(trigger,card);
    stage.append(wrap);

    controller=new AbortController();
    const options={signal:controller.signal};
    let pinned=false,leave,quietUntil=0;
    function show(open){
      clearTimeout(leave);
      if(!open) pinned=false;
      card.hidden=!open;
      trigger.setAttribute('aria-expanded',String(open));
    }
    function dismiss(){
      show(false);
      quietUntil=performance.now()+350;
      trigger.focus({preventScroll:true});
    }
    trigger.onpointerenter=e=>{if(e.pointerType==="mouse"&&performance.now()>quietUntil)show(true)};
    wrap.onpointerenter=()=>clearTimeout(leave);
    card.onpointerenter=()=>clearTimeout(leave);
    wrap.onpointerleave=()=>{if(!pinned)leave=setTimeout(()=>show(false),300)};
    trigger.onclick=()=>{pinned=!pinned;show(pinned)};
    close.onclick=dismiss;
    wrap.onfocusout=e=>{if(!wrap.contains(e.relatedTarget))show(false)};
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!card.hidden)dismiss()},options);
    document.addEventListener('pointerdown',e=>{if(!wrap.contains(e.target))show(false)},options);
  };
})();
