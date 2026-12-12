(function(){
var IMG='assets/img/';
var P={
 black:{name:'Black Soap',he:'סבון פחם פעיל',need:'ניקוי עמוק · פחם פעיל',dot:'#2A2826',tint:'#3A3734',noblend:1,price:149,sale:119,imgs:['black_life.jpg','black_foam.jpg'],
  lead:'סבון פחם פעיל וגלוטתיון לניקוי עמוק של הפנים והגוף. נוצק ביד, 135 גרם.',
  why:'פחם פעיל לניקוי עמוק של הפנים והגוף. מתאים לעור שמן.',
  ben:[['ניקוי עמוק','פחם פעיל שמנקה לעומק את הפנים והגוף.'],['קצף עשיר','קצף לבן וסמיך, ותחושה נקייה ורעננה.'],['פנים וגוף','סבון אחד לכל שגרת המקלחת.']],
  ing:'פחם פעיל, גלוטתיון. [רשימת רכיבים מלאה מהאריזה]'},
 pink:{name:'Brightening Pro',he:'סבון ניקוי יומי לפנים',need:'ניקוי יומי לפנים',dot:'#D99A93',tint:'#F3E4E0',price:99,sale:79,imgs:['pink.jpg','pink_splash.jpg'],
  lead:'סבון ניקוי יומי ועדין לפנים. נוצק ביד, 135 גרם.',
  why:'ניקוי יומי ועדין לפנים, לשגרת בוקר וערב.',
  ben:[['עדין לשימוש יומי','מתאים לשגרת בוקר וערב.'],['תחושה רכה','העור מרגיש נקי ורך אחרי השטיפה.'],['נוצק ביד','כל סבון נוצק ונחתך בעבודת יד.']],
  ing:'[רשימת רכיבים מלאה מהאריזה]'},
 clar:{name:'Clarintim Pro',he:'סבון עדין לגוף',need:'טיפוח עדין לגוף',dot:'#CDB65E',tint:'#F4EFDC',price:149,sale:119,imgs:['clar.jpg','clar2.jpg'],
  lead:'סבון שקוף ועדין לגוף ולאזורים רגישים. נוצק ביד, 135 גרם.',
  why:'סבון עדין לגוף ולאזורים רגישים.',
  ben:[['עדין במיוחד','מתאים לאזורים רגישים בגוף.'],['תחושה רעננה','העור מרגיש נקי ורענן.'],['בסיס שקוף','סבון גליצרין שקוף ונעים.']],
  ing:'[רשימת רכיבים מלאה מהאריזה]'},
 polish:{name:'Polishing Pro',he:'סבון פילינג עדין לפנים',need:'פילינג עדין לפנים',dot:'#B79A68',tint:'#EFE7DA',price:149,sale:119,imgs:['polish_model.jpg','polish_box.jpg','polish_box2.jpg'],
  lead:'סבון פילינג עדין לפנים, לחידוש תחושת העור. נוצק ביד, 135 גרם.',
  why:'פילינג עדין לחידוש תחושת העור, פעם-פעמיים בשבוע.',
  ben:[['פילינג עדין','מרקם שמחליק את תחושת העור.'],['פעמיים בשבוע','משלים את סבון הניקוי היומי.'],['כל סבון ייחודי','דוגמת השיש שונה בכל סבון.']],
  ing:'[רשימת רכיבים מלאה מהאריזה]'},
 orange:{name:'Beauty Plus',he:'סבון לעור שמן ומעורב',need:'לעור שמן ומעורב',dot:'#E0782C',tint:'#F6E6D6',price:99,sale:79,imgs:['acne.jpg','acne_zoom.jpg'],
  lead:'סבון ניקוי מאזן לעור שמן ומעורב, בלי תחושת מתיחה. נוצק ביד, 135 גרם.',
  why:'ניקוי מאזן לעור שמן ומעורב, בלי תחושת מתיחה.',
  ben:[['ניקוי מאזן','מנקה בלי לייבש.'],['לעור שמן ומעורב','מתאים לשימוש יומי.'],['רענן','תחושת ניקיון שנשארת.']],
  ing:'[רשימת רכיבים מלאה מהאריזה]'}
};
var ORDER=['black','pink','clar','polish','orange'];
window.SEMKO={P:P,ORDER:ORDER,IMG:IMG};
function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))}
function ils(n){return '₪'+n}

