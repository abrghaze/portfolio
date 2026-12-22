/* A family of closed space curves. The tangent and its two perpendicular
   vectors define each section of the moving bundle of fine threads. */
(() => {
  const canvas = document.querySelector('#field');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const TAU = Math.PI * 2;
  const {sin, cos, hypot} = Math;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches, visible = true, loop = 0, time = 0, last = 0, index = 0;
  let pitch = 0, turn = 0, tilt = 0, fromX, fromY, pointer;
  let dark, shape;
  const sampleCount = 232;
  const pause = document.querySelector('#pause-art');
  const labels = {en:['Neural knot','Signal loop','Vector bloom','Pause animation','Play animation'],
    fr:['Nœud neuronal','Boucle de signal','Rosace vectorielle','Suspendre l’animation','Lancer l’animation'],
    es:['Nudo neuronal','Bucle de señal','Flor vectorial','Pausar animación','Reproducir animación']};
  const language = () => labels[document.documentElement.lang] || labels.en;
  const title = document.querySelector('#shape-title');
  function sync(){
    title.textContent=language()[index];
    document.querySelector('#shape-no').textContent='0'+(index+1);
    pause.setAttribute('aria-label',language()[paused?4:3]);
    pause.title=language()[paused?4:3];
    pause.classList.toggle('paused',paused);
  }
  function path(t){
    if(index===1) return [2.64*cos(t),1.58*sin(2*t),1.65*sin(t)];
    if(index===2) {
      const r=2.14+.51*cos(t*5);
      return [r*cos(t),r*sin(t),.99*sin(5*t)];
    }
    return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.05*sin(3*t)];
  }
  function prepare(){
    const count=sampleCount;
    shape=Array.from({length:count+1},(_,i)=>{
      const t=TAU*i/count;
      const [x,y,z]=path(t);
      const a=path(t-.001), b=path(t+.001);
      const u=b[0]-a[0],v=b[1]-a[1],w=b[2]-a[2];
      const d=hypot(u,v),e=hypot(d,w);
      return {x,y,z,t,nx:-v/d,ny:u/d,bx:-w*u/(d*e),by:-w*v/(d*e),bz:d/e};
    });
  }
  const threads = Array.from({length:168},(_,i)=>{
    const a=i*TAU/168;
    return {a,c:cos(a),s:sin(a),j:sin(7*a),u:sin(15*a),pts:new Float32Array(3*(sampleCount+1))};
  });
  function draw(){
    const w=canvas.width,h=canvas.height;
    if(!w || !h) return;
    ctx.setTransform(w/600,0,0,w/600,0,0);
    ctx.clearRect(0,0,600,600*h/w);
    const ax=(index===0?-.19:index===1?.26:.25)+pitch+.17*sin(time*.34);
    const ay=turn+(index===0?.22:-.2)+.22*sin(time*.27);
    const rz=(index===0?.25:index===1?-.39:.31)+time*.043;
    const ca=cos(ax),sa=sin(ax),cb=cos(ay),sb=sin(ay),cr=cos(rz),sr=sin(rz);
    const count=sampleCount;
    const bins=Array.from({length:40},()=>[]);
    const scale=index===0 ? 71 : index===1?76:74;
    for (let i=0;i<=count;i++){
      const {x,y,z,t,nx,ny,bx,by,bz}=shape[i];
      const twist= t*(index===1?3:2) + .53*sin(3*t+time*.32)+time*.23;
      const ct=cos(twist),st=sin(twist);
      const rad=(index===0?.815:index===1?.85:.75)*(1+.11*sin(3*t+time*.65));
      for(const strand of threads){
        const {s,c,j,u,pts}=strand;
        const r=rad*(1+.047*j+.022*u);
        const q=r*(c*ct-s*st);
        const v=r*(s*ct+c*st);
        const X=x+q*nx+v*bx, Y=y+q*ny+v*by, Z=z+v*bz;
        const y1=Y*ca-Z*sa, z1=Y*sa+Z*ca;
        const x2=X*cb-z1*sb,z2=X*sb+z1*cb;
        const p=scale*(1+z2*.027);
        const k=i*3;
        pts[k]=(x2*cr-y1*sr)*p;
        pts[k+1]=(x2*sr+y1*cr)*p;
        pts[k+2]=z2;
      }
    }
    let x0=1e5,x1=-1e5,y0=1e5,y1=-1e5;
    for(const strand of threads){
      const p=strand.pts;
      for(let i=0;i<=count;i+=3){
        x0=Math.min(x0,p[i*3]);x1=Math.max(x1,p[i*3]);
        y0=Math.min(y0,p[i*3+1]);y1=Math.max(y1,p[i*3+1]);
      }
      for(let i=0;i<count;i+=8) {
        const k=(i+4)*3;
        const z=p[k+2];
        const bin=Math.max(0,Math.min(39,20+Math.floor(z*5.2)));
        bins[bin].push({strand,i});
      }
    }
    ctx.translate(300,300*h/w);
    const zoom=Math.min(1.11,566/(x1-x0),(600*h/w-18)/(y1-y0));
    ctx.scale(zoom,zoom);
    ctx.translate(-(x1+x0)/2,-(y1+y0)/2);
    ctx.lineJoin='round';
    ctx.lineWidth=1.18;
    bins.forEach((bin,k)=>{
      for (const {strand,i} of bin){
        const {a,j,u,pts:p}=strand;
        const phase=i*TAU/count;
        const light=(.5+.5*sin(a*3+.8*cos(phase*3+time*.45)+time*.28));
        const lum=dark?57+22*light+3*j+4*u:43+16*light+5*j+3*u;
        const hue=228+7.5*sin(phase*2+a+time*.31)+4*j;
        ctx.strokeStyle='hsla('+hue+',99%,'+lum+'%,'+(dark?.48:.41)*(.55+k*.025)+')';
        ctx.beginPath();
        ctx.moveTo(p[i*3],p[i*3+1]);
        for(let m=i+1;m<=i+8;m++)ctx.lineTo(p[m*3],p[m*3+1]);
        ctx.stroke();
      }
    });
    for(let i=0;i<threads.length;i+=5){
      const {pts:p,j}=threads[i];
      const f=((time*(.041+.011*j)+i*.618)%1)*count;
      const n=Math.floor(f), k=3*n, d=f-n;
      const x=p[k]+d*(p[k+3]-p[k]), y=p[k+1]+d*(p[k+4]-p[k+1]);
      if(p[k+2]<0)continue;
      ctx.beginPath();ctx.arc(x,y,2.25+j*.65,0,TAU);
      ctx.fillStyle=dark?'#eaffff':'#f6fcff';
      ctx.fill();
    }
  }
  function tick(now) {
    loop=0;
    if(!visible || document.hidden) return;
    if(now-last < 33 && !paused){loop=requestAnimationFrame(tick);return}
    if(!paused) time+=Math.min(.075,(now-last)/1000);
    last=now;
    pitch+=(tilt-pitch)*.19;
    draw();
    if(!paused || Math.abs(tilt-pitch)>.001) loop=requestAnimationFrame(tick);
  }
  function queue(){if(!loop && visible && !document.hidden)loop=requestAnimationFrame(tick)}
  function play(toggle){paused=toggle;sync();queue()}
  function change(by){
    index=(index+by+3)%3;
    tilt=pitch=turn=time=0;
    prepare();
    sync();
    if(!motion.matches) canvas.animate([{opacity:.3,transform:'scale(.95)'},{opacity:1,transform:'scale(1)'}],{duration:380,easing:'ease-out'});
    queue();
  }
  document.querySelector('#next-art').onclick=()=>change(1);
  document.querySelector('#prev-art').onclick=()=>change(-1);
  pause.onclick=()=>play(!paused);
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    pointer=e.pointerId;
    canvas.setPointerCapture(pointer);
    fromX=e.clientX;fromY=e.clientY;
    canvas.classList.add('grabbing');
  });
  canvas.addEventListener('pointermove',e=>{
    if(e.pointerId!==pointer)return;
    turn+=(e.clientX-fromX)*.009;
    tilt+=(e.clientY-fromY)*.009;
    fromX=e.clientX;fromY=e.clientY;
    queue();
  });
  const release=()=>{pointer=null;canvas.classList.remove('grabbing')};
  canvas.addEventListener('lostpointercapture',release);
  canvas.addEventListener('keydown',e=>{
    if(['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)){
      e.preventDefault();
      if(e.key==='ArrowRight')turn+=.18;
      if(e.key==='ArrowLeft')turn-=.18;
      if(e.key==='ArrowDown')tilt+=.18;
      if(e.key==='ArrowUp')tilt-=.18;
      queue();
    }
  });
  new ResizeObserver(()=>{
    const density=Math.min(2.25,Math.max(1.5,devicePixelRatio));
    canvas.width=Math.round(canvas.clientWidth*density);canvas.height=Math.round(canvas.clientHeight*density);
    queue();
  }).observe(canvas);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;queue()}).observe(canvas);
  document.addEventListener('visibilitychange',queue);
  motion.addEventListener('change',()=>play(motion.matches));
  function update(){dark=document.documentElement.dataset.theme==='dark';sync();queue()}
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang','data-theme']});
  prepare();update();
})();
