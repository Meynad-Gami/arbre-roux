(function(){
  document.documentElement.classList.add('js');
  document.body.classList.add('js');
  var $=function(i){return document.getElementById(i)};
  if(typeof P==='undefined') return;
  var UNK={6:"Piste : Saint-Amour (Jura)",7:"Piste : Saint-Amour (Jura)"};
  var COL={4:[28,62,46],5:[194,36,38],6:[20,8,52],7:[20,8,52],0:[30,30,40]};
  var NS='http://www.w3.org/2000/svg';

  function g(s){return P[String(s)]}
  function nm(s){var p=g(s);return p?p[0]:''}
  function yrs(s){var p=g(s);if(!p)return'';var b=p[1]||'',d=(p[2]||'').replace('/',' av. ').trim();
    if(!b&&!d)return'';if(!b)return'† '+d;return d?b+'–'+d:b;}
  function split(n){var m=n.match(/^(.*?)\s+([A-ZÉÈÊÀÂÎÔÛÇ][A-ZÉÈÊÀÂÎÔÛÇ'\-\s()"]*)$/);
    return m?[m[1],m[2].trim()]:[n,''];}
  function branch(s){while(s>7)s=Math.floor(s/2);return s>=4?s:0}
  function shrink(t,avail,size){
    var w=function(x){return x.length*size*0.68};
    if(w(t)<=avail) return t;
    if(t.indexOf('-')>=0){
      var parts=t.split('-');
      var semi=parts[0]+'-'+parts.slice(1).filter(Boolean).map(function(x){return x[0]+'.'}).join('-');
      if(w(semi)<=avail) return semi;
    }
    var n=Math.max(2,Math.floor(avail/(size*0.68))-1);
    return t.slice(0,n)+'.';
  }
  function svgText(attrs,lines){
    var t=el('text',attrs);
    if(lines.length===1){t.textContent=lines[0];return t}
    lines.forEach(function(ln,i){
      var sp=document.createElementNS(NS,'tspan');
      sp.setAttribute('x',0);sp.setAttribute('dy',i===0?-1:(attrs['font-size']+1));
      sp.textContent=ln;t.appendChild(sp);
    });
    return t;
  }
  function under(s){var c=0;[2*s,2*s+1].forEach(function(x){if(g(x))c+=1+under(x)});return c}

  /* ---------- éventail ---------- */
  var fan=$('fan');
  if(fan){
    var RINGS=7,root=1,stack=[],info=$('info'),crumb=$('crumb');
    function hue(s,gn){var c=COL[branch(s)];return 'hsl('+c[0]+' '+c[1]+'% '+(c[2]+(gn-1)*5.2)+'%)'}
    function arc(r0,r1,a0,a1){
      var p=function(r,a){return [r*Math.cos(a),r*Math.sin(a)]};
      var A=p(r1,a0),B=p(r1,a1),C=p(r0,a1),D=p(r0,a0),big=(a1-a0)>Math.PI?1:0;
      return 'M'+A[0]+' '+A[1]+'A'+r1+' '+r1+' 0 '+big+' 1 '+B[0]+' '+B[1]+
             'L'+C[0]+' '+C[1]+'A'+r0+' '+r0+' 0 '+big+' 0 '+D[0]+' '+D[1]+'Z';
    }
    function el(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e}
    function show(s){
      var n=under(s);
      info.innerHTML='<div class="n">'+nm(s)+'</div><div class="d">'+(yrs(s)||'dates inconnues')+
        (n?' · '+n+' ancêtre'+(n>1?'s':'')+' connus au-dessus':'')+
        (UNK[s]?' · '+UNK[s]:'')+(VER[s]?" · filiation lue sur l'acte original":'')+'</div>';
    }
    var VER={4:1,5:1,8:1,9:1,10:1,11:1,16:1,17:1,20:1,21:1};
    function draw(){
      while(fan.firstChild)fan.removeChild(fan.firstChild);
      var R=500,r0=56,step=(R-r0)/RINGS;
      fan.appendChild(el('circle',{cx:0,cy:0,r:r0-4,fill:hue(root,1)}));
      var t1=el('text',{x:0,y:-6,'text-anchor':'middle','font-size':19,'font-weight':600,fill:'#fff'});
      t1.textContent=split(nm(root))[1]||nm(root);fan.appendChild(t1);
      var t2=el('text',{x:0,y:14,'text-anchor':'middle','font-size':14,fill:'rgba(255,255,255,.85)'});
      t2.textContent=yrs(root);fan.appendChild(t2);
      for(var gn=2;gn<=RINGS;gn++){
        var n=1<<(gn-1),span=Math.PI/n,R0=r0+(gn-2)*step,R1=R0+step-3;
        for(var i=0;i<n;i++){
          var s=root*n+i;if(!g(s))continue;
          var a0=Math.PI+i*span,a1=a0+span;
          var path=el('path',{d:arc(R0,R1,a0,a1)});
          if(s===6||s===7){path.setAttribute('fill','var(--x)');path.setAttribute('fill-opacity','.10');path.setAttribute('stroke','var(--x)');
            path.setAttribute('stroke-dasharray','5 4');path.setAttribute('stroke-width','1.6');}
          else{path.setAttribute('fill',hue(s,gn));path.setAttribute('stroke','rgba(255,255,255,.35)');
            path.setAttribute('stroke-width','.8');}
          (function(ss){
            path.addEventListener('mouseenter',function(){show(ss)});
            path.addEventListener('click',function(){
              if(g(2*ss)||g(2*ss+1)){stack.push(root);root=ss;draw();}else show(ss);});
          })(s);
          fan.appendChild(path);
          if(gn<=4){
            var am=(a0+a1)/2,rm=(R0+R1)/2,deg=am*180/Math.PI,flip=(deg>90&&deg<270);
            var col=(s===6||s===7)?'var(--x)':'#fff';
            var tr='translate('+rm*Math.cos(am)+' '+rm*Math.sin(am)+') rotate('+(flip?deg+180:deg)+')';
            var size=gn===2?11:gn===3?10:9, avail=rm*span*0.82, tx;
            if(gn<=3){
              var pr=split(nm(s));
              tx=svgText({transform:tr,'text-anchor':'middle','font-size':size,fill:col,'font-weight':600},
                         [shrink(pr[0].split(' ')[0],avail,size), shrink(pr[1],avail,size)]);
            } else {
              tx=svgText({transform:tr,'text-anchor':'middle',dy:3.5,'font-size':size,fill:col,'font-weight':600},
                         [shrink(split(nm(s))[1],avail,size)]);
            }
            fan.appendChild(tx);
          }
        }
      }
      if(stack.length){
        crumb.innerHTML='<a id="back">← Revenir</a> &nbsp;·&nbsp; centré sur <b>'+nm(root)+'</b> '+yrs(root);
        $('back').onclick=function(){root=stack.pop();draw()};
      } else crumb.textContent='Sept générations depuis Dominique. Touchez un secteur pour vous y déplacer.';
      show(root);
    }
    draw();
  }

  /* ---------- arbre ---------- */
  var tree=$('tree');
  if(tree){
    var nodes=tree.querySelectorAll('.node');
    Array.prototype.forEach.call(nodes,function(n){
      var card=n.querySelector(':scope > .card');
      if(card && n.querySelector(':scope > .kids').children.length)
        card.addEventListener('click',function(){n.classList.toggle('open')});
    });
    tree.querySelector('.node.root').classList.add('open');
    Array.prototype.slice.call(nodes,0,3).forEach(function(n){n.classList.add('open')});
    $('expand').onclick=function(){Array.prototype.forEach.call(nodes,function(n){n.classList.add('open')})};
    $('collapse').onclick=function(){Array.prototype.forEach.call(nodes,function(n){n.classList.remove('open')});
      tree.querySelector('.node.root').classList.add('open')};
    $('q').addEventListener('input',function(e){
      var v=e.target.value.trim().toLowerCase();
      Array.prototype.forEach.call(tree.querySelectorAll('.card'),function(c){c.classList.remove('sel')});
      if(v.length<2){$('hits').textContent='';return;}
      var k=0;
      Array.prototype.forEach.call(nodes,function(n){
        if(n.dataset.name.indexOf(v)>=0){
          k++;n.querySelector(':scope > .card').classList.add('sel');
          var a=n;while(a&&a!==tree){if(a.classList&&a.classList.contains('node'))a.classList.add('open');a=a.parentElement;}
        }
      });
      $('hits').textContent=k?k+' ancêtre'+(k>1?'s':'')+' trouvé'+(k>1?'s':''):'aucun résultat';
    });
  }
})();
