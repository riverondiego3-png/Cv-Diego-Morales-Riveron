(function(){
  var btns=[].slice.call(document.querySelectorAll('#gal button[data-i]'));
  var lb=document.getElementById('lb'), im=document.getElementById('lbi'), cp=document.getElementById('lbc');
  var cur=0, opener=null;
  function show(i){
    cur=(i+btns.length)%btns.length;
    var b=btns[cur], pic=b.querySelector('img'), f=b.parentNode.querySelector('figcaption');
    im.src=pic.getAttribute('src'); im.alt=pic.alt;
    cp.innerHTML='<b>'+f.querySelector('.t').textContent+'</b><small>'+f.querySelector('.d').textContent+'</small>';
  }
  function open(i,b){opener=b;show(i);lb.hidden=false;document.body.style.overflow='hidden';document.getElementById('lbx').focus();}
  function close(){lb.hidden=true;document.body.style.overflow='';if(opener)opener.focus();}
  btns.forEach(function(b,i){b.addEventListener('click',function(){open(i,b);});});
  document.getElementById('lbx').addEventListener('click',close);
  document.getElementById('lbp').addEventListener('click',function(){show(cur-1);});
  document.getElementById('lbn').addEventListener('click',function(){show(cur+1);});
  lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('stage'))close();});
  document.addEventListener('keydown',function(e){
    if(lb.hidden)return;
    if(e.key==='Escape')close();
    else if(e.key==='ArrowLeft')show(cur-1);
    else if(e.key==='ArrowRight')show(cur+1);
  });
})();
