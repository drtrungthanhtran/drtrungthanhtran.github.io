// Loaded only on holidays. International greetings have no historical apparatus.
(() => {
  const vi=document.documentElement.lang==='vi';
  const text=(en,vn)=>vi?vn:en;
  const greetings={
    'womens-day':{
      name:["International Women's Day",'Chúc mừng 8/3'],
      body:['Warm wishes to the women I work with in medicine and research, and to all the women dear to me. May you find joy in your work and time for the people and pursuits you love.',
            'Kính chúc các nữ đồng nghiệp, các bác sĩ, nhà khoa học và những người phụ nữ tôi trân quý luôn mạnh khỏe, tìm thấy niềm vui trong công việc và có thời gian cho những điều mình yêu thích.']
    },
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
    'vn-womens-day':{
      name:["Vietnamese Women's Day",'Ngày Phụ nữ Việt Nam'], date:['20 October','20 tháng 10'],
      body:["Alongside International Women’s Day in March, Vietnam honours women on 20 October, the founding anniversary of the Vietnam Women’s Union. It is a day to thank the women who shape our families, workplaces and communities.",
        'Bên cạnh ngày Quốc tế Phụ nữ 8/3, Việt Nam dành ngày 20/10, ngày kỷ niệm thành lập Hội Liên hiệp Phụ nữ Việt Nam, để tôn vinh phụ nữ. Đây cũng là dịp để chúng ta nói lời cảm ơn những người phụ nữ trong gia đình, nơi làm việc và cộng đồng.'],
      links:[[text('Vietnam Women’s Union','Hội LHPN Việt Nam'),'https://www.hoilhpn.org.vn/vi_VN/web/guest/tin-chi-tiet/-/chi-tiet/bo-tem-ky-niem-80-nam-ngay-thanh-lap-hoi-lien-hiep-phu-nu-viet-nam-20-10-1930--14700-2.html']]
    },
    'teachers-day':{
      name:["Vietnamese Teachers' Day",'Ngày Nhà giáo Việt Nam'], date:['20 November','20 tháng 11'],
      body:['On Teachers’ Day, students across Vietnam thank their teachers in the spirit of tôn sư trọng đạo, a tradition of respect for teachers and learning. As a lecturer in surgery, I am grateful to my mentors in Vietnam and France for teaching me how to care for patients and guide the next generation.',
        'Ngày 20/11 là dịp để các thế hệ học trò bày tỏ lòng biết ơn thầy cô theo truyền thống tôn sư trọng đạo. Là giảng viên Bộ môn Ngoại, tôi xin tri ân các thầy cô ở Việt Nam và Pháp đã dạy tôi cách chăm sóc người bệnh và dìu dắt sinh viên.'],
      links:[[text('Government News','Báo Chính phủ'),'https://baochinhphu.vn/ngay-20-11-uong-nuoc-nho-nguon-102110069.htm']]
    },
    tet:{
      name:['Vietnamese Lunar New Year','Tết Nguyên Đán'], date:['First day of the lunar year','Mùng 1 tháng Giêng'],
      body:['At Tết, families gather to honour ancestors and welcome spring. Peach blossoms in the north and yellow mai blossoms in the south welcome the new year. The zodiac animal recalls the woodblock prints of Đông Hồ.',
            'Tết là dịp gia đình sum họp, tưởng nhớ tổ tiên và đón xuân. Đào miền Bắc, mai miền Nam cùng báo xuân về. Hình con giáp gợi nhắc tranh Tết Đông Hồ.'],
      links:[['Vietnam Tourism','https://vietnam.travel/things-to-do/tet-vietnam-lunar-new-year/'],['UNESCO','https://ich.unesco.org/en/Decisions/20.COM/7.a.1']]
    },
    'dien-bien-phu':{
      name:['Điện Biên Phủ Victory','Chiến thắng Điện Biên Phủ'],date:['7 May','7 tháng 5'],
      body:['On 7 May 1954, Vietnamese forces captured the French command post at Điện Biên Phủ. Civilian porters pushed heavily loaded bicycles along mountain trails to supply the campaign.','Ngày 7 tháng 5 năm 1954, quân ta chiếm sở chỉ huy quân Pháp tại Điện Biên Phủ. Trên những con đường núi, dân công đã đẩy xe đạp thồ chở lương thực tiếp tế cho chiến dịch.'],
      links:[['Báo Chính phủ','https://baochinhphu.vn/ky-niem-57-nam-chien-thang-dien-bien-phu-7-5-1954-7-5-2011-chien-thang-lich-su-dien-bien-phu-vang-mai-khuc-anh-hung-ca-10274697.htm']]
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
    if(!['new-year','tet','reunion','bastille','national-day'].includes(id)) return;
    const sky=decoration(stage,'fireworks');
    for(let i=0;i<3;i++){
      const bloom=element('span','firework');
      for(let j=0;j<20;j++){
        const spark=element('i','');
        spark.style.setProperty('--angle',(18*j+9*i)+'deg');
        spark.style.setProperty('--reach',-(j%2?7:10)+'em');
        bloom.append(spark);
      }
      sky.append(bloom);
    }
  }
  function decorate(stage,id){
    if(id==='doctors-day'){decoration(stage,'etch school');decoration(stage,'etch rod');return}
    if(id==='dien-bien-phu'){decoration(stage,'etch cycle');const hill=decoration(stage,'hill');hill.append(element('i','etch bunker'));return}
    if(id==='national-day')decoration(stage,'etch podium');
    if(['womens-day','vn-womens-day','teachers-day'].includes(id)){
      decoration(stage,'print-left');
      decoration(stage,'print-right');
    }else if(id==='kings'){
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
    if(!snow&&id!=='tet'&&id!=='womens-day')return;
    const hero=stage.closest('.hero');
    const layer=decoration(snow?hero:stage,'season-motion');
    const count=snow?(innerWidth<768?41:72):id==='tet'?11:8;
    for(let i=0;i<count;i++){
      const part=element('i','');
      part.style.left=(snow?(i*61.803%100):(id==='womens-day'&&i%2?-26:104)+(i*29%23))+'%';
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
  function corner(stage,id){
    if(id==="m0828"){decoration(stage.closest('.hero'),"glow");return;}
    decoration(stage,'corner',id==='m0617'?'canvas':'div');
  }
  function shortFilm(canvas,src,signal){
    const movie=document.createElement('video');
    movie.muted=true;
    movie.playsInline=true;
    movie.preload='none';
    canvas.width=324;
    canvas.height=288;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    let raf=0,last=-1,colors,palette;
    function tintFrame(){
      palette=document.documentElement.dataset.theme;
      const style=getComputedStyle(canvas);
      const tint=ctx.createLinearGradient(35,230,212,90);
      tint.addColorStop(0,style.getPropertyValue('--accent').trim());
      tint.addColorStop(1,style.getPropertyValue('--bright').trim());
      ctx.fillStyle=tint;ctx.fillRect(0,0,324,288);
      colors=ctx.getImageData(0,0,324,288).data;
      ctx.clearRect(0,0,324,288);
    }
    function draw(){
      if(movie.paused||movie.ended||signal.aborted)return;
      raf=requestAnimationFrame(draw);
      if(movie.readyState<2||Math.floor(movie.currentTime*24)===last)return;
      last=Math.floor(movie.currentTime*24);
      if(!colors||palette!==document.documentElement.dataset.theme)tintFrame();
      ctx.drawImage(movie,0,0);
      const frame=ctx.getImageData(0,0,324,288),data=frame.data;
      // Use luminance for transparency so the page remains visible around the engraving.
      for(let i=0;i<data.length;i+=4){
        data[i+3]=data[i]<8?0:data[i];
        data[i]=colors[i];data[i+1]=colors[i+1];data[i+2]=colors[i+2];
      }
      ctx.putImageData(frame,0,0);
    }
    function stop(){
      cancelAnimationFrame(raf);
      movie.pause();
      ctx.clearRect(0,0,324,288);
    }
    movie.onended=stop;
    signal.addEventListener('abort',()=>{stop();movie.removeAttribute('src');movie.load()},{once:true});
    return {stop,play(rate){
      stop();
      if(!movie.hasAttribute('src'))movie.src=src;
      last=-1;movie.currentTime=0;movie.playbackRate=rate;
      movie.play().then(()=>{cancelAnimationFrame(raf);draw()}).catch(()=>{});
    }};
  }
  // Match the projected sky and the horizon of the static artwork.
  function vessel(hero,signal){
    const canvas=decoration(hero,'ship','canvas');hero.append(canvas);
    const g=canvas.getContext('2d');
    const hull=document.createElement('canvas');
    hull.width=400;hull.height=340;
    const c=hull.getContext('2d');
    c.scale(4,4);
    c.strokeStyle='#111723';c.fillStyle='#0c131d';
    c.lineJoin='round';
    const curve=(path,fill=false,line=1.35)=>{
      const p=new Path2D(path);c.lineWidth=line;
      if(fill)c.fill(p);c.stroke(p);
    };
    curve('M6 68L29 69 36 73 72 73 90 67 79 80 Q50 84 14 81Z',true);
    curve('M5 66L19 66 23 72 M71 72L99 61 M20 72V21 M45 74V2 M68 74V15',false,2.1);
    curve('M8 68L21 23 44 6 68 18 98 62 M20 24L33 71 M44 7L58 73 M68 18L83 69 M22 22L5 65',false,.9);
    curve('M22 30 Q12 46 8 59 L23 62 Q20 49 22 30 M73 30 Q78 49 76 63 L91 61Z',true);
    for(const [x,y,w,h] of [[45,12,16,12],[45,27,21,15],[45,45,24,20],[68,24,13,13],[68,40,17,19],[22,31,10,12],[22,46,13,15]]){
      c.save();c.translate(x,y);
      const a=w*.58,b=w*.42;
      curve('M'+(-a-2)+' 0l'+(w+4)+' -2',false,1.7)
      const sail=new Path2D('M'+(-a)+' 0 L'+b+' -2 Q'+(b+6)+' '+(h/2)+' '+(b+3)+' '+h+' Q0 '+(h-3)+' '+(-a)+' '+(h+1)+' Q'+(-a+4)+' '+h/2+' '+(-a)+' 0Z');
      c.fillStyle='#20202a';c.fill(sail);c.stroke(sail);
      c.restore()
    }
    curve('M45 3L34 5 45 7Z',true)
    let raf=0,clock;
    function frame(t){
      const size=canvas.getBoundingClientRect().width;
      const d=Math.min(devicePixelRatio*1.6,4);
      const w=Math.round(size*d);
      if(!w)return;
      if(w!==canvas.width){canvas.width=w;canvas.height=Math.round(w*.7)}
      g.setTransform(w/200,0,0,w/200,0,0);g.clearRect(0,0,200,142);
      const p=t/5.5;
      const x=116+13*p,y=96-2.2*p+.34*Math.sin(2.28*t);
      const scale=1-.028*p;
      g.save();g.translate(x,y);g.scale(scale,scale);
      for(let j=0;j<2;j++){
        for(let i=0;i<32;i++){
          const r=(i/32+t*.11)%1;
          const yy=(j?-2:11)*r+Math.sin(12*r+t*2+j)*.5;
          g.strokeStyle='rgba(255,235,194,'+(.97*(1-r)**.85)+')';
          g.lineWidth=2.5+j*.7;g.beginPath();g.moveTo(-31-79*r,yy);
          g.lineTo(-35-79*r,yy+.25);g.stroke();
        }
      }
      for(let i=0;i<36;i++){
        const dx=(.6+i*.14)*Math.sin(i*1.8-t*2.8);
        g.globalAlpha=.96*(1-i/36)*(.69+.28*Math.sin(i*1.37+t*2));
        g.drawImage(hull,0,320-i*8,400,9,-50+dx,i*1.1,100,1.36);
      }
      g.globalAlpha=1;
      g.drawImage(hull,-50,-81,100,85);
      g.restore();
    }
    function stop(){cancelAnimationFrame(raf);frame(5.5)}
    function tick(){
      if(signal.aborted)return;
      let t=(clock?.currentTime??5500)/1000;
      if(t>=5.5||clock?.playState==='idle'){stop();return}
      frame(t);raf=requestAnimationFrame(tick)
    }
    window.addEventListener('resize',()=>frame(Math.min(5.5,(clock?.currentTime??5500)/1000)),{signal})
    frame(0);
    return {stop,reset(){frame(0)},play(){cancelAnimationFrame(raf);clock=hero.querySelector('.glow').getAnimations().find(a=>a.animationName==='starlight');tick()}}
  }
  function seaMotion(hero,src,signal){
    const surface=decoration(hero,'sea-motion','canvas');
    const ctx=surface.getContext('2d'),image=new Image();
    const glow=hero.querySelector('.glow');
    let raf=0,clock;
    function stop(){
      cancelAnimationFrame(raf);
      ctx.clearRect(0,0,surface.width,surface.height);
    }
    function draw(){
      if(signal.aborted)return;
      const t=clock.currentTime/1000;
      if(t>=5.5||clock.playState==='idle'){stop();return}
      raf=requestAnimationFrame(draw);
      const w=hero.clientWidth,h=hero.clientHeight,d=Math.min(devicePixelRatio,2);
      const mobile=matchMedia('(max-width:767px)').matches;
      const scale=(mobile?Math.min(innerWidth*1.33,617):h)/846;
      const x=glow.offsetLeft,y=glow.offsetTop+298*scale;
      const width=Math.round(w*d),height=Math.round(h*d);
      if(surface.width!==width||surface.height!==height){surface.width=width;surface.height=height}
      ctx.setTransform(d,0,0,d,0,0);
      ctx.clearRect(0,0,w,h);
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(scale,scale);
      // Sample narrow bands of the original water. Ripples grow towards the viewer.
      const envelope=Math.min(1,t*1.8,(5.5-t)*1.25);
      if(image.naturalWidth){
        const center=image.naturalWidth/2;
        for(let i=3;i<250;i+=2){
          const z=i/250,phase=13*Math.sqrt(i)-t*3.1;
          const dx=(1+6*z)*Math.sin(phase)*Math.cos(.17*i+t);
          const dy=(.6+3*z)*Math.sin(phase*.6+t*.36);
          ctx.globalAlpha=envelope*.84*Math.min(1,i/17)*Math.pow(1-z,1.3);
          ctx.drawImage(image,center-200,591+i+dy,400,2,-200+dx,i,400,2.4);
        }
      }
      // Blend the animated reflection into the unlit sea.
      const edges=ctx.createLinearGradient(-200,0,200,0);
      edges.addColorStop(0,'transparent');edges.addColorStop(.29,'black');
      edges.addColorStop(.71,'black');edges.addColorStop(1,'transparent');
      ctx.globalAlpha=1;
      ctx.globalCompositeOperation='destination-in';
      ctx.fillStyle=edges;
      ctx.fillRect(-210,0,420,255);
      ctx.globalCompositeOperation='source-over';
      for(let i=0;i<80;i++){
        const z=(i+.5)/80,phase=i*7.7+t*3;
        const u=(12+z*85)*Math.sin(i*37)+5*Math.cos(phase*.4);
        ctx.globalAlpha=envelope*.65*Math.pow(Math.max(0,Math.cos(phase)),3)*(1-z);
        ctx.fillStyle='#ffe2ad';
        ctx.fillRect(u,5+z*164+2*Math.sin(phase*.5),3+12*z,1.4);
      }
      // A single illustrative track. The mirror point is below the water crop.
      const p=(t-1.05)/.93;
      if(p>0&&p<1){
        const dx=mobile?-108:-175,dy=mobile?154:110;
        ctx.translate((mobile?-437:-235)+dx*p,(mobile?-410:-576)+dy*p);
        ctx.rotate(Math.atan2(dy,dx));
        ctx.globalAlpha=Math.sin(Math.PI*p)**.75;
        const len=Math.min(108,210*p);
        const tail=ctx.createLinearGradient(-len,0,0,0);
        tail.addColorStop(0,'#88bdff00');tail.addColorStop(.8,'#c7e4ffb0');tail.addColorStop(1,'#fffae6');
        ctx.fillStyle=tail;ctx.shadowColor='#9dcaff';ctx.shadowBlur=6;
        ctx.beginPath();ctx.moveTo(-len,0);ctx.lineTo(0,-1.45);ctx.lineTo(0,1.45);ctx.fill();
        ctx.fillStyle='#fffbea';ctx.beginPath();ctx.arc(0,0,2.1,0,Math.PI*2);ctx.fill();
      }
      ctx.restore();
    }
    return {stop,play(){
      stop();
      clock=glow.getAnimations().find(a=>a.animationName==='starlight');
      if(!clock)return;
      if(!image.src)image.src=src;
      raf=requestAnimationFrame(draw);
    }};
  }
  function interactions(stage,{id,mark,clip,url},signal){
    const film=clip?shortFilm(stage.querySelector('canvas.corner'),clip,signal):null;
    const hero=stage.closest('.hero'),frame=stage.querySelector('.portrait-frame');
    const boat=id==="m0828"?vessel(hero,signal):null;
    const sea=id==="m0828"?seaMotion(hero,url,signal):null;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const desktop=matchMedia('(hover: hover) and (pointer: fine)');
    let nextTap=0,nextHover=0,opening=0,hovering=false,ready=false;
    const stop=()=>{
      clearTimeout(opening);
      film?.stop();
      sea?.stop();boat?.stop();
      delete hero.dataset.play;
      for(const attr of ['role','tabindex','aria-labelledby','aria-label'])frame.removeAttribute(attr);
    };
    signal.addEventListener('abort',stop,{once:true});
    function play(short){
      if(reduced.matches||signal.aborted)return;
      clearTimeout(opening);
      film?.play(short?3.5:1);
      hero.dataset.play=short?'brief':'full';
      // Restart only finite decorative animations. The flag keeps its own clock.
      for(const a of hero.getAnimations({subtree:true})){
        if(!a.animationName || !Number.isFinite(a.effect.getTiming().iterations))continue;
        a.playbackRate=short?3.5:1;
        a.currentTime=0;
        a.play();
      }
      sea?.play();boat?.play();
    }
    function enable(){
      stop();
      if(reduced.matches)return;
      frame.tabIndex=0;
      frame.setAttribute('role','button');
      if(mark)frame.setAttribute('aria-labelledby','profile-name');
      else frame.setAttribute('aria-label',text('Replay the illustration','Xem lại hiệu ứng'));
      if(!ready){
        hero.dataset.play='waiting';boat?.reset();
        opening=setTimeout(()=>{ready=true;play(false)},350);
      }
    }
    if(document.readyState==='complete')enable();
    else {
      hero.dataset.play='waiting';boat?.reset();
      window.addEventListener('load',enable,{signal,once:true});
    }
    reduced.addEventListener('change',()=>{ready=true;enable()},{signal});
    function replay(){
      const now=performance.now();
      if(now<nextTap||reduced.matches)return;
      ready=true;
      nextTap=now+1000;
      nextHover=Math.max(nextHover,now+5500);
      play(false);
    }
    // Test coordinates without an overlay. A native click leaves vertical swipes alone.
    function hit(e){
      if(e.target.closest('.couverture-caption-wrap,a,button'))return false;
      const copy=e.target.closest('.hero-copy');
      if(copy){
        if(e.target!==copy&&!(id==='m0617'&&e.target.matches('.hero-actions,.academic-links')))return false;
        // Only a visible motif in the empty grid gutter can respond here.
        return [...stage.querySelectorAll('.print-left,.tank-unit,.year-engraving,.peach,.corner')].some(n=>{
          const b=n.getBoundingClientRect();
          return e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom;
        });
      }
      const r=stage.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      if(x>=0&&x<=1&&y>=0&&y<=1)return true;
      if(!mark && x>=-.59&&x<=1.56&&y>=-.14&&y<=1.02)return true;
      return [...hero.querySelectorAll('.corner,.glow')].some(n=>{
        const b=n.getBoundingClientRect();
        return e.clientX>=b.left-6&&e.clientX<=b.right+6&&e.clientY>=b.top-6&&e.clientY<=b.bottom+6;
      });
    }
    hero.addEventListener('click',e=>{if(hit(e))replay()},{signal});
    frame.addEventListener('keydown',e=>{
      if(!e.repeat&&(e.key==='Enter'||e.key===' ')){e.preventDefault();replay()}
    },{signal});
    hero.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||!desktop.matches||reduced.matches)return;
      const inside=hit(e);
      if(inside&&!hovering&&ready&&performance.now()>=nextHover){
        const busy=hero.getAnimations({subtree:true}).some(a=>
          a.animationName&&a.playState==='running'&&Number.isFinite(a.effect.getTiming().iterations));
        if(!busy){nextHover=performance.now()+8000;play(id!=='m0828'&&id!=='reunion')}
      }
      hovering=inside;
    },{signal,passive:true});
    hero.addEventListener('pointerleave',()=>{hovering=false},{signal});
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
    controller=new AbortController();
    if(current.mark){
      corner(stage,id);
      interactions(stage,current,controller.signal);
      return;
    }
    const greeting=greetings[id];
    const {name,date,body,links=[]}=greeting || notes[id];
    const label=text(...name)+(id==='new-year'?' '+year:'');
    if(id==='new-year') newYearArt(stage,year);
    else decorate(stage,id);
    fireworks(stage,id);
    interactions(stage,current,controller.signal);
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
