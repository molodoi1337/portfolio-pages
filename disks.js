// The labels, shutters and shells are drawn separately, at the display resolution.
(() => {
  const skins = [
    {top:'#5185fc',mid:'#2961eb',low:'#1c45bc',base:'#12327e',ink:'#234fdf',name:'Бросаю',tag:'Веб-сервис',type:'PWA'},
    {top:'#44454a',mid:'#292a2d',low:'#18191b',base:'#0a0a0b',ink:'#202122',name:'Авито',tag:'Парсер',type:'PYTHON'},
    {top:'#ff8a4c',mid:'#ff6223',low:'#ed4913',base:'#ac2c08',ink:'#f05218',name:'Сайты',tag:'Веб-проекты',type:'WEB'}
  ]
  function seedTexture(){
    // Small tile of material grain. No image or network request needed.
    const texture=document.createElement('canvas'),s=texture.width=texture.height=160
    const ctx=texture.getContext('2d'),im=ctx.createImageData(s,s)
    let seed=39
    for(let i=0;i<im.data.length;i+=4){
      seed=(seed*16807)%2147483647
      im.data[i]=im.data[i+1]=im.data[i+2]=seed%255
      im.data[i+3]=255
    }
    ctx.putImageData(im,0,0)
    return texture.toDataURL()
  }
  const pixels=seedTexture()
  const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  function print(k,ink){
    if(k===0)return '<g fill="none" stroke="'+ink+'" stroke-width="3.2">'+series(17,j=>'<ellipse cx="'+(89+j*18.6)+'" cy="413" rx="43" ry="76" transform="rotate('+(28*Math.sin(j/3.3))+ ' '+(89+j*18.6)+' 413)"/>')+'</g>'
    if(k===1)return '<g fill="#222224">'+series(31,j=>'<rect x="'+(42+j*13)+'" y="'+(378-29*Math.sin(j*.24-1.6))+'" width="7" height="135" transform="skewX(-11) translate(75)"/>')+'</g><path fill="#fa5421" d="M56 423h369v6H56z"/>'
    return '<g fill="none" stroke="'+ink+'" stroke-width="3.4" transform="translate(222 470) scale(1.05 .92) rotate(-17)">'+series(19,j=>'<ellipse rx="186" ry="124" transform="rotate('+j*10+')"/>')+'</g>'
  }
  function shell(k) {
    const s=skins[k]
    const path='M12 5H437L474 42V477Q474 486 465 486H12Q3 486 3 477V14Q3 5 12 5Z'
    const holes='M15 437v25h24v-25Z M437 437v25h24v-25Z'
    const symbol='<path d="M21 0h8v9h5V0h8v24h-8v-9h-5v9h-8ZM45 0h12q11 0 11 12T57 24H45Zm8 6v12h3q4 0 4-6T56 6Z" transform="translate(385 55) skewX(-11) scale(.86)"/><path d="M21 49l12-18 12 18h-8v10h-8V49z"/>'
    const plate='M61 3H266V149Q266 159 257 159H71Q61 159 61 149Z M96 20V143H139V20Z'
    const plastic='<path d="M278 5h105v140q0 17-17 17H74q-17 0-17-17V6" fill="black" opacity=".22"/><path d="M382 7v137q0 18-17 18H73q-15 0-16-16" fill="none" stroke="white" opacity=".27" stroke-width="2"/><path d="M267 7h111v138q0 11-11 11H267z" fill="#222" opacity=".09"/>'
    const sticker='<rect x="51" y="188" width="374" height="303" rx="9"/>'
    // Prefix all paint references so independent instances can coexist on the page.
    const art = `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" width="100%" height="100%" viewBox="0 0 480 496">
    <defs>
      <linearGradient id="shell" x2="0.74" y2="1"><stop stop-color="${s.top}"/><stop offset=".47" stop-color="${s.mid}"/><stop offset="1" stop-color="${s.low}"/></linearGradient>
      <linearGradient id="rim" x2=".22" y2="1"><stop stop-color="#fff" stop-opacity=".85"/><stop offset=".1" stop-color="#fff" stop-opacity=".36"/><stop offset=".85" stop-color="#000" stop-opacity=".13"/><stop offset="1" stop-color="#000" stop-opacity=".53"/></linearGradient>
      <linearGradient id="paper" x2=".2" y2="1"><stop stop-color="#fffef9"/><stop offset=".62" stop-color="#f8f6f0"/><stop offset="1" stop-color="#ebe9e3"/></linearGradient>
      <linearGradient id="steel" x2=".98" y2=".23">
      <stop stop-color="#909193"/><stop offset=".065" stop-color="#b5b7ba"/><stop offset=".29" stop-color="#f3f3f3"/><stop offset=".57" stop-color="#c5c6c7"/><stop offset=".82" stop-color="#999c9e"/><stop offset="1" stop-color="#c5c6c7"/></linearGradient>
      <pattern id="grain" width="114" height="114" patternUnits="userSpaceOnUse"><image width="114" height="114" href="${pixels}"/></pattern>
      <pattern id="metal" width="350" height="114" patternUnits="userSpaceOnUse"><image width="350" height="114" preserveAspectRatio="none" href="${pixels}"/></pattern>
      <clipPath id="window"><path fill-rule="evenodd" clip-rule="evenodd" d="${plate}"/></clipPath>
      <clipPath id="clip"><rect x="57" y="194" width="362" height="282" rx="5"/></clipPath>
      <clipPath id="shape"><path d="${path+holes}" clip-rule="evenodd"/></clipPath>
    </defs>
    <path d="${path+holes}" fill="${s.base}" fill-rule="evenodd" transform="translate(2 7)" stroke="${s.base}" stroke-width="1.8"/>
    <path fill="none" stroke="#fff" opacity=".2" d="M8 486q1 3 10 3h447"/>
    <path d="${path+holes}" fill="url(#shell)" fill-rule="evenodd" stroke="${s.base}" stroke-width="2"/>
    <g clip-path="url(#shape)">
      <path d="${path+holes}" fill="none" stroke="url(#rim)" stroke-width="6"/>
      <path d="M5 274V15Q5 7 14 7H437L472 43" stroke="white" stroke-width="2" opacity=".5" fill="none"/>
      <g transform="translate(0 1.65)" fill="white" opacity=".35">${symbol}</g>
      <g fill="#000" opacity=".43">${symbol}</g>
      <g transform="translate(0 2)" fill="white" opacity=".35">${sticker}</g>
      <g fill="#000" opacity=".3">${sticker}</g>
      <g transform="translate(1 3) scale(.995 1)" fill="${s.low}">${sticker}</g>
      ${plastic}
      <rect x="0" y="0" width="480" height="496" fill="url(#grain)" opacity=".165" style="mix-blend-mode:overlay"/>
      <path d="M9 99H6V77h3M468 99h4V77h-4M7 387h9v16H7m464-16h-9v16h9" fill="#000" opacity=".4"/>
      <g opacity=".38" stroke-width="1.7" fill="none">${series(5,i=>'<path d="M443 '+(356+i*6)+'h14" stroke="#000"/><path d="M443 '+(357+i*6)+'h14" stroke="#fff" opacity=".52"/>')}</g>
      <path d="M16 437v25h22M438 437v25h23" stroke="white" stroke-width="2.7" opacity=".53" fill="none"/>
      <path d="M14 437h26v27m396-27h26v27" stroke="black" stroke-width="2.8" opacity=".62" fill="none"/>
      <rect x="16" y="411" width="22" height="21" rx="1" fill="#111" opacity=".51"/>
      <path d="M19 414h17v15H19z" fill="#303036"/><path d="M19 416h17" stroke="white" opacity=".4"/>
    </g>
    <rect x="15" y="438" width="24" height="23" fill="#151518"/><path d="M18 441h18v6H18z" fill="#303035"/>
    <path d="${plate}" fill-rule="evenodd" fill="black" opacity=".55" transform="translate(2 4)"/>
    <path d="${plate}" fill-rule="evenodd" fill="url(#steel)" stroke="#555556" stroke-width="1.6"/>
    <g clip-path="url(#window)">
      <rect width="280" height="162" fill="url(#metal)" opacity=".24" style="mix-blend-mode:overlay"/>
      ${series(165,i=>'<path d="M59 '+i+'h209" fill="none" stroke="'+(i%3==0?'#fff':'#222')+'" opacity="'+(.022+((i*33)%17)*.004)+'" stroke-width=".58"/>')}
      <path d="M63 154V5h202" stroke="#fff" opacity=".8" fill="none" stroke-width="3"/>
      <path d="M62 7h203" stroke="#111" stroke-width="1.2" opacity=".58"/>
      <path d="M61 10h203M61 14h204" stroke="#fff" stroke-width="1" opacity=".8"/>
      <path d="M265 8v142q0 8-8 8H69" stroke="#515355" stroke-width="3" fill="none"/>
      <path d="M69 156h186q8 0 8-7" stroke="#fafafa" stroke-width="1.7" opacity=".85" fill="none"/>
      <path d="M94 21v124h46M141 21v124" fill="none" stroke="#fdfcf9" stroke-width="2" opacity=".64"/>
    </g>
    <path d="M97 21h41v121H97z" fill="${s.base}"/><path d="M100 25h36v117h-36z" fill="${s.mid}"/>
    <path d="M100 25h36v117h-36z" fill="url(#grain)" opacity=".11"/><path d="M96 143V20h43" fill="none" stroke="black" opacity=".62" stroke-width="2.3"/>
    <g transform="translate(214 119) skewX(-17)" fill="#535455" opacity=".77"><rect width="8" height="23" rx="1.6"/><rect width="8" height="23" x="10.5" rx="1.6"/><rect width="8" height="23" x="21" rx="1.6"/></g>
    <rect x="57" y="196" width="363" height="283" rx="6" fill="black" opacity=".5"/>
    <g clip-path="url(#clip)">
      <rect x="57" y="194" width="362" height="282" fill="url(#paper)"/>
      <rect x="57" y="194" width="362" height="43" fill="${s.ink}"/>
      <g font-family="Inter,Arial,sans-serif">
        <g fill="#fff" font-weight="570" font-size="17" letter-spacing="-.45"><text x="74" y="222">molodoi</text><text x="400" text-anchor="end" y="222">0${k+1}</text></g>
        <text x="73" y="302" font-size="61" font-weight="620" letter-spacing="-4.2" fill="#19191a">${s.name}</text>
        <text x="76" y="331" font-size="20" font-weight="510" letter-spacing="-.8" fill="#212123">${s.tag}</text>
      </g>
      <g fill="#212123" transform="translate(342 271)">${series(19,i=>'<rect x="'+(i*3.2)+'" width="'+(1+(i*7%5)*.44)+'" height="35"/>')}<text font-family="monospace" y="57" font-size="13.8" font-weight="bold" letter-spacing=".5">1.44 MB</text></g>
      <svg x="57" y="351" width="362" height="128" viewBox="57 351 362 128" overflow="hidden">${print(k,s.ink)}</svg>
      <path d="M57 475h362" stroke="black" opacity=".22" stroke-width="2.4"/>
      <path d="M58 195h359" stroke="white" opacity=".62" stroke-width="2"/>
      <rect x="57" y="194" width="362" height="282" fill="url(#grain)" opacity=".095" style="mix-blend-mode:multiply"/>
    </g></svg>`
    return art.replace(/(id="|url\(#)([a-z]+)/g,(_,p,id)=>p+'fd'+k+'-'+id)
  }
  document.querySelectorAll('.material').forEach((el,k)=>el.innerHTML=shell(k))
})()