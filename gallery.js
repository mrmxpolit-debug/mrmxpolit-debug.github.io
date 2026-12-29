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
