javascript:(function(){
  const dpr = window.devicePixelRatio || 1;
  const t = document.createElement('canvas');
  t.id = 'cg-draw-canvas';
  t.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:999999;touch-action:none;background:rgba(0,0,0,.2);display:none;cursor:crosshair;';
  document.body.appendChild(t);
  const ctx = t.getContext('2d');
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  function resizeCanvas(){
    t.width = Math.floor(window.innerWidth * dpr);
    t.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  let drawing = false, last = {x:0,y:0}, mode = 'draw', brushSize = 4;
  function getPos(e){ return { x: e.clientX, y: e.clientY }; }
  t.addEventListener('pointerdown', (e)=>{
    e.preventDefault();
    t.setPointerCapture(e.pointerId);
    drawing = true;
    last = getPos(e);
  }, {passive:false});
  t.addEventListener('pointermove',(e)=>{
    if(!drawing) return;
    e.preventDefault();
    const p = getPos(e);
    if (mode === 'draw') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = 'red';
      ctx.lineWidth = brushSize;
    } else {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = brushSize;
    }
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last = p;
  }, {passive:false});
  t.addEventListener('pointerup', (e)=>{
    drawing = false;
    ctx.globalCompositeOperation = 'source-over';
    try{ t.releasePointerCapture(e.pointerId); } catch(_) {}
  });
  t.addEventListener('pointercancel', ()=>{
    drawing = false;
    ctx.globalCompositeOperation = 'source-over';
  });
  function Btn(label, pos, fn) {
    const b = document.createElement('button');
    b.textContent = label;
    b.style.cssText = `all:unset !important;padding:6px 12px !important;font-size:20px !important;cursor:pointer !important;position:fixed !important;bottom:10px !important;right:${pos} !important;z-index:1000001 !important;background:#ffffff !important; color: #000 !important;border: 2px solid #000 !important;`;
    b.onclick = fn;
    document.body.appendChild(b);
    return b;
  }
  Btn('Folha', '10%', ()=>{
    t.style.display = (t.style.display === 'none') ? 'block' : 'none';
  });
  const modeBtn = Btn('Pincel', '45%', ()=>{
    if (mode === 'draw') {
      mode = 'erase';
      modeBtn.textContent = 'Apagar';
    } else {
      mode = 'draw';
      modeBtn.textContent = 'Pincel';
    }
  });
  const s = document.createElement('input');
    s.value = brushSize;
    s.style.cssText = `position:fixed;bottom:10px;right:40%;z-index:1000001;width:40px;cursor:pointer;`;
    s.oninput = function(){ brushSize = parseInt(this.value); };
    document.body.appendChild(s);
  Btn('Clean', '80%', ()=>{
     const w = t.width;
     const h = t.height;
     t.width = w;
     t.height = h;
     ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  });
})();
