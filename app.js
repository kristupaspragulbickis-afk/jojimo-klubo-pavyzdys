// The page itself, made for the riding club Ties Baltija. The form field "car" holds the wished time, so that the shared form rules and tests fit.
Base.start((t,lang)=>{
const G=Base.G,e=Base.esc,$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],shots=['pazintis','miskas','manezas','arklide'],rate=String(G.rating).replace('.',lang==='en'?'.':',');
let pick=[0,1,2,3].includes(Base.kept('pick'))?Base.kept('pick'):0;
const pic=(n,s,alt,o)=>Base.pic(n,s,{alt,...o});
$('#app').innerHTML=`
<main id="top"><section class="open">
 <div class="saddle">${pic('ausys','(min-width:960px) 50vw,100vw',t.altHero,{first:true,w:1350,h:1800})}</div>
 <div class="side"><header><a class="name" href="#top">Ties Baltija<small>${t.club}</small></a><div class="langs">${['lt','en','ru'].map(l=>`<button type="button" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div></header>
 <div class="say"><p class="demo">${t.demo}</p><h1>${t.h1}</h1><p>${t.lead}</p><p class="at"><a href="${G.tel}">${G.phone}</a><span>${t.addr}</span></p></div>
 <div class="choice" id="choice"><h2>${t.q}</h2><div class="opts">${t.c.map((x,i)=>`<button type="button" data-pick="${i}">${x[0]}</button>`).join('')}</div>
 <div class="fits" aria-live="polite"><div id="fitPic"></div><div><h3 id="fitH"></h3><p id="fitP"></p><a class="go" href="#form">${t.ask}</a></div></div></div></div>
</section>
<section class="serv" id="serv"><div class="lesson">${pic('pamoka','(min-width:960px) 42vw,100vw',t.altServ)}</div><div><h2>${t.servH}</h2><ul>${t.s.map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul></div></section>
<section class="horses" id="horses"><div class="h0">${pic('kumeliukas','(min-width:960px) 56vw,100vw',t.altH[0])}</div><div class="talk"><h2>${t.horsesH}</h2><p>${t.horsesP}</p></div>
 <div class="h1">${pic('draugai','(min-width:960px) 40vw,100vw',t.altH[1])}</div><div class="h2">${pic('medis','(min-width:960px) 28vw,50vw',t.altH[2])}</div><div class="h3">${pic('ganykla','(min-width:960px) 28vw,50vw',t.altH[3])}</div></section>
<section class="know"><div><h2>${t.prepH}</h2><ul>${t.prep.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="rate"><h2>${t.revH}</h2><p>${t.revP(rate,G.reviews)}</p><a href="${e(G.reviewsUrl)}" target="_blank" rel="noopener">${t.revA}</a></div></section>
<section class="book" id="book"><div><h2>${t.formH}</h2><p>${t.formP}</p><p class="ring"><a href="${G.tel}">${G.phone}</a></p></div>
 <div id="box"><form id="form"><p class="sel"><span>${t.selL}: <b id="sel"></b></span><a href="#choice">${t.change}</a></p>
 <label for="car">${t.fCar}</label><input id="car" name="car" autocomplete="off" placeholder="${t.hCar}" maxlength="80"><p class="err" data-err="car"></p>
 <label for="message">${t.fMsg}</label><textarea id="message" name="message" rows="3" maxlength="1000"></textarea><p class="err" data-err="message"></p>
 <label for="name">${t.fName}</label><input id="name" name="name" autocomplete="name" maxlength="80"><p class="err" data-err="name"></p>
 <label for="phone">${t.fPhone}</label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="30"><p class="err" data-err="phone"></p>
 <button class="go" type="submit">${t.send}</button></form></div></section>
</main>
<footer id="contacts"><div><h2>${t.conH}</h2><p>${t.addr}</p><p>${t.conP}</p></div><p class="links"><a href="${G.tel}">${G.phone}</a><a href="mailto:tiesbaltija@gmail.com">tiesbaltija@gmail.com</a><a href="${e(G.map)}" target="_blank" rel="noopener">${t.map}</a><a href="${G.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${G.instagram}" target="_blank" rel="noopener">Instagram</a></p><p class="demo">${t.demo}</p></footer>
<div class="dock" id="dock"><a href="${G.tel}">${t.call}</a><a href="#form">${t.ask}</a></div>`;
const show=()=>{const x=t.c[pick];for(const b of all('[data-pick]'))b.setAttribute('aria-pressed',+b.dataset.pick===pick);$('#fitPic').innerHTML=pic(shots[pick],'(min-width:960px) 17vw,34vw',x[3],{first:true});$('#fitH').textContent=x[1];$('#fitP').textContent=x[2];$('#sel').textContent=x[0]};
for(const b of all('[data-pick]'))b.onclick=()=>{pick=+b.dataset.pick;Base.keep('pick',pick);show()};
show();
Base.form($('#form'),{marked:()=>[t.c[pick][0]],sent:v=>{$('#box').innerHTML=`<div class="done" tabindex="-1"><h3>${t.okH}</h3><dl>${[[t.selL,t.c[pick][0]],[t.fCar,v.car],[t.fMsg.replace(/ \(.*/,''),v.message],[t.fName,v.name],[t.fPhone,v.phone]].filter(x=>x[1]).map(([a,c])=>`<div><dt>${a}</dt><dd>${e(c)}</dd></div>`).join('')}</dl><p>${t.okP}</p><button type="button" class="redo" id="again">${t.again}</button></div>`;$('.done').focus();$('#again').onclick=()=>{Base.forget();$(`[data-lang=${lang}]`).click();$('#book').scrollIntoView()}}});
Base.dock($('#dock'),'#choice','#form','.fits .go','.done','footer');
});
