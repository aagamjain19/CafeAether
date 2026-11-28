document.addEventListener('DOMContentLoaded',()=>{
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
  const $=s=>document.querySelector(s);

  // mobile nav
  const toggle=$('.menu-toggle'),nav=$('nav');
  if(toggle)toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});

  // menu filter
  const list=$('#menu-list');
  if(list){
    const LABEL={Cold:'Iced'};
    const render=cat=>{
      list.replaceChildren();
      (cat==='All'?MENU:MENU.filter(x=>x.category===cat)).forEach(item=>{
        const card=el('article','menu-card');card.dataset.cat=item.category;
        const art=el('div','art',item.emoji);art.setAttribute('aria-hidden','true');
        card.append(art,el('span','category',LABEL[item.category]||item.category),el('h3','',item.name),el('p','',item.description),el('div','price','₹'+item.price));
        list.append(card);
      });
    };
    document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
      document.querySelectorAll('.filter').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
      btn.classList.add('active');btn.setAttribute('aria-pressed','true');render(btn.dataset.category);
    }));
    render('All');
  }

  // contact form
  const form=$('#contact-form');
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      form.querySelectorAll('.error').forEach(x=>x.textContent='');
      const f=form.elements,name=f['name'].value.trim(),email=f['email'].value.trim(),message=f['message'].value.trim(),type=f['type'].value;
      let valid=true;const err=(id,msg)=>{$('#'+id+'-error').textContent=msg;valid=false};
      if(name.length<2)err('name','Add your name (at least 2 characters).');
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))err('email','That email looks off. Try name@example.com.');
      if(!type)err('type','Pick what this is about.');
      if(message.length<10)err('message','Say a bit more (at least 10 characters).');
      if(!valid)return;
      const notice=$('#form-notice');
      try{
        const saved=JSON.parse(localStorage.getItem('aether_requests')||'[]');
        saved.push({name,email,type,message,createdAt:new Date().toISOString()});
        localStorage.setItem('aether_requests',JSON.stringify(saved));
        notice.textContent='Saved in this browser for the demo. Nothing was sent to the café (it\u2019s fictional, remember?) ✨';
        form.reset();
      }catch{notice.textContent='Your note checks out, but browser storage is off, so nothing was saved or sent.'}
      notice.hidden=false;
    });
  }
});
