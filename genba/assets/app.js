(function(){
  var els=document.querySelectorAll('.fade');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12});
  els.forEach(function(e){io.observe(e)});
})();
window.$n=function(id){var v=parseFloat(String(document.getElementById(id).value).replace(/,/g,''));return isNaN(v)?null:v;};
window.yen=function(x){return Math.round(x).toLocaleString('ja-JP')+'円';};
window.pct=function(x){return (Math.round(x*10)/10).toLocaleString('ja-JP')+'%';};
