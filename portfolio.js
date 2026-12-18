// The site logic. To change project text and media, edit projects.js instead.
const $ = s => document.querySelector(s);
const projects = window.PORTFOLIO_PROJECTS;
const dialog = $('dialog'), detail = $('#detail');
const html = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[c]));
const localPreview = ['localhost','127.0.0.1','[::1]'].includes(location.hostname)
  || !['http:','https:'].includes(location.protocol);
const currentUrl = new URL(location.href);
currentUrl.hash = ''; currentUrl.search = '';
const portfolioUrl = window.PORTFOLIO_SETTINGS.publicUrl.trim()
  || (localPreview ? '' : currentUrl.href);
try {
  window.portfolioQRGrid = window.makeQRGrid(portfolioUrl);
} catch (err) {
  window.portfolioQRGrid = [];
  console.warn('Unable to generate QR code', err);
}

function openDetail(content) {
  detail.innerHTML = content;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function projectArt(project) {
  const item = project.media[0];
  if (!item) return '';
  return '<img class="art projectPhoto '+html(item.fit)+'" src="'+html(item.poster || item.src)+'" alt="'+html(item.alt)+'" loading="lazy">';
}

function galleryDisplay(item) {
  if (item.type === 'video') {
    return '<video class="galleryMain" controls muted playsinline loop poster="'+html(item.poster)+'" aria-label="'+html(item.alt)+'" '+(matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : 'autoplay')+'><source src="'+html(item.src)+'" type="video/mp4"></video>';
  }
  return '<a class="galleryOriginal" href="'+html(item.src)+'" target="_blank" rel="noopener noreferrer" aria-label="Open full-size photo"><img class="galleryMain" src="'+html(item.src)+'" alt="'+html(item.alt)+'"></a>';
}

function gallery(media) {
  if (!media.length) return '';
  const first = media[0];
  return '<figure class="projectGallery"><div class="galleryPreview">'+galleryDisplay(first)+'</div><figcaption class="galleryCaption">'+html(first.label)+'</figcaption>'+
    (media.length>1?'<div class="galleryThumbs" role="group" aria-label="Project media">'+media.map((item,i)=>
      '<button type="button" data-gallery-index="'+i+'" aria-pressed="'+(i===0)+'"><img src="'+html(item.poster||item.src)+'" alt=""><span>'+html(item.label)+'</span></button>').join('')+'</div>':'')+'</figure>';
}

function show(project) {
  const media = project.media;
  openDetail(gallery(media)+'<div class="copy"><small>'+html(project.skills)+'</small><h2>'+html(project.title)+'</h2>'+
    project.paragraphs.map(p=>'<p>'+html(p)+'</p>').join('')+
    (project.interactiveBadge?'<button class="btn" id="inspect-model">Inspect the CAD parts</button>':'')+'</div>');
  const buttons=detail.querySelectorAll('[data-gallery-index]');
  buttons.forEach(button=>button.onclick=()=>{
    const selected=media[Number(button.dataset.galleryIndex)];
    detail.querySelector('.galleryPreview').innerHTML=galleryDisplay(selected);
    detail.querySelector('.galleryCaption').textContent=selected.label;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  });
  if(project.interactiveBadge)$('#inspect-model').onclick=()=>{dialog.close();window.scrollTo(0,0)};
}

function render(type) {
  $('.cards').replaceChildren();
  for(const project of projects){
    if(type!=='All'&&type!==project.category)continue;
    const button=document.createElement('button');
    button.className='card';
    button.innerHTML=projectArt(project)+'<div class="copy"><small>'+html(project.category)+'</small><h3><b>+</b>'+html(project.title)+'</h3><p>'+html(project.summary)+'</p></div>';
    button.onclick=()=>show(project);
    $('.cards').append(button);
  }
}
render('All');
$('#filters').onclick=e=>{
  if(e.target.tagName==='BUTTON'){select(e.target);render(e.target.textContent)}
};
$('.close').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{detail.querySelector('video')?.pause()});
$('#badge').onclick=()=>show(projects.find(p=>p.interactiveBadge));

$('#share').onclick=()=>{
  const grid=window.portfolioQRGrid;
  if(!grid.length){
    openDetail('<div class="copy"><h2>Share portfolio</h2><p>Host the portfolio on a public website or enter its public address in site-settings.js to generate a scannable QR code.</p></div>');
    return;
  }
  const canvas=document.createElement('canvas'), n=grid.length, scale=8;
  canvas.width=canvas.height=(n+8)*scale;
  const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='#000';
  grid.forEach((row,y)=>row.forEach((on,x)=>{if(on)ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale)}));
  const png=canvas.toDataURL('image/png');
  openDetail('<div class="copy" style="text-align:center"><h2>Share portfolio</h2><img class="qrImage" width="220" src="'+png+'" alt="QR code for the portfolio"><p class="qrAddress">'+html(portfolioUrl)+'</p><a class="btn" href="'+png+'" download="portfolio-qr.png">Save QR code</a></div>');
};
