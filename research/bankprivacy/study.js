const get=id=>document.getElementById(id);
const points=JSON.parse(get('points').textContent);
const elements=Array.from(document.querySelectorAll('[data-en]'));
elements.forEach(el=>el.dataset.vi=el.textContent);
let en=new URL(location.href).searchParams.get('lang')==='en';
const viTitle=document.title;
let model='HGB',task='geography';
function render(){
 const d=points[model+task],fmt=(v,k)=>v.toFixed(k).replace('.',en?'.':',');
 const mean=i=>d.reduce((a,v)=>a+v[i],0)/d.length;
 const lower=d.filter(row=>row[1]<row[0]).length;
 get('mean').textContent=model+' · ROC-AUC '+fmt(mean(0),4)+' → '+fmt(mean(1),4)+' · '+(en?'Lower in '+lower+'/15 folds':'Giảm ở '+lower+'/15 cặp');
 const narrow=get('plot').clientWidth<450;
 const w=narrow?312:710,h=narrow?370:406;
 const a=Math.floor(Math.min(...d.flat())*100)/100;
 const b=Math.ceil(Math.max(...d.flat())*100)/100;
 const x=v=>38+(w-60)*(v-a)/(b-a);
 let chart='';
 const ticks=narrow?3:5;
 for(let i=0;i<ticks;i++){
  const v=a+(b-a)*i/(ticks-1);
  chart+='<path d="M'+x(v)+' 16V'+(h-35)+'" stroke="#d4dfdf"/><text x="'+x(v)+'" y="'+(h-12)+'" text-anchor="middle">'+fmt(v,3)+'</text>';
 }
 d.forEach(([v1,v2],i)=>{
  const y=25+i*(h-68)/14;
  chart+='<text x="2" y="'+(y+4)+'">'+(i+1)+'</text><path d="M'+x(v1)+' '+y+'H'+x(v2)+'" stroke="#8c9fa5" stroke-width="2"/><circle cx="'+x(v1)+'" cy="'+y+'" r="5" fill="#c24c1a"/><path d="M'+x(v2)+' '+y+'m0 -6l6 6 -6 6 -6 -6z" fill="#007565" stroke="white"/>';
 });
 get('plot').innerHTML='<svg viewBox="0 0 '+w+' '+h+'" font-size="'+(narrow?11:13)+'" fill="#435766">'+chart+'</svg>';
}
function translate(){
 document.documentElement.lang=en?'en':'vi';
 document.title=en?'BankPrivacy Lab · Banking data privacy | Henry Le':viTitle;
 get('back').href='../../'+(en?'?lang=en':'')+'#research';
 get('lang').textContent=en?'VI':'EN';get('lang').lang=en?'vi':'en';
 elements.forEach(el=>el.textContent=el.dataset[en?'en':'vi']);
 render();
}
get('lang').onclick=()=>{
 en=!en;
 const u=new URL(location.href);
 if(en)u.searchParams.set('lang','en');else u.searchParams.delete('lang');
 history.replaceState(null,'',u);
 translate();
};
for(const group of ['tasks','models']){
 const buttons=get(group).querySelectorAll('button');
 buttons.forEach(b=>b.onclick=()=>{
  if(group==='tasks')task=b.value;else model=b.value;
  buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));render();
 });
}
translate();
window.addEventListener('resize',render);
