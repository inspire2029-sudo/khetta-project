(function(g){
const ar=n=>Number(n).toLocaleString('ar-EG',{maximumFractionDigits:1});
const fh=h=>h<1?ar(Math.round(h*60))+' د':ar(h)+' س';
const rem=t=>t.steps.filter(s=>!s.done).reduce((a,s)=>a+s.h,0);
const avail=(t,now)=>Math.max(0,(t.due-now)/36e5*.65);
function verdict(t,now=Date.now()){const r=rem(t),a=avail(t,now);
if(!t.steps.length)return['warn','؟ مفيش خطوات','ضيف خطوة واحدة على الأقل عشان أحسبلك.'];
if(!r)return['dn','✓ خلصت','كله اتعمل. برافو.'];
if(t.due<=now)return['bad','✕ فاتت','الميعاد عدّى والشغل لسه ما خلصش.'];
const l='محتاج '+fh(r)+' شغل، والمتاح فعلياً حوالي '+fh(a)+' (بنحسب ٦٥٪ من الوقت عشان النوم والحياة).';
if(r>a)return['bad','✕ مش هتلحق',l+' قلّل الشغل أو اطلب مهلة.'];
if(r>a*.75)return['warn','⚠︎ ضيّق',l+' ابدأ دلوقتي.'];
return['ok','✓ هتلحق',l]}
function split(h){const R=[['تجميع المعلومات والتحضير',.2],['التنفيذ الأساسي',.45],['المراجعة والتعديل',.2],['التسليم والتأكد',.15]];let left=Math.round(h*100)/100;
return R.map((x,i)=>{const v=i<3?Math.round(h*x[1]*100)/100:Math.round(left*100)/100;left-=v;return{n:x[0],h:v,done:false}})}
function validate(ti,du,h,now){if(!ti||!ti.trim())return'اكتب اسم الشغلة الأول.';if(isNaN(du))return'اختار ميعاد صح.';if(du<=now)return'الميعاد ده فات، اختار ميعاد جاي.';if(!(h>=.5&&h<=200))return'عدد الساعات لازم يبقى بين نص ساعة و٢٠٠.';return''}
function clean(a){if(!Array.isArray(a))return[];
return a.filter(t=>t&&typeof t.title=='string'&&isFinite(t.due)&&Array.isArray(t.steps)).map(t=>({id:t.id??Date.now()+Math.random(),title:t.title.slice(0,80),due:+t.due,steps:t.steps.filter(s=>s&&typeof s.n=='string'&&isFinite(s.h)&&s.h>=0).map(s=>({n:s.n.slice(0,60),h:+s.h,done:!!s.done}))}))}
const L={ar,fh,rem,avail,verdict,split,validate,clean};
if(typeof module!='undefined'&&module.exports)module.exports=L;else g.Logic=L;
})(typeof globalThis!='undefined'?globalThis:this);
