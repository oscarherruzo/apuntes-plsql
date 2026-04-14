// SCROLL PROGRESS
window.addEventListener('scroll',()=>{
  const h=document.documentElement;
  const pct=h.scrollTop/(h.scrollHeight-h.clientHeight)*100;
  document.getElementById('progressBar').style.width=pct+'%';
  document.getElementById('toTop').classList.toggle('show',h.scrollTop>400);
});

// SCROLL SPY
const navLinks=document.querySelectorAll('#sidebar a');
const headings=[];
navLinks.forEach(a=>{
  const id=a.getAttribute('href')?.slice(1);
  if(id){const el=document.getElementById(id);if(el)headings.push({el,link:a})}
});
let spyTick;
window.addEventListener('scroll',()=>{
  if(spyTick)return;
  spyTick=requestAnimationFrame(()=>{
    spyTick=null;
    let current=headings[0];
    for(const h of headings){if(h.el.getBoundingClientRect().top<=100)current=h}
    navLinks.forEach(l=>l.classList.remove('active'));
    if(current)current.link.classList.add('active');
    // scroll nav into view
    if(current&&current.link){
      current.link.scrollIntoView({block:'nearest',behavior:'smooth'});
    }
  });
});

// SEARCH
function handleSearch(q){
  q=q.trim().toLowerCase();
  // remove old highlights
  document.querySelectorAll('.highlight-search').forEach(el=>{
    el.replaceWith(el.textContent);
  });
  if(q.length<2)return;
  // find first match and scroll
  const content=document.getElementById('content');
  const walker=document.createTreeWalker(content,NodeFilter.SHOW_TEXT);
  let first=null;
  while(walker.nextNode()){
    const node=walker.currentNode;
    if(node.parentElement.tagName==='SCRIPT'||node.parentElement.tagName==='STYLE')continue;
    const idx=node.textContent.toLowerCase().indexOf(q);
    if(idx!==-1&&!first){
      first=node.parentElement;
      first.scrollIntoView({behavior:'smooth',block:'center'});
      break;
    }
  }
}

// MOBILE SIDEBAR
function toggleSidebar(){
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('show');
}

// close sidebar on nav click (mobile)
document.querySelectorAll('#sidebar a').forEach(a=>{
  a.addEventListener('click',()=>{
    if(window.innerWidth<=900){
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('overlay').classList.remove('show');
    }
  });
});

// Re-highlight code with Prism
document.querySelectorAll('pre code').forEach(el=>{
  if(!el.classList.contains('language-plsql')&&!el.classList.contains('language-sql')){
    el.classList.add('language-sql');
  }
  Prism.highlightElement(el);
});