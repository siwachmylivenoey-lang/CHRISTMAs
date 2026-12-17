// Snowfall effect
const canvas=document.getElementById('snow'),ctx=canvas.getContext('2d');let w=0,h=0,flakes=[];
function resize(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*d;canvas.height=h*d;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(d,0,0,d,0,0);flakes=Array.from({length:Math.min(95,Math.floor(w/11))},()=>({x:Math.random()*w,y:Math.random()*h,r:.5+Math.random()*2,s:.4+Math.random()*1.1,dx:Math.random()*.5-.25,o:.2+Math.random()*.5}));}
function snow(){ctx.clearRect(0,0,w,h);for(const f of flakes){ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,250,235,${f.o})`;ctx.fill();f.y+=f.s;f.x+=f.dx+Math.sin(f.y*.01)*.12;if(f.y>h+4){f.y=-4;f.x=Math.random()*w;}if(f.x>w+4)f.x=-4;if(f.x< -4)f.x=w+4;}requestAnimationFrame(snow);}
addEventListener('resize',resize);resize();snow();
// Responsive navigation
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
