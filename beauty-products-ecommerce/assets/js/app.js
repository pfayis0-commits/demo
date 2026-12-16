
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  let basket = [];
  const count = document.getElementById('cartCount');
  const itemsBox = document.getElementById('cartItems');
  const totalBox = document.getElementById('cartTotal');
  const money = n => '₹' + Number(n).toLocaleString('en-IN');
  function renderBasket() {
    if (!count) return;
    count.textContent = basket.reduce((s, x) => s + x.qty, 0);
    if (itemsBox) itemsBox.innerHTML = basket.length
      ? basket.map((x,i) => `<div class="d-flex justify-content-between gap-2 mb-2"><span>${x.name} × ${x.qty}</span><span>${money(x.price*x.qty)} <button class="btn btn-sm btn-link text-danger remove-item" data-index="${i}">Remove</button></span></div>`).join('')
      : 'Your basket is empty.';
    if (totalBox) totalBox.textContent = money(basket.reduce((s,x)=>s+x.price*x.qty,0));
  }
  document.querySelectorAll('.add-to-cart').forEach(btn => btn.addEventListener('click', () => {
    const item = basket.find(x => x.name === btn.dataset.name);
    if (item) item.qty++; else basket.push({name:btn.dataset.name,price:Number(btn.dataset.price),qty:1});
    renderBasket(); const old=btn.textContent; btn.textContent='Added ✓'; setTimeout(()=>btn.textContent=old,900);
  }));
  if (itemsBox) itemsBox.addEventListener('click', e => {
    const btn=e.target.closest('.remove-item'); if(btn){basket.splice(Number(btn.dataset.index),1);renderBasket();}
  });
  document.querySelectorAll('.appointment-btn,.apply-btn,.enquiry-btn,.profile-btn').forEach(btn => btn.addEventListener('click', () => {
    const field=document.getElementById('interestField'); if(field) field.value=btn.dataset.name||'';
    const form=document.getElementById('get-started'); if(form) form.scrollIntoView({behavior:'smooth'});
    else alert('Selected: '+btn.dataset.name+'. This is a sample profile only.');
  }));
  const form=document.getElementById('demoForm');
  if(form) form.addEventListener('submit',e=>{
    e.preventDefault(); const notice=document.getElementById('formNotice');
    notice.textContent='Thank you! Your demo request was processed in this page only. No data was sent.';
    notice.style.display='block'; form.reset();
  });
});
