/* Static GitHub Pages edition of the original portfolio. No build dependencies. */
(() => {
  'use strict';
  const {settings:s,projects,projectMedia}=window.PORTFOLIO_DATA;
  const app=document.getElementById('app');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let introPlayed=false, cleanup=()=>{};
  const el=(tag, cls, text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;};
  const link=(text,href,cls)=>{const n=el('a',cls,text);n.href=href;return n;};
  const href=p=>`#/projects/${encodeURIComponent(p.slug)}`;
  function image(src,alt,cls,fallback){const n=el('img',cls);n.alt=alt;n.draggable=false;if(fallback)n.addEventListener('error',()=>{n.src=fallback;},{once:true});n.src=src;return n;}
  const titleImage=(cls,alt='')=>image(s.titleImage,alt,cls,'placeholders/title.svg');
  const coverImage=(p,alt='')=>image(p.cover,alt,'',`placeholders/project${projects.indexOf(p)+1}.svg`);
  function square(cls){return s.coverLabel.square?image(s.coverLabel.square,'',cls):el('span',cls);}
  function home(){
    document.title=`${s.name} — Portfolio`;
    const root=el('main','portfolio'), g=s.gallery, it=s.intro, exp=s.expanded, tt=s.topTitle, x=s.interactions;
    const vars={'slide-ms':it.slideUpMs+'ms','hold-ms':it.holdMs+'ms','fade-ms':it.fadeOutMs+'ms','fade-scale':it.fadeScale,'loop-s':g.secondsPerLoop+'s','cover-size':g.coverSize,'cover-radius':g.coverRadius,'cover-edge':g.coverEdgeSoftness,'label-size':s.coverLabel.fontSize,'label-offset':s.coverLabel.offset,'cover-blur':g.coverBlurPx+'px','shy-blur':x.shyBlurPx+'px','shy-scale':x.shyScale,'frame-w':exp.frameWidth,'frame-r':exp.frameRadius,'image-r':exp.imageRadius,'open-ms':exp.openMs+'ms','title-w':it.titleWidth,'gap':g.gap,'loop-gap':g.loopGap,'top-title-w':tt.width,'top-title-y':tt.top,'top-title-ms':tt.fadeInMs+'ms','row-y':g.verticalPosition,'gallery-fade-ms':g.fadeInMs+'ms'};
    Object.entries(vars).forEach(([k,v])=>root.style.setProperty('--'+k,v));app.append(root);
    const particles=el('div','cursor-particles');particles.setAttribute('aria-hidden','true');root.append(particles);
    const video=el('video','bg-video');video.autoplay=true;video.muted=true;video.defaultMuted=true;video.loop=true;video.playsInline=true;video.setAttribute('aria-hidden','true');video.preload='auto';root.append(video);
    const mq=matchMedia(`(max-width: ${s.videos.mobileMaxWidth}px)`);
    let videoSource='';
    const pick=()=>{const next=mq.matches?s.videos.mobile:s.videos.desktop;if(next===videoSource)return;videoSource=next;video.hidden=!next;if(next){video.src=next;video.play().catch(()=>{});}else video.removeAttribute('src');};
    video.addEventListener('error',()=>{video.hidden=true;});video.addEventListener('loadeddata',()=>{video.hidden=false;});mq.addEventListener('change',pick);pick();
    const timers=new Set(), frames=new Set();let active=true, track=null, opened=null, pointerFrame=0;
    const later=(fn,ms)=>{const id=setTimeout(()=>{timers.delete(id);if(active)fn();},ms);timers.add(id);return id;};
    const frame=(fn)=>{const id=requestAnimationFrame(()=>{frames.delete(id);if(active)fn();});frames.add(id);return id;};
    const pause=()=>{track?.classList.toggle('is-paused',!!opened);};
    function emit(px,py,burst){if(reduced.matches||document.hidden||!active)return;const count=burst?6+Math.floor(Math.random()*5):1;for(let i=0;i<count;i++){while(particles.childElementCount>=x.maxParticles)particles.firstElementChild.remove();const n=el('span','cursor-square');const size=(burst?4:3)+Math.random()*4;Object.assign(n.style,{width:size+'px',height:size+'px',left:px+'px',top:py+'px'});particles.append(n);const angle=burst?i/count*Math.PI*2+Math.random()*.3:Math.random()*Math.PI*2,dist=burst?22+Math.random()*28:8+Math.random()*10,rot=Math.random()*90;const a=n.animate([{transform:`translate(-50%,-50%) rotate(${rot}deg) scale(1)`,opacity:.75},{transform:`translate(calc(-50% + ${Math.cos(angle)*dist}px),calc(-50% + ${Math.sin(angle)*dist}px)) rotate(${rot+75}deg) scale(.1)`,opacity:0}],{duration:burst?x.burstDurationMs:x.trailDurationMs,easing:'ease-out'});a.onfinish=()=>n.remove();}}
    function clearShy(){root.querySelectorAll('.is-shy').forEach(n=>n.classList.remove('is-shy'));}
    let lastX=-1,lastY=-1,lastTrail=-Infinity;
    function move(e){const moved=e.clientX!==lastX||e.clientY!==lastY;lastX=e.clientX;lastY=e.clientY;if(e.pointerType==='mouse'&&moved&&performance.now()-lastTrail>=x.trailIntervalMs){lastTrail=performance.now();emit(lastX,lastY,false);}if(opened||reduced.matches||e.pointerType!=='mouse')return;cancelAnimationFrame(pointerFrame);pointerFrame=requestAnimationFrame(()=>{if(!active||opened)return;root.querySelectorAll('.gallery-item').forEach(n=>{const r=n.getBoundingClientRect();const dx=Math.max(r.left-lastX,0,lastX-r.right),dy=Math.max(r.top-lastY,0,lastY-r.bottom);n.classList.toggle('is-shy',Math.hypot(dx,dy)<=x.proximityPx);});});}
    const leave=()=>{cancelAnimationFrame(pointerFrame);clearShy();};
    window.addEventListener('pointermove',move,{passive:true});window.addEventListener('blur',leave);document.documentElement.addEventListener('pointerleave',leave);
    const idle=setInterval(()=>{if(opened||reduced.matches||document.hidden||!active)return;const visible=[...root.querySelectorAll('.gallery-item')].filter(n=>{const b=n.getBoundingClientRect();return b.left>=0&&b.right<=innerWidth&&!n.matches(':hover,:focus-visible,.is-shy');});const n=visible[Math.floor(Math.random()*visible.length)];if(n){n.classList.add('is-label-playful');later(()=>n.classList.remove('is-label-playful'),700);}},x.idleLabelIntervalMs);
    function transformTo(source,box,img){const previous=box.style.transform;box.style.transform='none';const f=box.getBoundingClientRect(),i=img.getBoundingClientRect(),c=source.getBoundingClientRect();box.style.transform=previous;if(!i.width)return;box.style.transformOrigin=`${i.left-f.left+i.width/2}px ${i.top-f.top+i.height/2}px`;box.style.transform=`translate(${c.left+c.width/2-i.left-i.width/2}px,${c.top+c.height/2-i.top-i.height/2}px) scale(${c.width/i.width})`;}
    function close(){if(!opened||opened.closing)return;const a=opened;a.closing=true;a.box.classList.add('is-small');transformTo(a.source,a.box,a.img);later(()=>{a.overlay.remove();a.source.classList.remove('is-source');opened=null;pause();if(a.keyboard)a.source.focus({preventScroll:true});},reduced.matches?0:exp.openMs);}
    const keydown=e=>{if(e.key==='Escape')close();};window.addEventListener('keydown',keydown);
    function openProject(p,source,e){if(opened)return;const r=source.getBoundingClientRect();emit(e.detail===0?r.left+r.width/2:e.clientX,e.detail===0?r.top+r.height/2:e.clientY,true);clearShy();const overlay=el('div','expand-backdrop'),box=el('div','expand-frame is-small'),img=coverImage(p,p.title);box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',p.title);const text=el('div','expand-text');text.append(el('h2','',p.title),el('p','',p.description),link('View Project',href(p)));box.append(img,text);overlay.append(box);overlay.addEventListener('click',e=>{if(e.target===overlay)close();});root.append(overlay);opened={overlay,box,img,source,keyboard:e.detail===0,closing:false};pause();source.classList.add('is-source');box.style.transition='none';transformTo(source,box,img);frame(()=>frame(()=>{if(opened?.box!==box||opened.closing)return;box.style.transition='';box.classList.remove('is-small');box.style.transform='';if(opened.keyboard)text.querySelector('a').focus({preventScroll:true});}));}
    function gallery(){if(!active||track)return;const nav=el('nav','gallery');nav.setAttribute('aria-label','Projects');nav.append(el('h1','sr-only',s.name));track=el('div','gallery-track');nav.append(track);const half=[...projects,...projects];for(let c=0;c<2;c++){half.forEach((p,i)=>{const n=el('button','gallery-item'+(i%projects.length===projects.length-1?' is-loop-end':''));n.type='button';n.setAttribute('aria-label',`Open ${p.title}`);if(c||i>=projects.length){n.tabIndex=-1;n.setAttribute('aria-hidden','true');}const label=el('span','cover-label');label.setAttribute('aria-hidden','true');label.append(square('cover-square'),document.createTextNode(`Project ${i%projects.length+1}`));const media=el('span','cover-media');media.append(coverImage(p));n.append(label,media);n.addEventListener('click',e=>openProject(p,n,e));track.append(n);});}root.append(nav);}
    function finishIntro(){if(!active||introPlayed)return;introPlayed=true;root.querySelector('.intro-title')?.remove();video.style.filter='blur(0px)';root.append(titleImage('top-title'));later(gallery,reduced.matches?0:it.unblurMs);}
    video.style.transition=`filter ${it.unblurMs}ms linear`;
    if(introPlayed||reduced.matches){introPlayed=true;video.style.filter='blur(0px)';root.append(titleImage('top-title'));gallery();}else{video.style.filter=`blur(${it.blurPx}px)`;const h=el('h1','intro-title');h.setAttribute('aria-label',s.name);h.append(titleImage());root.append(h);h.addEventListener('animationend',e=>{if(e.animationName==='intro-fade')finishIntro();});later(finishIntro,it.slideUpMs+it.holdMs+it.fadeOutMs+120);}
    return ()=>{active=false;timers.forEach(clearTimeout);frames.forEach(cancelAnimationFrame);clearInterval(idle);cancelAnimationFrame(pointerFrame);window.removeEventListener('pointermove',move);window.removeEventListener('blur',leave);document.documentElement.removeEventListener('pointerleave',leave);window.removeEventListener('keydown',keydown);mq.removeEventListener('change',pick);video.pause();video.removeAttribute('src');video.load();};
  }
  function detail(p){
    document.title=`${p.title} — ${s.name}`;const index=projects.indexOf(p),content=projectMedia[p.slug]||{images:[],video:''};
    const main=el('main','project-detail');main.style.setProperty('--pd-title-width',s.topTitle.width);app.append(main);
    const header=el('header','pd-header'),brand=link('','#/','pd-brand');brand.setAttribute('aria-label',`${s.name} — Home`);brand.append(titleImage('',s.name));header.append(link('← Back','#/','pd-back'),brand,el('span','pd-counter',`${String(index+1).padStart(2,'0')} / ${String(projects.length).padStart(2,'0')}`));main.append(header);
    const article=el('article','pd-wrap');main.append(article);
    const reveal=(n,dir)=>{n.dataset.pdReveal=dir;return n;};
    const detailCleanup=[];
    if(p.slug==='project-one'){
      article.classList.add('pd-project-one');
      const label=reveal(el('div','pd-label'),'text');label.append(square('pd-square'),document.createTextNode('Project 1'));
      article.append(label,reveal(el('h1','pd-title',p.title),'text'));
      const layout=el('div','pd-one-intro');
      const portrait=reveal(el('figure','pd-one-portrait'),'left');
      const portraitImg=image('projects/project1/intro.webp','Installation view of Until It Feels Right');portraitImg.width=1152;portraitImg.height=1487;portrait.append(portraitImg);
      const copy=reveal(el('div','pd-one-copy'),'text');
      const first=el('p');first.append(el('em','','Until It Feels Right'),document.createTextNode(' is an interactive installation inspired by my personal experiences of obsessive-compulsive disorder (OCD). Set within an ordinary breakfast scene, the installation transforms everyday actions into experiences of uncertainty and repetitive doubt through unpredictable system feedback and destructive robotic movements.'));
      copy.append(first,el('p','','The screen features illustrations of my own eyes, inspired by how my gaze becomes unfocused and my eyes move unconsciously when I become absorbed in obsessive thoughts. Moments like these have been part of my everyday life for nearly a decade.'),el('p','','Through this work, I hope to bring greater attention to the invisible suffering of people with OCD, while expressing my hope that we can find peace amidst their struggles.'));
      layout.append(portrait,copy);article.append(layout);
      function youtube(heading,id,start=0){
        const section=el('section','pd-video-section pd-one-video-section');section.append(reveal(el('h2','',heading),'text'));
        const wrap=reveal(el('div','pd-one-youtube'),'up'),player=el('iframe');
        player.title=heading+' — Until It Feels Right';player.src='https://www.youtube-nocookie.com/embed/'+id+(start?'?start='+start:'');player.loading='lazy';player.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';player.allowFullscreen=true;player.referrerPolicy='strict-origin-when-cross-origin';wrap.append(player);section.append(wrap);
        const watch=link('Watch on YouTube ↗','https://www.youtube.com/watch?v='+id+(start?'&t='+start+'s':''),'pd-one-watch');watch.target='_blank';watch.rel='noopener noreferrer';section.append(watch);article.append(section);
      }
      youtube('Video','KprbGme-UbU',4);youtube('Working Process','Vdmhei_VUtQ');
      const gallery=el('section','pd-gallery-section pd-one-gallery');gallery.setAttribute('aria-label','Project images');article.append(gallery);
      for(let i=1;i<=3;i++){
        const dir=i%2?'left':'right',fig=el('figure','pd-gallery-image pd-image-'+dir),inner=reveal(el('div','pd-image-reveal'),dir);
        const im=el('img');im.alt='Until It Feels Right — project image '+i;im.loading='eager';im.hidden=true;
        const missing=el('div','pd-one-missing','projectpic'+i);inner.append(im,missing);fig.append(inner);gallery.append(fig);
        const extensions=['png','jpg','jpeg','webp','PNG','JPG','JPEG','WEBP'];let attempt=0;
        im.addEventListener('load',()=>{im.hidden=false;missing.hidden=true;});
        im.addEventListener('error',()=>{if(attempt<extensions.length)loadNext();else{im.hidden=true;missing.hidden=false;}});
        function loadNext(){im.src='projects/project1/projectpic'+i+'.'+extensions[attempt++];}loadNext();
      }
    }else if(index===1){
      article.classList.add('pd-project-two');
      const label=reveal(el('div','pd-label'),'text');label.append(square('pd-square'),document.createTextNode('Project 2'));
      article.append(label,reveal(el('h1','pd-title',p.title),'text'));
      const scrollSection=reveal(el('section','pd-two-scroll'),'up');
      const viewport=el('div','pd-two-viewport');viewport.tabIndex=0;viewport.setAttribute('role','region');viewport.setAttribute('aria-label','Panoramic illustration. Use left and right arrows to explore.');
      const artwork=image('projects/project2/panorama.webp','Panoramic illustration of hermits and immortals in a colourful mountainous landscape');artwork.width=2048;artwork.height=379;viewport.append(artwork);
      const controls=el('div','pd-two-controls'),prev=el('button','pd-two-arrow','← Left'),next=el('button','pd-two-arrow','Right →'),hint=el('span','pd-two-hint','Drag or swipe to explore');
      prev.type=next.type='button';prev.setAttribute('aria-label','Scroll illustration left');next.setAttribute('aria-label','Scroll illustration right');
      controls.append(prev,hint,next);scrollSection.append(viewport,controls);article.append(scrollSection);
      const update=()=>{prev.disabled=viewport.scrollLeft<=1;next.disabled=viewport.scrollLeft>=viewport.scrollWidth-viewport.clientWidth-1;};
      const pan=(dir)=>viewport.scrollBy({left:dir*viewport.clientWidth*.7,behavior:reduced.matches?'auto':'smooth'});
      prev.addEventListener('click',()=>pan(-1));next.addEventListener('click',()=>pan(1));viewport.addEventListener('scroll',update,{passive:true});artwork.addEventListener('load',update);
      viewport.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();pan(e.key==='ArrowLeft'?-1:1);}});
      let drag=null;
      viewport.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;e.preventDefault();drag={id:e.pointerId,x:e.clientX,scroll:viewport.scrollLeft};viewport.setPointerCapture(e.pointerId);viewport.classList.add('is-dragging');});
      viewport.addEventListener('pointermove',e=>{if(drag?.id===e.pointerId)viewport.scrollLeft=drag.scroll-(e.clientX-drag.x);});
      const endDrag=e=>{if(drag?.id!==e.pointerId)return;drag=null;viewport.classList.remove('is-dragging');};
      ['pointerup','pointercancel','lostpointercapture'].forEach(type=>viewport.addEventListener(type,endDrag));
      let resizeObserver;if('ResizeObserver'in window){resizeObserver=new ResizeObserver(update);resizeObserver.observe(viewport);resizeObserver.observe(artwork);}update();
      // The observer belongs to this detail route and is disconnected on navigation.
      detailCleanup.push(()=>resizeObserver?.disconnect());
      const copy=reveal(el('div','pd-two-copy'),'text');const first=el('p');first.append(el('em','','Firing Elixirs at Jade Grotto'),document.createTextNode(', currently housed at the National Palace Museum in Taipei, depicts a gathering of hermits and immortals engaged in the practice of alchemy, rendered in the traditional blue-and-green colour palette.'));
      copy.append(first,el('p','','This project reinterprets the classical painting through an illustrative approach, developing its imagery into a series of derivative products and animated illustrations.'));article.append(copy);
      const section=el('section','pd-video-section pd-one-video-section');section.append(reveal(el('h2','','Video'),'text'));
      const wrap=reveal(el('div','pd-one-youtube'),'up'),player=el('iframe');player.title='Firing Elixirs at Jade Grotto — Video';player.src='https://www.youtube-nocookie.com/embed/Qfo3f0_SMy8';player.loading='lazy';player.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';player.allowFullscreen=true;player.referrerPolicy='strict-origin-when-cross-origin';wrap.append(player);section.append(wrap);
      const watch=link('Watch on YouTube ↗','https://youtu.be/Qfo3f0_SMy8','pd-one-watch');watch.target='_blank';watch.rel='noopener noreferrer';section.append(watch);article.append(section);
      const fig=el('figure','pd-two-detail');const inner=reveal(el('div','pd-image-reveal'),'right');const detailImg=el('img');detailImg.alt='Firing Elixirs at Jade Grotto — artwork detail';detailImg.hidden=true;detailImg.loading='eager';const missing=el('div','pd-two-missing','Detail image coming soon');inner.append(detailImg,missing);fig.append(inner);article.append(fig);
      const extensions=['png','jpg','jpeg','webp','PNG','JPG','JPEG','WEBP'];let attempt=0;
      detailImg.addEventListener('load',()=>{detailImg.hidden=false;missing.hidden=true;});detailImg.addEventListener('error',()=>{if(attempt<extensions.length)loadNext();});
      function loadNext(){detailImg.src='projects/project2/detail.'+extensions[attempt++];}loadNext();
    }else if(p.slug==='project-three'){
      article.classList.add('pd-project-three');
      const label=reveal(el('div','pd-label'),'text');label.append(square('pd-square'),document.createTextNode('Project 3'));
      article.append(label,reveal(el('h1','pd-title',p.title),'text'));
      const hero=reveal(el('figure','pd-three-hero'),'left');
      const heroImg=image('projects/project3/intro.webp','The Irreversible Gaze — interactive installation');heroImg.width=946;heroImg.height=671;hero.append(heroImg);article.append(hero);
      const copy=reveal(el('div','pd-three-copy'),'text');
      copy.append(el('p','','In interactive art practice, how might we reconceptualize gesture-based scanning as a form of physical violence of data extraction? Through a non-linear particle reconfiguration system, this project seeks to critique anthropocentrism embedded within human-computer interaction, while revealing the non-human agency and irreversible mutations of micro-ecological systems under technological intervention.'),el('p','','This project challenges the anthropocentric assumption that humans are detached observers or harmless participants. Instead, it argues that the very act of observing and understanding constitutes an intensive input of energy that actively participates in reshaping the material conditions of the observed world.'));article.append(copy);
      const section=el('section','pd-video-section pd-one-video-section');section.append(reveal(el('h2','','Video'),'text'));
      const wrap=reveal(el('div','pd-one-youtube'),'up'),player=el('iframe');player.title='The Irreversible Gaze — Video';player.src='https://www.youtube-nocookie.com/embed/fZBk0GmZBbQ';player.loading='lazy';player.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';player.allowFullscreen=true;player.referrerPolicy='strict-origin-when-cross-origin';wrap.append(player);section.append(wrap);
      const watch=link('Watch on YouTube ↗','https://youtu.be/fZBk0GmZBbQ','pd-one-watch');watch.target='_blank';watch.rel='noopener noreferrer';section.append(watch);article.append(section);
      const fig=el('figure','pd-three-detail');fig.hidden=true;const inner=reveal(el('div','pd-image-reveal'),'right');const detailImg=el('img');detailImg.alt='The Irreversible Gaze — project detail';inner.append(detailImg);fig.append(inner);article.append(fig);
      const extensions=['png','jpg','jpeg','webp','PNG','JPG','JPEG','WEBP'];let attempt=0;
      detailImg.addEventListener('load',()=>{fig.hidden=false;});detailImg.addEventListener('error',()=>{if(attempt<extensions.length)loadNext();});
      function loadNext(){detailImg.src='projects/project3/detail.'+extensions[attempt++];}loadNext();
    }else if(p.slug==='project-four'){
      article.classList.add('pd-project-four');
      const label=reveal(el('div','pd-label'),'text');label.append(square('pd-square'),document.createTextNode('Project 4'));
      article.append(label,reveal(el('h1','pd-title',p.title),'text'));
      const intro=reveal(el('section','pd-four-intro'),'up');
      const hero=reveal(el('figure','pd-four-hero'),'left');
      const heroImg=image('projects/project4/intro.webp','Who Is She? — installation view');heroImg.width=1152;heroImg.height=1536;hero.append(heroImg);
      const copy=reveal(el('div','pd-four-copy'),'text');
      copy.append(el('p','','This project was inspired by my experience as a student on a course about Internet Equality. During the course, the lecturer mentioned that facial recognition systems often have significantly lower accuracy when identifying Black women, and that their hairstyles can sometimes even be misclassified as “unprofessional”. This left a strong impression on me, particularly because I have always had concerns about artificial intelligence. Why would AI, as a tool designed to serve humans, produce such different judgements about different people? Where do these biases actually come from — the technology itself, the training data, or the people who create and use these systems?'));
      intro.append(hero,copy);article.append(intro);
      const linkSection=el('section','pd-four-link-section');
      linkSection.append(reveal(el('h2','','Project Link'),'text'));
      const website=link('Visit the interactive website ↗','https://git.arts.ac.uk/pages/k-xie0520251/who/','pd-four-link');website.target='_blank';website.rel='noopener noreferrer';
      linkSection.append(reveal(website,'up'));article.append(linkSection);
      const gallery=el('section','pd-four-gallery');gallery.setAttribute('aria-label','Project images');
      const fig=el('figure','pd-four-image pd-four-image-long');const inner=reveal(el('div','pd-image-reveal'),'right');const img=image('projects/project4/long.webp','Who Is She? — face dataset strip');inner.append(img);fig.append(inner);gallery.append(fig);
      // The second gallery image is supplied by the artist, independently of the hero.
      const extra=el('figure','pd-four-image pd-four-image-standard');extra.hidden=true;
      const extraInner=reveal(el('div','pd-image-reveal'),'left');const extraImg=el('img');
      extraImg.alt='Who Is She? — project detail';extraInner.append(extraImg);extra.append(extraInner);gallery.append(extra);
      const extensions=['png','jpg','jpeg','webp','PNG','JPG','JPEG','WEBP'];let attempt=0;
      function tryExtra(){if(attempt<extensions.length)extraImg.src='projects/project4/detail.'+extensions[attempt++];}
      extraImg.addEventListener('load',()=>{extra.hidden=false;});extraImg.addEventListener('error',tryExtra);tryExtra();
      article.append(gallery);
    }else if(p.slug==='project-five'){
      article.classList.add('pd-project-five');
      const label=reveal(el('div','pd-label'),'text');label.append(square('pd-square'),document.createTextNode('Project 5'));article.append(label);
      const heading=reveal(el('h1','pd-title pd-five-title-fallback',p.title),'text');article.append(heading);
      const hero=reveal(el('figure','pd-five-hero'),'left');hero.hidden=true;
      const heroImg=el('img');heroImg.alt=p.title;heroImg.draggable=false;hero.append(heroImg);article.append(hero);
      const formats=['png','jpg','jpeg','webp','PNG','JPG','JPEG','WEBP'];
      const candidates=[...new Set([...formats.map(ext=>'projects/project5/title.'+ext),p.cover,...formats.map(ext=>'projects/project5/project5.'+ext),...formats.map(ext=>'projects/project5.'+ext)].filter(Boolean))];let nextImage=0;
      function tryTitle(){if(nextImage<candidates.length)heroImg.src=candidates[nextImage++];}
      heroImg.addEventListener('load',()=>{hero.hidden=false;heading.classList.add('sr-only');});heroImg.addEventListener('error',tryTitle);tryTitle();
      const section=el('section','pd-video-section pd-one-video-section pd-five-video');section.setAttribute('aria-label','Project video');
      const wrap=reveal(el('div','pd-one-youtube'),'up'),player=el('iframe');player.title='Meme World — Video';player.src='https://www.youtube-nocookie.com/embed/ACqiJts8nxk';player.loading='lazy';player.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';player.allowFullscreen=true;player.referrerPolicy='strict-origin-when-cross-origin';wrap.append(player);section.append(wrap);
      const watch=link('Watch on YouTube ↗','https://youtu.be/ACqiJts8nxk','pd-one-watch');watch.target='_blank';watch.rel='noopener noreferrer';section.append(watch);article.append(section);
    }else{
    const intro=el('div','pd-intro'),label=reveal(el('div','pd-label'),'text');label.append(square('pd-square'),document.createTextNode(`Project ${index+1}`));intro.append(label,reveal(el('h1','pd-title',p.title),'text'),reveal(el('p','pd-description',p.description),'text'));article.append(intro);
    const hero=reveal(el('figure','pd-hero'),'left');hero.append(coverImage(p,`${p.title} — project cover`));article.append(hero);
    const section=el('section','pd-video-section');section.append(reveal(el('h2','','Video'),'text'));const wrap=reveal(el('div','pd-video'),'up');section.append(wrap);article.append(section);
    const vp=el('div','pd-video-placeholder');vp.append(el('span','','▶'),el('p','','Video coming soon'));wrap.append(vp);
    if(content.video){const v=el('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.poster=p.cover;v.hidden=true;v.addEventListener('loadedmetadata',()=>{v.hidden=false;vp.hidden=true;});v.addEventListener('error',()=>{v.hidden=true;vp.hidden=false;});v.src=content.video;wrap.append(v);}
    const gallery=el('section','pd-gallery-section');gallery.setAttribute('aria-label','Project images');article.append(gallery);
    content.images.forEach((item,i)=>{const f=el('figure',`pd-gallery-image pd-image-${i%2?'right':'left'}`),inner=reveal(el('div','pd-image-reveal'),i%2?'right':'left'),placeholder=el('div','pd-placeholder pd-wide');placeholder.append(el('span','',item.label));inner.append(placeholder);if(item.src){const im=el('img');im.alt=item.label;im.loading='eager';im.hidden=true;im.addEventListener('load',()=>{im.hidden=false;placeholder.hidden=true;});im.addEventListener('error',()=>{im.hidden=true;placeholder.hidden=false;});im.src=item.src;inner.append(im);}f.append(inner,reveal(el('figcaption','pd-caption',item.label),'text'));gallery.append(f);});
    }
    const nav=el('nav','pd-nav');nav.setAttribute('aria-label','Project navigation');const previous=projects[(index-1+projects.length)%projects.length],next=projects[(index+1)%projects.length];const prevLink=link('',href(previous)),nextLink=link('',href(next));prevLink.append(el('span','','← Previous'),el('strong','',previous.title));nextLink.append(el('span','','Next →'),el('strong','',next.title));nav.append(prevLink,link('All projects','#/'),nextLink);article.append(nav);
    let observer;if(!reduced.matches&&'IntersectionObserver'in window){observer=new IntersectionObserver(entries=>{entries.forEach(({isIntersecting,target})=>{if(isIntersecting){target.classList.add('pd-visible');observer.unobserve(target);}});},{threshold:.08,rootMargin:'0px 0px -24px 0px'});article.querySelectorAll('[data-pd-reveal]').forEach(n=>{n.classList.add('pd-reveal-ready');observer.observe(n);});}
    return ()=>{observer?.disconnect();detailCleanup.forEach(fn=>fn());main.querySelectorAll('video').forEach(v=>v.pause());};
  }
  function render(){cleanup();app.replaceChildren();window.scrollTo(0,0);const path=location.hash.slice(1)||'/';if(path==='/'||path===''){cleanup=home();return;}let slug='';try{slug=decodeURIComponent(path.match(/^\/projects\/([^/]+)\/?$/)?.[1]||'');}catch{}const p=projects.find(item=>item.slug===slug);if(p){cleanup=detail(p);return;}const main=el('main','project-detail');const wrap=el('div','pd-wrap');wrap.append(el('h1','pd-title','Project not found'),link('← Back','#/'));main.append(wrap);app.append(main);cleanup=()=>{};}
  window.addEventListener('hashchange',render);render();
})();
