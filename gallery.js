const galleries = [
  [['dashboard','Detection findings'],['timeline','Timeline and normalized record'],['matrix','MITRE ATT&CK mappings']],
  [['overview','Practice session overview'],['tracker','Challenge tracker'],['report','Report with flag fields redacted']],
  [['companion','Companion workspace'],['privacy','Session permissions'],['roadmap','Prototype roadmap']]
];
const modal=document.querySelector('dialog');
const [closeButton,prev,next]=modal.querySelectorAll('button');
let project, slide;
function show(index){
  const items=galleries[project];
  slide=(index+items.length)%items.length;
  const [file,label]=items[slide];
  const img=modal.querySelector('img');
  img.alt=label;
  img.src='assets/'+file+'.webp';
  modal.querySelector('a').href=img.src;
  modal.querySelector('strong').textContent=document.querySelectorAll('h3')[project].textContent;
  modal.querySelector('span').textContent=(slide+1)+' / '+items.length+' · '+label;
}
document.querySelectorAll('.preview').forEach((button,i)=>button.onclick=()=>{
  project=i; show(0); modal.showModal();
});
closeButton.onclick=()=>modal.close();
prev.onclick=()=>show(slide-1);
next.onclick=()=>show(slide+1);
modal.onkeydown=e=>{
  if(e.key==='ArrowRight')next.click();
  if(e.key==='ArrowLeft')prev.click();
};
modal.onclick=e=>{if(e.target===modal)modal.close()};

const navigation = [...document.querySelectorAll('nav a')];
function highlightSection() {
  const nearEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
  const current = nearEnd ? navigation.at(-1) : navigation.filter(a =>
    document.querySelector(a.hash).getBoundingClientRect().top <= 130
  ).at(-1);
  for (const a of navigation) {
    if(a === current) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
addEventListener('scroll',highlightSection,{passive:true});
highlightSection();

// A GitHub README cannot set a cross-origin download attribute.
if(new URLSearchParams(location.search).get('download') === 'resume'){
  history.replaceState(null,'',location.pathname);
  document.getElementById('download').click();
}
