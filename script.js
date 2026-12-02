var PHONE="201000000000";
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el)});
document.getElementById("bf").addEventListener("submit",function(ev){
 ev.preventDefault();
 var t="مرحبًا، أريد حجز موعد.\nالاسم: "+n.value+"\nالموبايل: "+p.value+"\nالخدمة: "+s.value;
 window.open("https://wa.me/"+PHONE+"?text="+encodeURIComponent(t),"_blank");
});
