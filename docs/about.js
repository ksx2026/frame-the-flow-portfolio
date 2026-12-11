(() => {
  const portrait = document.querySelector('#about-photo');
  const placeholder = document.querySelector('#about-photo-placeholder');
  const paths = ['about/photo.jpg','about/photo.png','about/photo.webp','about/photo.jpeg'];
  let i=0;
  const show = () => { portrait.hidden=false; placeholder.hidden=true; };
  const next = () => { if (++i < paths.length) portrait.src=paths[i]; };
  portrait.addEventListener('load',show); portrait.addEventListener('error',next);
  if (portrait.complete) { if(portrait.naturalWidth) show(); else next(); }
  const brand=document.querySelector('#about-title');
  brand.addEventListener('error',()=>{brand.src='placeholders/title.svg';},{once:true});
  const data=window.PORTFOLIO_DATA?.settings;
  if(data?.titleImage && data.titleImage!==brand.getAttribute('src')) brand.src=data.titleImage;
  if(data?.topTitle?.width) document.querySelector('.about-page').style.setProperty('--pd-title-width',data.topTitle.width);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('about-visible');observer.unobserve(e.target);}}},{threshold:.08});
    document.querySelectorAll('[data-about-reveal]').forEach(n=>{n.classList.add('about-ready');observer.observe(n);});
  }
})();
