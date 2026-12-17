/* Mensagem do WhatsApp com a origem do contato (anúncio do Google, rede social ou site) e a página — Escola Estrela Guia */
(function(){
  var PAG={'/':'página inicial','/matriculas-2027/':'Matrículas 2027','/escola-particular-em-itaquera/':'Escola particular em Itaquera','/ensino-fundamental/':'Ensino Fundamental','/ensino-medio/':'Ensino Médio','/educacao-infantil/':'Educação Infantil','/contato/':'Contato','/estrutura/':'Estrutura','/investimento/':'Investimento','/perguntas-frequentes/':'Perguntas frequentes','/a-escola/':'A Escola'};
  var p=location.pathname; if(p.slice(-1)!=='/')p+='/';
  var pagina=PAG[p]||(p.indexOf('/blog/')===0?'Blog':'site');
  var q=location.search||'', o=null;
  try{o=sessionStorage.getItem('eg_origem')}catch(e){}
  if(!o){
    if(/[?&](gclid|gbraid|wbraid)=/.test(q))o='google';
    else{var m=q.match(/[?&]utm_source=([^&]+)/);if(m)o=decodeURIComponent(m[1]).toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,20);}
    if(o){try{sessionStorage.setItem('eg_origem',o)}catch(e){}}
  }
  var inicio='Olá! Vim pelo site da escola';
  if(o==='google')inicio='Olá! Vi o anúncio da escola no Google';
  else if(o==='instagram'||o==='ig')inicio='Olá! Vi a escola no Instagram';
  else if(o==='facebook'||o==='fb')inicio='Olá! Vi a escola no Facebook';
  var msg=inicio+' ('+pagina+') e quero agendar uma visita.';
  function aplicar(){
    var l=document.querySelectorAll('a[href*="wa.me/"]');
    for(var i=0;i<l.length;i++){var h=l[i].getAttribute('href').split('?')[0];var p=l[i].getAttribute('data-pedido');var m=p?(inicio+' ('+pagina+') e '+p+'.'):msg;l[i].setAttribute('href',h+'?text='+encodeURIComponent(m));}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',aplicar);else aplicar();
})();