/* header + footer */
var ICON={search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',menu:'<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
var hdr=$('#site-header');
if(hdr){hdr.outerHTML='<div class="announce">מבצע דצמבר · 20% על כל הסבונים עד 31.12 · משלוח HFD עד הבית</div>'+
 '<header class="site-header"><div class="wrap"><button class="icon-btn menu-btn" aria-label="תפריט" aria-expanded="false">'+ICON.menu+'</button>'+
 '<a class="logo" href="index.html">SEMKO</a><nav class="nav" aria-label="ראשי"><a href="index.html#shop">הסבונים</a><a href="index.html#gift">ערכות ומתנות</a><a href="index.html#finder">איזה סבון מתאים לי?</a><a href="index.html#story">הסיפור שלנו</a><a href="index.html#faq">שאלות</a></nav>'+
 '<div class="icons"><button class="icon-btn" aria-label="חיפוש">'+ICON.search+'</button><button class="icon-btn open-cart" aria-label="סל קניות">'+ICON.bag+'<span class="cart-count"></span></button></div></div></header>';}
var ftr=$('#site-footer');
if(ftr){ftr.outerHTML='<footer class="site-footer"><div class="wrap cols"><div><div class="logo" style="color:#F5F1EA">SEMKO</div><p style="line-height:1.6">סבונים טבעיים בעבודת יד.</p></div>'+
 '<div><h4>חנות</h4>'+ORDER.map(function(k){return '<a href="product.html?p='+k+'">'+P[k].name+'</a>'}).join('')+'</div>'+
 '<div><h4>שירות</h4><a href="index.html#faq">שאלות נפוצות</a><a href="#">משלוחים והחזרות</a><a href="#">וואטסאפ</a><a href="#">הצהרת נגישות</a></div>'+
 '<div><h4>10% על ההזמנה הראשונה</h4><form class="news" onsubmit="event.preventDefault();SEMKO.toast(\'תודה! (דמו בלבד, לא נשמר)\')"><label for="nl" class="sr">אימייל</label><input id="nl" type="email" required placeholder="האימייל שלך"><button>הצטרפות</button></form></div></div>'+
 '<div class="wrap legal">© 2026 SEMKO · תקנון · מדיניות פרטיות · הצהרת נגישות</div></footer>';}
document.body.insertAdjacentHTML('beforeend','<div class="demo-flag">דמו עיצוב · לא האתר החי</div><div class="scrim"></div><aside class="drawer" aria-label="סל קניות"><header><h3>הסל שלך</h3><button class="icon-btn close-cart" aria-label="סגירה">'+ICON.x+'</button></header><div class="ship-bar">משלוח HFD עד הבית · ₪35 · 1–4 ימי עסקים</div><div class="lines"></div><footer><div class="sum"><span>סה״כ</span><b class="total">₪0</b></div><button class="btn" onclick="SEMKO.toast(\'בדמו אין קופה. באתר האמיתי: מעבר לתשלום\')">לתשלום</button></footer></aside><div class="toast" role="status"></div>');

var head=$('.site-header');
window.addEventListener('scroll',function(){head&&head.classList.toggle('scrolled',scrollY>10)},{passive:true});
var mb=$('.menu-btn');if(mb){mb.addEventListener('click',function(){var n=$('.nav');var o=n.classList.toggle('open');mb.setAttribute('aria-expanded',o)});$$('.nav a').forEach(function(a){a.addEventListener('click',function(){$('.nav').classList.remove('open')})})}

/* cart */
var cart=[];try{cart=JSON.parse(localStorage.getItem('semkoDemoCart')||'[]')}catch(e){}
function save(){try{localStorage.setItem('semkoDemoCart',JSON.stringify(cart))}catch(e){}render()}
function render(){
 var n=cart.reduce(function(a,l){return a+l.q},0),c=$('.cart-count');
 if(c){c.textContent=n;c.classList.toggle('on',n>0)}
 var box=$('.lines');if(!box)return;
 if(!cart.length){box.innerHTML='<div class="empty">הסל ריק כרגע</div>'}
 else box.innerHTML=cart.map(function(l,i){var p=P[l.k];return '<div class="line"><img src="'+IMG+p.imgs[0]+'" alt=""><div><div class="nm">'+p.name+'</div><div class="meta">'+l.q+' × '+ils(p.sale)+'</div></div><button class="rm" data-i="'+i+'">הסרה</button></div>'}).join('');
 var t=cart.reduce(function(a,l){return a+l.q*P[l.k].sale},0);$('.total').textContent=ils(t);
 $$('.rm').forEach(function(b){b.onclick=function(){cart.splice(+b.dataset.i,1);save()}});
}
function openCart(){$('.drawer').classList.add('on');$('.scrim').classList.add('on')}
function closeCart(){$('.drawer').classList.remove('on');$('.scrim').classList.remove('on')}
$$('.open-cart').forEach(function(b){b.onclick=openCart});$('.close-cart').onclick=closeCart;$('.scrim').onclick=closeCart;
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeCart()});
var tt;function toast(m){var t=$('.toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2400)}
function add(k,q){q=q||1;var l=cart.filter(function(x){return x.k===k})[0];if(l)l.q+=q;else cart.push({k:k,q:q});save();openCart()}
SEMKO.add=add;SEMKO.toast=toast;render();

/* product cards */
function card(k){var p=P[k];return '<div class="card"><a href="product.html?p='+k+'" style="text-decoration:none;display:flex;flex-direction:column;gap:12px"><div class="ph" style="background:'+p.tint+'"><img loading="lazy" src="'+IMG+p.imgs[0]+'" alt="'+p.name+'"'+(p.noblend?' style="mix-blend-mode:normal"':'')+'><span class="badge">20%−</span></div>'+
 '<div class="need"><span class="dot" style="background:'+p.dot+'"></span>'+p.need+'</div><h3>'+p.name+'</h3><div class="price"><b>'+ils(p.sale)+'</b><s>'+ils(p.price)+'</s></div></a><button class="quick" data-k="'+k+'">הוספה מהירה לסל</button></div>'}
SEMKO.card=card;
$$('[data-cards]').forEach(function(el){var ks=el.dataset.cards==='all'?ORDER:el.dataset.cards.split(',');el.innerHTML=ks.map(card).join('')});
document.addEventListener('click',function(e){var b=e.target.closest('.quick');if(b)add(b.dataset.k,1)});

/* finder */
var F=$('#finder-chips');
if(F){var needs=[['ניקוי יומי לפנים','pink'],['עור שמן','orange'],['ניקוי עמוק','black'],['פילינג עדין','polish'],['גוף ואזורים רגישים','clar']];
 F.innerHTML=needs.map(function(n,i){return '<button class="chip'+(i===0?' on':'')+'" data-k="'+n[1]+'">'+n[0]+'</button>'}).join('');
 function rec(k){var p=P[k],img=$('#rec-img');img.style.opacity=0;setTimeout(function(){img.src=IMG+p.imgs[0];img.alt=p.name;img.style.opacity=1},150);$('#rec-name').textContent=p.name;$('#rec-why').textContent=p.why;$('#rec-link').href='product.html?p='+k;$('#rec-add').dataset.k=k}
 F.addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;$$('.chip',F).forEach(function(c){c.classList.toggle('on',c===b)});rec(b.dataset.k)});
 $('#rec-add').addEventListener('click',function(){add(this.dataset.k,1)});rec('pink');}

/* reveal */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.reveal').forEach(function(el){io.observe(el)})}else $$('.reveal').forEach(function(el){el.classList.add('in')});
})();
