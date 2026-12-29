/* Morfagem Turbo, em ms. morfaTurbo.desenha(ctx, t, cor, arte, hud) pinta um quadro de 210x143, a mesma medida das imagens hud_<cor>.
   cor = 0 vermelho, 1 azul, 2 verde, 3 amarelo, 4 rosa. No jogo: chamar a cada quadro enquanto t < FIM; TROCA é a hora de trocar o Ranger do mapa. */
const morfaTurbo=(()=>{
const ENCAIXA=700,GIRA=1060,LUZ=130,TROCA=GIRA+LUZ*5,FIM=2700,CORES=['#ff4a4a','#5b8cff','#3fd07a','#ffd84a','#ff7ac0'];
const f=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),sai=x=>1-(1-x)**3,CY=71,FY=33;
function raios(c,x,y,r,cor,a,g){c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(g);c.fillStyle=cor;for(let i=0;i<14;i++){c.rotate(Math.PI/7);c.beginPath();c.moveTo(0,0);c.lineTo(r,-r*.07);c.lineTo(r,r*.07);c.fill()}c.restore()}
function brilho(c,x,y,r,cor,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.3,cor);g.addColorStop(1,'transparent');c.save();c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
function desenha(c,t,n,arte,hud){
 c.clearRect(0,0,210,143);const cor=CORES[n];
 if(t<TROCA+170){
  const m=sai(f(t,0,320)),k=f(t,260,ENCAIXA)**2,g=sai(f(t,ENCAIXA+110,GIRA-60)),luz=Math.max(0,Math.min(4,Math.floor((t-GIRA)/LUZ)+1)),fim=t>=GIRA+LUZ*4;
  /* a chave bate no fundo: o conjunto recua e volta */
  const b=t>ENCAIXA&&t<ENCAIXA+150?Math.sin((t-ENCAIXA)/150*Math.PI)*5:0,tr=t>=GIRA?Math.sin(t*.09)*.9:0;
  if(fim)raios(c,144,CY,170,cor,.55*f(t,GIRA+LUZ*4,TROCA),t*.0012);
  c.save();c.translate(b,tr);
  /* a chave entra deitada pelo lado, na ponta azul do cilindro de cima */
  c.save();c.globalAlpha=f(t,240,340);c.translate(20-150*(1-k),FY);c.scale(1,1-.62*g);c.drawImage(arte,n*140,164,124,42,0,-21,124,42);c.restore();
  c.globalAlpha=f(t,0,120);c.translate(185,2-150*(1-m));c.rotate(Math.PI/2);c.drawImage(arte,(fim?n:luz)*140,fim?82:0,140,82,0,0,140,82);c.restore();
  if(t>ENCAIXA&&t<ENCAIXA+200)brilho(c,108,FY,34,'#ffe9a0',1-f(t,ENCAIXA,ENCAIXA+200));
  if(t>GIRA-90&&t<GIRA+120)brilho(c,108,FY,44,cor,1-f(t,GIRA-90,GIRA+120));
 }else{const z=1+.18*(1-sai(f(t,TROCA+170,TROCA+520)));raios(c,105,CY,150,cor,.5*(1-f(t,TROCA+170,FIM-100)),t*.0012);c.save();c.translate(105,CY);c.scale(z,z);c.drawImage(hud,-105,-71.5,210,143);c.restore()}
 if(t>TROCA-60)brilho(c,105,CY,40+130*f(t,TROCA-60,TROCA+140),cor,t<TROCA+170?f(t,TROCA-60,TROCA+60):1-f(t,TROCA+170,TROCA+560));
}
return{desenha,TROCA,FIM,GIRA,ENCAIXA,LUZ,CORES}})();
