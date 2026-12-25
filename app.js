const $ = (s, root=document) => root.querySelector(s)
const $$ = (s, root=document) => Array.from(root.querySelectorAll(s))
const home = $('#home'), detail = $('#case'), about = $('#about'), curtain = $('#transition')
const disks = $$('.disk')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const names = ['brosayu','parser','web']
const shots = {
  today:['diary-3x','Сегодня'],
  pause:['breathing-3x','Пауза'],
  history:['chart-3x','График'],
}
const sites = {
  sklad:['sklad-pro','Склад-Про','Демо системы управления складом с каталогом на 3 000 позиций. Можно выбрать роль, провести приход товара и отменить операцию. Данные хранятся в браузере.','React · TypeScript · IndexedDB','https://molodoi.site/projects/sklad-pro/'],
  torque:['torque','ТОРК','Запись в автосервис со стороны клиента и доска заказов для мастера. Для входа в демо выберите «Администратор». Доступ из России может быть ограничен.','Next.js · Авторизация · CRM','https://frabjous-trifle-5e67a8.netlify.app/'],
  atlas:['style-atlas','Атлас веб-стилей','32 мини-сайта о музыке. В каждом я менял типографику, композицию и анимацию, чтобы показать, как одна тема выглядит в разных стилях — от ар-деко до баухауса.','Веб-дизайн · Анимация · Адаптивная вёрстка','https://molodoi.site/projects/style-atlas/']
}
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const external = (url,title,cl='')=> '<a class="'+cl+'" href="'+url+'" target="_blank" rel="noopener">'+title+' '+icon('out')+'</a>'
const source = name=>'assets/'+name+'.png'
const navLine = () => '<button class="back" data-back>'+icon('back')+'К дискетам</button>'
function switcher(entries,label){
  return '<div class="tabs" role="group" aria-label="'+label+'">'+Object.entries(entries).map(([id,item],i)=>'<button data-id="'+id+'" aria-pressed="'+(i===0)+'">'+item[1]+'</button>').join('')+'</div>'
}
function buildCase(k){
  const copy = [
    `<div class="kind">01　/　Главный проект · PWA</div>
    <h1>Бросаю</h1>
    <p class="lead">Разработал дневник для тех, кто бросает курить. Подключил вход по коду из письма и оплату подписки через Robokassa.</p>
    <p class="feature"><strong>Вход без пароля.</strong> Пользователь указывает почту. Сервис отправляет одноразовый код через Yandex Cloud Postbox.</p>
    <p class="feature"><strong>Личный кабинет.</strong> После подтверждения оплаты пользователь видит, до какого числа действует подписка и сколько дней осталось.</p>
    <p class="feature"><strong>Без интернета.</strong> Если в метро захотелось курить, это можно сразу отметить. При следующем запуске с интернетом дневник синхронизирует записи.</p>
    <div class="stack">React · TypeScript · PHP · SQLite</div>
    <div class="actions"><button class="ink" data-enlarge>Увеличить экран ${zoom()}</button>${external('https://brosayukurit.ru/','Сайт проекта')}</div>`,
    `<div class="kind">02　/　Автоматизация</div>
    <h1>Парсер Авито</h1>
    <p class="lead">Как найти телефон с разбитой крышкой, если в заголовке только модель?</p>
    <p>Я сделал парсер для поиска айфонов с конкретными неисправностями. Он проверяет заголовок и полное описание каждого объявления, а подходящие варианты присылает в Telegram.</p>
    <p>Чтобы сократить число запросов к Авито, я добавил кеш. В течение шести часов парсер использует сохранённые описания.</p>
    <div class="stack">Python · Playwright · SQLite</div>
    <p class="proof">Проверил запуск на Windows и macOS. Все 179 тестов прошли.</p>`,
    `<div class="kind">03　/　Сайты и сервисы</div><h1 id="site-title" aria-live="polite"></h1><p class="lead" id="site-desc"></p>
    <div class="stack" id="site-stack"></div><div class="actions" id="site-links"></div>`
  ]
  const stage = [
    `<div class="phone-zone"><button class="device" data-enlarge aria-label="Увеличить экран дневника"><div class="glass"><div class="clock">09:41 <span>▴ ◔ ▰</span></div>
        <img alt="Экран дневника" id="diary-img" src="${source(shots.today[0])}"><i></i></div></button></div>
    ${switcher(shots,'Экран дневника')}<small>Снимки приложения с тестовыми данными</small>`,
    `<div class="experiment">
       <div class="run-head"><span class="window-dots"></span>Пример фильтрации</div>
       <div class="run-body">
       <label for="phrase">Ищем фразу</label>
       <div class="query"><input id="phrase" type="search" maxlength="60" placeholder="Введите слово или фразу" value="разбита задняя крышка" autocomplete="off"></div>
       <div class="ad">
       <div class="ad-head"><div class="ad-icon">${miniPhone()}</div><div><strong id="ad-title">iPhone 14 Pro, 128 ГБ</strong><span>24 000 ₽</span></div></div>
       <div class="description"></div>
       </div>
       <button class="toggler" role="switch" aria-checked="false" id="scan">Полное описание<i></i></button>
       <div class="outcome" role="status" aria-live="polite"></div></div>
    </div><small>Включите полное описание или введите свою фразу</small>`,
    `<button class="preview" data-enlarge aria-label="Увеличить снимок сайта"><span class="run-head"><span class="window-dots"></span><span id="domain"></span>${zoom()}</span><img id="web-img" src="${source(sites.sklad[0])}" alt="Склад-Про"></button>
    ${switcher(sites,'Выберите веб-проект')}<small>Нажмите на снимок, чтобы увеличить</small>`
  ]
  detail.dataset.project=names[k]
  detail.innerHTML=navLine()+'<div class="pair"><div class="context">'+copy[k]+'</div><div class="stage">'+stage[k]+'</div></div>'
  $('[data-back]').onclick=leave
  if(k===1){
    const sw=$('#scan')
    const input=$('#phrase')
    const title='iPhone 14 Pro, 128 ГБ', summary='Экран целый, всё работает. Комплект на фото'
    const highlight=(element,text,key)=>{
      const lower=text.toLowerCase()
      const parts=[]
      let start=0, index
      while(key && (index=lower.indexOf(key,start))!==-1){
        const mark=document.createElement('mark')
        mark.textContent=text.slice(index,index+key.length)
        parts.push(text.slice(start,index),mark)
        start=index+key.length
      }
      element.replaceChildren(...parts,text.slice(start))
      return start>0
    }
    const update=(full)=>{
      sw.setAttribute('aria-checked',String(full))
      const key=input.value.trim().toLowerCase().replace(/\s+/g,' ')
      const text=full?summary+'. Из недостатков — разбита задняя крышка.':summary
      const matchTitle=highlight($('#ad-title'),title,key)
      const matchText=highlight($('.description'),text,key)
      const found=matchTitle||matchText
      const result=$('.outcome')
      result.classList.toggle('found',found)
      const html=!key?'Введите фразу для проверки.':found?'<b>✓</b> Совпадение '+(matchTitle&&matchText?'в заголовке и описании':matchTitle?'в заголовке':'в описании')+'.':full?'<b>−</b> Фразы нет в объявлении.':'<b>−</b> Пропущено. В отрывке нет этой фразы.'
      if(result.innerHTML===html)return
      result.innerHTML=html
      if(!motion.matches)result.animate([{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:270})
    }
    update(false)
    sw.onclick=()=>update(sw.getAttribute('aria-checked')==='false')
    input.oninput=()=>update(sw.getAttribute('aria-checked')==='true')
    input.onfocus=()=>input.select()
    return
  }
  const dict=k===0?shots:sites, im=$(k===0?'#diary-img':'#web-img')
  function setView(id){
    const [file,name,desc,tech,url]=dict[id]
    im.src=source(file)
    im.alt=k===0?'Бросаю. '+name:name
    $$('.tabs button').forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.id===id)))
    if(k===2){
      $('#domain').textContent=new URL(url).hostname
      $('#site-title').textContent=name
      $('#site-desc').textContent=desc
      $('#site-stack').textContent=tech
      $('#site-links').innerHTML=external(url,'Открыть демо','ink')+external('https://molodoi.site/','Все работы')
    }
    if(!motion.matches)im.animate([{opacity:.32,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:310})
  }
  const tabs=$$('.tabs button')
  const step=delta=>{
    const i=tabs.findIndex(t=>t.getAttribute('aria-pressed')==='true')
    const tab=tabs[(i+delta+tabs.length)%tabs.length]
    setView(tab.dataset.id)
    if(viewer.open)expandImage(im)
    else tab.focus({preventScroll:true})
  }
  $('.tabs').onkeydown=viewer.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      step(e.key==='ArrowLeft'?-1:1)
    }
  }
  $('.prev',viewer).onclick=()=>step(-1)
  $('.next',viewer).onclick=()=>step(1)
  tabs.forEach(t=>t.onclick=()=>setView(t.dataset.id))
  setView(k===0?'today':'atlas')
  $$('[data-enlarge]').forEach(t=>t.onclick=()=>expandImage(im))
}
function miniPhone(){
  return '<svg viewBox="0 0 42 64" fill="none"><rect x="2" y="1" width="38" height="62" rx="8" fill="#807689" stroke="#302933"/><rect x="3" y="2" width="36" height="60" rx="7" stroke="#ddd3e5"/><rect x="6" y="5" width="21" height="22" rx="6" fill="#90879b"/><g fill="#28232f" stroke="#cbc4d1" stroke-width="1.4"><circle cx="11.5" cy="11" r="4.3"/><circle cx="21.4" cy="16.1" r="4.3"/><circle cx="11.5" cy="21" r="4.3"/></g><circle cx="21" cy="8" r="2" fill="#f3e7dd"/><g stroke="#d3cfe0" stroke-width=".8"><path d="m3 55 5-6 7-2 2-6 5-3 3-10 5-4 8-2M16 45l7 2 4 5 7 3 4 5M3 31l5 8 9 2 5 6-1 6-3 8M9 34l9 8-5 6-2 6"/></g></svg>'
}
function zoom(){return '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8.5" cy="8.5" r="6"/><path d="m13 13 4.5 4.5M6 8.5h5m-2.5-2.5v5"/></svg>'}
const viewer=document.createElement('dialog')
viewer.className='viewer'
viewer.setAttribute('aria-label','Просмотр снимка')
viewer.innerHTML='<div class="pan"><img alt=""></div><div class="controls"><button class="prev" aria-label="Предыдущий снимок">←</button><span aria-live="polite"></span><button class="next" aria-label="Следующий снимок">→</button></div><form method="dialog"><button class="dismiss" aria-label="Закрыть">×</button></form>'
document.body.append(viewer)
function expandImage(im){
  const large=$('img',viewer)
  large.src=im.src
  large.alt=im.alt
  viewer.classList.toggle('wide',im.id==='web-img')
  $('.controls span',viewer).textContent=im.alt
  if(!viewer.open)viewer.showModal()
  $('.pan',viewer).scrollLeft=0
}
$('#bio').onclick=()=>about.showModal()
for(const popup of [about,viewer]){
  popup.onclick=e=>{
    if(popup===viewer&&e.target.tagName==='IMG')popup.close()
    if(e.target!==popup)return
    const box=popup.getBoundingClientRect()
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)popup.close()
  }
}
// The transition has two layers: a physical disk in perspective and a line drawing behind it.
const curves = 'cubic-bezier(.22,.75,.19,1)'
const templateWire = k=>{
  const gridLines = Array.from({length:11},(_,n)=>'<path d="M75 '+(195+n*26)+'H393"/>').join('')
  const floppy='<path d="M14 5H430L470 45V475Q470 490 455 490H14Q1 490 1 472V21Q1 5 14 5ZM61 4V152H265V5M384 4V160H76M96 20H139V144H96ZM53 193H417V474H53Z"/>'+gridLines
  const screen=k===0?
    '<rect x="114" y="12" width="247" height="477" rx="38"/><rect x="121" y="18" width="233" height="463" rx="34"/><path d="M208 32H268M144 63H331M145 117h131M145 137h108M145 158h149M144 247h181M144 429h185"/><rect x="143" y="188" width="191" height="40" rx="10"/>'+[60,45,68,31,80,54,30].map((n,i)=>'<rect x="'+(146+i*27)+'" width="19" y="'+(390-n)+'" height="'+n+'"/>').join(''):
    '<rect x="-44" y="60" width="570" height="376" rx="16"/><path d="M-44 97h570M-22 80h34m11 0h8M158 80h174M-12 168h468M-12 382h468"/><rect x="-12" y="201" width="110" height="120" rx="10"/>'+Array.from({length:7},(_,i)=>'<path d="M121 '+(210+i*18)+'h'+(165+(i*91)%155)+'"/>').join('')
  return '<svg viewBox="-50 -80 580 650" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.25"><g class="sketch">'+floppy+'</g><g class="outline">'+screen+'</g></svg>'
}
let current=-1,transitioning=false, homeEntry=false
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
function paint(active){
  home.hidden=active!==-1
  detail.hidden=active===-1
  if(active!==-1)buildCase(active)
  document.title=active===-1?'molodoi — портфолио разработчика':['Бросаю','Парсер Авито','Сайты'][active]+' — molodoi'
  window.scrollTo(0,0)
}
const routeIndex=()=>location.hash==="#atlas"?2:names.indexOf(location.hash.slice(1))
function locateDisk(k){
  const el=disks[k], r=el.getBoundingClientRect(),width=el.offsetWidth
  return {x:r.x+r.width/2-innerWidth/2,y:r.y+r.height/2-innerHeight/2,width,turn:getComputedStyle(el).getPropertyValue('--angle')||'0deg'}
}
function anim(node,frames,time,settings={}){
  return node.animate(frames,{duration:time,fill:'both',easing:curves,...settings})
}
function frontLock(locked){
  home.inert=detail.inert=$('header').inert=locked
}
async function route(){
  const target=routeIndex()
  if(transitioning||target===current)return
  const next=target>=0,k=next?target:current,previous=current
  current=target
  homeEntry=!!history.state?.fromDisks
  if(about.open)about.close()
  if(viewer.open)viewer.close()
  if(!motion.matches && !document.hidden){
    headline.classList.remove('pixel')
    transitioning=true
    frontLock(true)
    const front=previous===-1?home:detail
    const position=previous===-1?locateDisk(k):null
    document.body.classList.remove('start')
    document.body.classList.add('transitioning')
    const duration=next?1050:710
    const speed=duration/1030
    const fade=anim(front,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:next?'scale(1.09)':'scale(.94)'}],340*speed)
    curtain.style.setProperty('--beam',['#8ab2ff','#efeff5','#ff9b67'][k])
    const wire=$('.wire')
    wire.innerHTML=templateWire(k)
    const blueprint=$('.outline',wire),sketch=$('.sketch',wire)
    const sheet=$('.raster')
    curtain.hidden=false
    const linear={easing:'linear'}
    anim(sheet,[{opacity:0},{opacity:1,offset:.29},{opacity:1,offset:.69},{opacity:0}],duration,linear)
    anim($('i',curtain),[{opacity:0,transform:'translateX(-20vw)'},{opacity:.9,offset:.36},{opacity:.8,offset:.62},{opacity:0,transform:'translateX(120vw)'}],duration,linear)
    const positions=[{transform:'perspective(900px) translateZ(-300px) rotateX(42deg)',opacity:0},{opacity:0,offset:.19},{transform:'perspective(900px) translateZ(0px) rotateX(0deg)',opacity:1,offset:.46},{transform:'perspective(900px) translateZ(205px)',opacity:1,offset:.68},{transform:'perspective(900px) translateZ(520px)',opacity:0}]
    const direction={direction:next?'normal':'reverse',easing:'linear'}
    anim(wire,positions,duration,direction)
    anim(sketch,[{opacity:1},{opacity:1,offset:.38},{opacity:0,offset:.565},{opacity:0}],duration,direction)
    anim(blueprint,[{opacity:0,strokeDashoffset:860},{opacity:0,offset:.35},{opacity:1,strokeDashoffset:0,offset:.66},{opacity:1,strokeDashoffset:0}],duration,direction)
    let fly
    if(position){
      const {x,y,width,turn}=position
      const scale=Math.min(innerWidth*.67,innerHeight*.47)/width
      fly=document.createElement('div')
      fly.className='flight'
      fly.style.width=width+'px'
      const original=$('.material',disks[k])
      fly.append(...original.children)
      curtain.append(fly)
      const start='translate(-50%,-50%) translate('+x+'px,'+y+'px) rotate('+turn+')'
      const end='translate(-50%,-50%) scale('+scale+')'
      anim(fly,[{transform:start,opacity:1},{transform:end,opacity:1,offset:.62},{transform:end+' scale(1.28)',opacity:0}],duration*.49)
    }
    await wait(duration*.5)
    if(fly){
      $('.material',disks[k]).append(...fly.children)
      fly.remove()
    }
    fade.cancel()
    paint(target)
    const inset=target===-1?home:detail
    anim(inset,[{opacity:0,transform:next?'translateY(12px) scale(.96)':'scale(1.05)'},{opacity:1,transform:'none'}],duration*.48,{fill:'backwards'})
    await wait(duration*.53)
    curtain.hidden=true
    wire.replaceChildren()
    curtain.getAnimations({subtree:true}).forEach(a=>a.cancel())
    document.body.classList.remove('transitioning')
    frontLock(false)
    transitioning=false
  }else paint(target)
  const focus=next?$('.back'):disks[k]
  focus?.focus({preventScroll:true})
  if(routeIndex()!==current)route()
}
history.scrollRestoration='manual'
function enter(n){
  if(transitioning||current!==-1)return
  history.pushState({fromDisks:true},'', '#'+names[n])
  route()
}
function leave(){
  if(transitioning||current===-1)return
  if(homeEntry)history.back()
  else{history.replaceState(null,'','#home');route()}
}
disks.forEach((disk,n)=>{
  disk.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    enter(n)
  })
  disk.addEventListener('pointermove',e=>{
    if(motion.matches||e.pointerType!=='mouse'||transitioning)return
    const r=disk.getBoundingClientRect()
    disk.style.setProperty('--tx',((e.clientX-r.left)/r.width-.5)*17+'deg')
    disk.style.setProperty('--ty',((e.clientY-r.top)/r.height-.5)*-17+'deg')
  })
  disk.addEventListener('pointerleave',()=>{
    disk.style.removeProperty('--tx')
    disk.style.removeProperty('--ty')
  })
})
$('.brand').onclick=e=>{if(!e.metaKey&&!e.ctrlKey){e.preventDefault();leave()}}
addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||about.open||viewer.open||transitioning)return
  if(e.key==='Escape' && e.target.id==='phrase' && e.target.value){
    e.preventDefault()
    e.target.value=''
    e.target.oninput()
    return
  }
  if(e.key==='Escape')leave()
  if(/^[123]$/.test(e.key)&&current===-1)enter(Number(e.key)-1)
})
addEventListener('popstate',route)
addEventListener('hashchange',route)
current=routeIndex()
homeEntry=!!history.state?.fromDisks
if(current<0){
  document.body.classList.add('start')
  setTimeout(()=>document.body.classList.remove('start'),1300)
}else paint(current)
// A movable, low-resolution cross-section of the real headline.
$('#featured').onclick=()=>enter(0)
$$('.keys button').forEach((el,k)=>el.onclick=()=>enter(k))
const headline=$('.intro h1')
const pixelLens=document.createElement('canvas')
pixelLens.className='lens'
pixelLens.setAttribute('aria-hidden','true')
headline.append(pixelLens)
let lensed=false
function prepareLens(){
  if(!headline.offsetWidth||motion.matches)return
  const w=headline.offsetWidth,h=headline.offsetHeight
  const buffer=document.createElement('canvas')
  const s=Math.max(2.4,Math.min(w/104,5)), cols=buffer.width=Math.ceil(w/s),rows=buffer.height=Math.ceil(h/s)
  const c=buffer.getContext('2d')
  const lines=$$('span',headline),style=getComputedStyle(headline)
  c.scale(1/s,1/s)
  c.fillStyle='#111'
  c.textBaseline='alphabetic'
  c.textAlign='center'
  c.font=style.fontWeight+' '+style.fontSize+' Inter,Arial,sans-serif'
  if('letterSpacing' in c)c.letterSpacing=style.letterSpacing
  lines.forEach((el,n)=>c.fillText(el.textContent,w/2,(n+.86)*h/lines.length))
  const data=c.getImageData(0,0,cols,rows).data
  const dpr=Math.min(devicePixelRatio,2)
  pixelLens.width=w*dpr;pixelLens.height=h*dpr
  let g=pixelLens.getContext('2d')
  g.scale(dpr,dpr)
  g.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--bg')
  g.fillRect(0,0,w,h)
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    const a=data[4*(y*cols+x)+3]/255
    g.fillStyle=a<.1?'#e1e2e4':a<.45?'#f37141':y<rows/2?'#151516':'#656568'
    const size=a<.1?1:s*(.13+.83*a)
    g.fillRect(x*s+(s-size)/2,y*s+(s-size)/2,size,size)
  }
  lensed=true
}
headline.addEventListener('pointermove',ev=>{
  if(motion.matches||ev.pointerType!=='mouse')return
  if(!lensed)prepareLens()
  const x=ev.clientX-headline.getBoundingClientRect().left
  headline.style.setProperty('--pos',x+'px')
  headline.classList.add('pixel')
})
headline.addEventListener('pointerleave',()=>headline.classList.remove('pixel'))
document.fonts.ready.then(()=>{lensed=false})
addEventListener('resize',()=>{lensed=false})
