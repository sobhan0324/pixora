let language='fa';
const langToggle=document.getElementById('langToggle');
function setLanguage(next){language=next;document.documentElement.lang=next;document.documentElement.dir=next==='fa'?'rtl':'ltr';document.querySelectorAll('[data-fa][data-en]').forEach(el=>{const v=el.dataset[next];if(v&&el.tagName!=='INPUT'&&el.tagName!=='TEXTAREA')el.innerHTML=v;});langToggle.textContent=next==='fa'?'EN':'فا';}
langToggle?.addEventListener('click',()=>setLanguage(language==='fa'?'en':'fa'));
const modal=document.getElementById('accountModal');
document.getElementById('openAccount')?.addEventListener('click',()=>{modal.hidden=false;});
document.getElementById('closeAccount')?.addEventListener('click',()=>{modal.hidden=true;});
modal?.addEventListener('click',e=>{if(e.target===modal)modal.hidden=true;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal)modal.hidden=true;});
const form=document.getElementById('orderForm'), statusBox=document.getElementById('formStatus');
form?.addEventListener('submit',async e=>{e.preventDefault();const btn=form.querySelector('button[type="submit"]');btn.disabled=true;statusBox.textContent=language==='fa'?'در حال ثبت سفارش…':'Submitting…';try{const data=Object.fromEntries(new FormData(form).entries());const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const j=await r.json();if(!r.ok)throw new Error(j.error||'خطا');statusBox.textContent=(language==='fa'?'سفارش با موفقیت ثبت شد. کد پیگیری: ':'Order received. Tracking ID: ')+j.id;form.reset();}catch(err){statusBox.textContent=language==='fa'?'ثبت سفارش انجام نشد؛ سرور در دسترس نیست یا خطایی رخ داده است.':'Could not submit. Server unavailable or an error occurred.';}finally{btn.disabled=false;}});
