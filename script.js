(function(){
var $=function(s){return document.querySelector(s)};
// Nav + language
$('#burger').onclick=function(){var n=$('#nav');var o=n.classList.toggle('open');this.setAttribute('aria-expanded',o)};
document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',function(){$('#nav').classList.remove('open')})});
function setLang(l){document.documentElement.lang=l;document.querySelectorAll('[data-hi]').forEach(function(e){e.textContent=e.getAttribute('data-'+l)});
document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.l===l)});try{localStorage.setItem('l',l)}catch(e){}}
document.querySelectorAll('.lang button').forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
try{var sl=localStorage.getItem('l');if(sl==='en')setLang('en')}catch(e){}
// Eligibility
var Q=[['res','क्या आप उत्तर प्रदेश की स्थायी निवासी हैं?','yn'],['wom','क्या आप महिला हैं?','yn'],['age','आपकी आयु (वर्ष)?','num'],
['vid','क्या आपका नाम UP मतदाता सूची में है (या वोटर ID/मान्य पहचान है)?','yn'],['gov','क्या परिवार का कोई सदस्य प्रतिबंधित सरकारी सेवा में है?','yn'],
['tax','क्या आवेदिका या संबंधित परिवार सदस्य आयकर दाता है?','yn'],['fam','क्या परिवार की किसी अन्य महिला को लाभ मिल चुका है?','yn']];
$('#qs').innerHTML=Q.map(function(q){return '<label for="q_'+q[0]+'">'+q[1]+'</label>'+(q[2]==='num'?'<input type="number" id="q_'+q[0]+'" min="0" max="120">':'<select id="q_'+q[0]+'"><option value="">चुनें</option><option value="y">हाँ</option><option value="n">नहीं</option></select>')}).join('');
$('#elig').onsubmit=function(e){e.preventDefault();var v={},bad=false;
Q.forEach(function(q){v[q[0]]=$('#q_'+q[0]).value;if(v[q[0]]==='')bad=true});
var a=Number(v.age);if(bad||a<0||a>120){$('#eerr').textContent='कृपया सभी प्रश्नों का सही उत्तर दें।';return}
$('#eerr').textContent='';var f=[];
if(v.res!=='y')f.push('उत्तर प्रदेश की स्थायी निवासी होना आवश्यक है।');
if(v.wom!=='y')f.push('योजना केवल महिलाओं के लिए है।');
if(a<18||a>60)f.push('रिपोर्टों के अनुसार आयु 18–60 वर्ष होनी चाहिए।');
if(v.vid!=='y')f.push('UP मतदाता सूची में नाम आवश्यक है।');
if(v.gov==='y')f.push('प्रतिबंधित सरकारी सेवा वाले परिवार पर रोक संभव है।');
if(v.tax==='y')f.push('आयकर दाता होने पर पात्रता प्रभावित हो सकती है।');
if(v.fam==='y')f.push('एक परिवार से केवल एक महिला पात्र है।');
var r=$('#eres');r.className='res '+(f.length?'no':'ok');
r.innerHTML=(f.length?'<h3>❌ You may not be eligible</h3><ul><li>'+f.join('</li><li>')+'</li></ul>':'<h3>✅ You may be eligible</h3><p>दी गई जानकारी के अनुसार कोई बाधा नहीं मिली।</p>')+'<p><small>यह प्रारंभिक आकलन है; अंतिम पात्रता सरकार तय करती है।</small></p>';
r.scrollIntoView({behavior:'smooth',block:'nearest'})};
// EMI
function inr(n){return '₹'+Math.round(n).toLocaleString('en-IN')}
$('#emif').onsubmit=function(e){e.preventDefault();var P=+$('#amt').value,R=+$('#rate').value,N=+$('#mon').value;
if(!(P>0)||R<0||!(N>0)||N%1){$('#merr').textContent='सही राशि, ब्याज दर (≥0) और पूर्ण महीने दर्ज करें।';return}
$('#merr').textContent='';var m=R/1200,emi=m===0?P/N:P*m*Math.pow(1+m,N)/(Math.pow(1+m,N)-1),tot=emi*N;
$('#emires').innerHTML='<p>Monthly EMI</p><div class="big">'+inr(emi)+'</div><p>Total Interest: <b>'+inr(tot-P)+'</b></p><p>Total Repayment: <b>'+inr(tot)+'</b></p><p class="sub">अनुमानित, गारंटीशुदा ऋण शर्तें नहीं।</p>'};
// Business ideas
var B=[['🧵','Tailoring & Boutique','सिलाई, कढ़ाई और डिजाइनर कपड़े।','मशीन, कपड़े, स्थानीय ग्राहक'],['💇','Beauty Parlour','सौंदर्य सेवाएं।','प्रशिक्षण, उपकरण, स्वच्छता'],['🐄','Dairy Farming','दूध और डेयरी उत्पाद।','पशु, चारा, पशु-चिकित्सा, बिक्री नेटवर्क'],['🛒','Grocery Shop','मोहल्ले की किराना दुकान।','स्थान, स्टॉक, लाइसेंस'],['🍲','Food Processing','मसाले, आटा, नाश्ता उत्पाद।','FSSAI पंजीकरण, पैकेजिंग'],['🧺','Handicrafts','हस्तशिल्प और सजावट।','कच्चा माल, बाजार तक पहुंच'],['🥒','Papad & Pickle','घरेलू पापड़ व अचार।','स्वच्छ रसोई, FSSAI, ब्रांडिंग'],['💻','Digital Service Centre','ऑनलाइन फॉर्म व डिजिटल सेवाएं।','कंप्यूटर, इंटरनेट, आवश्यक अनुमति'],['📦','Online Selling','ऑनलाइन प्लेटफॉर्म पर बिक्री।','उत्पाद, पैकिंग, GST जांच'],['🏭','Small Manufacturing','छोटे स्तर का उत्पादन।','मशीन, जगह, पंजीकरण']];
$('#biz').innerHTML=B.map(function(b){return '<div class="card"><div class="ic" role="img" aria-label="'+b[1]+' illustration">'+b[0]+'</div><h3>'+b[1]+'</h3><p>'+b[2]+'</p><small><b>शुरुआती विचार:</b> '+b[3]+'</small></div>'}).join('');
// FAQ
var O='आधिकारिक वेबसाइट cmkamal.up.gov.in देखें।',U='अभी आधिकारिक पुष्टि नहीं हुई; '+O;
var F=[['CM Kamal Yojana क्या है?','यह उत्तर प्रदेश सरकार की महिला स्वरोजगार योजना है, जिसकी घोषणा 11 दिसंबर 2026 को हुई।'],
['इस योजना का पूरा नाम क्या है?','मुख्यमंत्री कर्मशील आत्मनिर्भर महिला लाभ योजना (CM KAMAL)।'],
['योजना किस राज्य के लिए है?','उत्तर प्रदेश।'],
['कौन आवेदन कर सकता है?','रिपोर्टों के अनुसार UP की मतदाता सूची में नामित, 18–60 वर्ष (1 जनवरी 2027 को) की महिलाएं। अंतिम शर्तें: '+O],
['कितनी आर्थिक सहायता मिलेगी?','रिपोर्टों के अनुसार कुल ₹20,000, दो किस्तों में ₹10,000-₹10,000।'],
['पहली किस्त कब मिलेगी?','Not officially announced yet. '+O],
['दूसरी किस्त कब मिलेगी?','Not officially announced yet. '+O],
['क्या ₹5 लाख का लोन मिलेगा?','घोषणा के अनुसार ₹5 लाख से ₹10 लाख तक ब्याज-मुक्त, बिना गारंटी ऋण; बैंक की मंजूरी व शर्तें लागू।'],
['क्या ₹10 लाख तक लोन मिल सकता है?','हाँ, घोषणा में ऊपरी सीमा ₹10 लाख बताई गई है; चरण-वार नियम की पुष्टि की प्रतीक्षा है।'],
['क्या लोन पर ब्याज लगेगा?','घोषणा के अनुसार ऋण ब्याज-मुक्त है; विस्तृत शर्तें '+O],
['आवेदन कैसे करें?','आधिकारिक पोर्टल पर मोबाइल OTP सत्यापन के बाद ऑनलाइन फॉर्म भरें। ऊपर "आवेदन" अनुभाग देखें।'],
['आवेदन की अंतिम तिथि क्या है?','Not officially announced yet.'],
['कौन से दस्तावेज चाहिए?','आधार, वोटर ID/EPIC (यदि उपलब्ध), Form-6 संख्या (जहां लागू), मोबाइल नंबर, UP का पता। सूची पोर्टल पर मिलाएं।'],
['क्या पुरुष आवेदन कर सकते हैं?','नहीं, योजना महिलाओं के लिए है।'],
['एक परिवार से कितनी महिलाएं आवेदन कर सकती हैं?','रिपोर्टों के अनुसार केवल एक।'],
['आवेदन शुल्क कितना है?',U],
['आवेदन की स्थिति कैसे देखें?','आधिकारिक पोर्टल पर अपनी आवेदन संख्या से देखें।'],
['आवेदन रिजेक्ट होने पर क्या करें?','पोर्टल पर कारण देखें; सुधार/अपील की व्यवस्था की जानकारी '+O],
['क्या बैंक खाता आधार से लिंक होना जरूरी है?',U],
['आधिकारिक वेबसाइट कौन सी है?','https://cmkamal.up.gov.in/ — यह साइट आधिकारिक नहीं है।']];
$('#faqs').innerHTML=F.map(function(x){return '<details><summary>'+x[0]+'</summary><p>'+x[1]+'</p></details>'}).join('');
var s=document.createElement('script');s.type='application/ld+json';
s.textContent=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:F.map(function(x){return{'@type':'Question',name:x[0],acceptedAnswer:{'@type':'Answer',text:x[1]}}})});
document.head.appendChild(s);
})();
