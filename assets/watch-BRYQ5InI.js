const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./lens-YAZMakrD.js","./three.module-Bh7GsMvZ.js","./three-core-raIn8uzB.js"])))=>i.map(i=>d[i]);
import{g as q,S as _}from"./ScrollTrigger-O9LLUwPw.js";import{W as ce}from"./three.module-Bh7GsMvZ.js";import{G as le,C as de,B as T,F,S,D as me,M as V,P as X,A as Y,a as N,V as J,b as pe,c as he,d as fe,e as ue}from"./three-core-raIn8uzB.js";const ge="modulepreload",we=function(t,o){return new URL(t,o).href},j={},ve=function(o,e,m){let g=Promise.resolve();if(e&&e.length>0){let p=function(l){return Promise.all(l.map(d=>Promise.resolve(d).then(s=>({status:"fulfilled",value:s}),s=>({status:"rejected",reason:s}))))};const i=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),u=h?.nonce||h?.getAttribute("nonce");g=p(e.map(l=>{if(l=we(l,m),l in j)return;j[l]=!0;const d=l.endsWith(".css"),s=d?'[rel="stylesheet"]':"";if(!!m)for(let r=i.length-1;r>=0;r--){const a=i[r];if(a.href===l&&(!d||a.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${s}`))return;const n=document.createElement("link");if(n.rel=d?"stylesheet":ge,d||(n.as="script"),n.crossOrigin="",n.href=l,u&&n.setAttribute("nonce",u),document.head.appendChild(n),d)return new Promise((r,a)=>{n.addEventListener("load",r),n.addEventListener("error",()=>a(new Error(`Unable to preload CSS for ${l}`)))})}))}function f(p){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=p,window.dispatchEvent(i),!i.defaultPrevented)throw p}return g.then(p=>{for(const i of p||[])i.status==="rejected"&&f(i.reason);return o().catch(f)})};q.registerPlugin(_);const w=document.querySelector(".stage"),D=w.querySelector("canvas"),ye=[...w.querySelectorAll(".scene")],$=w.querySelector("footer"),Me=$.querySelector("output"),xe=matchMedia("(prefers-reduced-motion: reduce)");let z;const ee=fetch(new URL("data:application/wasm;base64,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",import.meta.url)).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t)).then(({instance:t})=>t.exports);ee.then(t=>{const o=document.querySelector("#section-view"),e=o.querySelector("svg");function m(f,p,i="none",h=1){const u=document.createElementNS(e.namespaceURI,"path");for(const[l,d]of Object.entries({d:f,stroke:p,fill:i,"fill-opacity":h}))u.setAttribute(l,d);return e.append(u),u}const g=t.steps();m("M0 123H400","#73757a").setAttribute("stroke-dasharray","3 4");for(let f=0;f<t.elements();f++){const p=t.cell(f),i=p===4||p===5,h=new Float32Array(t.memory.buffer,t.profile(f),4*(g+1)),u=[];for(const d of[1,-1])for(let s=0;s<h.length;s+=2){const A=d===1?s:h.length-2-s;u.push((177-h[A+1]*4.2).toFixed(2)+","+(123+d*h[A]*4.2).toFixed(2))}const l=i?"#ff875a":"#d2e1ed";m("M"+u.join("L")+"Z",l,l,i?.25:.12)}m("M184 12V65 M184 181V234","#fff").setAttribute("stroke-width","4"),o.hidden=!1}).catch(t=>console.warn("Optical section unavailable",t));if(!xe.matches&&D.getContext("webgl2",{alpha:!0,antialias:!0}))try{const{createLens:t}=await ve(async()=>{const{createLens:o}=await import("./lens-YAZMakrD.js");return{createLens:o}},__vite__mapDeps([0,1,2]),import.meta.url);z=await t(D,await ee),document.body.classList.remove("loading")}catch(t){console.warn("Static optical study",t)}function H(){document.body.classList.remove("loading"),document.body.classList.add("static"),w.querySelector(".frame").before(w.querySelector(".still"));for(const[t,o]of[["opening","lens"],["layers","elements"],["assembly","assembled"]]){const e=document.createElement("img");e.src="./assets/gs-"+o+".jpg",e.className="poster",e.alt="",w.querySelector("."+t).append(e)}}if(z){D.addEventListener("webglcontextlost",()=>{t.revert(),H()},{once:!0});const t=q.matchMedia();t.add({portrait:"(max-aspect-ratio: 1/1)",landscape:"(min-aspect-ratio: 1/1)"},o=>{const e=o.conditions.portrait,m={},g=(a,c,y,E,C,ne,se,re,ie)=>({yaw:a,pitch:c,roll:y,size:E,x:C,y:ne,spread:se,turn:re,aperture:ie}),f=g(-.54,-.36,-.26,e?.161:.257,e?.012:.143,e?-.133:.015,0,0,.9);Object.assign(m,f);let p=0,i=0,h=!0;const u=()=>{if(!h)return;h=!1;const a=w.clientWidth/w.clientHeight,c=e?Math.min(1,a/.51):Math.min(1,a/1.54);z.draw({...m,size:m.size*c},p,i)},l=()=>{z.resize(w.clientWidth,w.clientHeight),h=!0,u()};l();const d=q.timeline({paused:!0,defaults:{ease:"power2.inOut"}}),s=(a,c,...y)=>d.to(m,{...g(...y),duration:c-a},a);s(0,1.12,-1.44,.22,.98,e?.184:.352,e?0:.21,e?-.147:-.016,0,1.97,.5),s(1.12,1.52,-1.64,.17,1.15,e?.176:.34,e?0:.207,e?-.15:-.016,0,2.5,.6),s(1.52,2.42,e?-.89:-1.33,e?-.91:-.43,1.16,e?.046:.069,e?0:.172,e?-.108:-.01,1,3.7,.93),s(2.42,2.89,e?-.93:-1.39,e?-.89:-.28,.7,e?.046:.069,e?0:.172,e?-.108:-.01,1,4,.91),s(2.89,3.48,e?-.79:-1.08,e?-.68:-.25,.42,e?.075:.12,e?0:.18,e?-.13:0,.34,4.48,.53),s(3.48,3.98,-.66,-.24,.14,e?.148:.233,e?0:.173,e?-.13:0,0,4.92,.84),s(3.98,4.6,-.17,-.08,.02,e?.178:.281,e?0:.17,e?-.13:0,0,5.28,1),s(4.6,5.2,0,0,0,e?.255:.42,0,0,0,5.4,1);const A=[0,1.1,2.29,3.57,5.28];ye.forEach((a,c)=>{c&&d.fromTo(a,{opacity:0},{opacity:1,duration:.34},A[c]-.28),c<4&&d.to(a,{opacity:0,y:-26,duration:.28},A[c]+[.18,.43,.67,.96][c])}),d.to(".shadow",{opacity:0,duration:.4},0).to(".still",{opacity:1,duration:.52},4.64).fromTo(".still img",{filter:"blur(18px)",scale:1.12},{filter:"blur(0px)",scale:1,duration:.73},4.93).to(D,{opacity:0,duration:.38},4.73).to(".stage",{color:"#ffffff",duration:.32},4.69).to(".reticle",{opacity:1,scale:.72,duration:.24},5.15).to(".reticle",{borderColor:"#abff87",duration:.07},5.6).to(".reticle",{opacity:0,duration:.25},5.8);const n=_.create({trigger:".story",start:"top top",end:"bottom bottom",animation:d,scrub:.32,onUpdate(a){$.style.setProperty("--load",a.progress*100+"%"),Me.value="0"+A.filter(c=>c>0&&c<=a.progress*d.duration()+.12).length+" / 04"},onRefresh:l});d.eventCallback("onUpdate",()=>{h=!0,u()});function r(a){if(a.pointerType!=="mouse")return;const c=a.type==="pointerleave"?0:.055;p=(a.clientX/innerWidth-.5)*c,i=(a.clientY/innerHeight-.5)*c,n.progress<.87&&(h=!0,requestAnimationFrame(u))}return w.addEventListener("pointermove",r),w.addEventListener("pointerleave",r),()=>{w.removeEventListener("pointermove",r),w.removeEventListener("pointerleave",r)}})}else H();const K=(...t)=>new J(...t);function Be(t,o){const e=new le,m=[],g=[];t.add(e);function f(s,A,n){for(let r=0;r<=s;r++)for(let a=0;a<=A;a++){const c=m.length/3;m.push(...n(r/s,a/A*2*Math.PI)),r&&a&&g.push(c,c-1,c-1-A,c-A-1,c-1,c-2-A)}}const p=new de([[10.3,.01,.1],[9.84,.87,.09],[8.57,1.49,.12],[6.91,1.94,.2],[4.2,2.43,.15],[.2,2.46,.13],[-3.54,1.85,.14],[-6.9,1,.26],[-9,.4,.16],[-10.85,.17,.06]].map(s=>K(...s)));f(184,128,(s,A)=>{const{x:n,y:r,z:a}=p.getPoint(s),c=Math.sin(A),y=Math.cos(A)*r,E=(n+4.92)/(n<-4.92?.81:1.71),C=c>0?Math.exp(-E*E*2.05-y*y*38):0;return[y,a+c*r*(c<0?1.09:.86)+1.31*C,n-.78*C]});for(const s of[-1,1])f(46,18,(A,n)=>{const r=Math.sin(A*Math.PI),a=Math.sqrt(1-A);return[s*(1.5+5.41*A+.72*r+Math.cos(n)*.58*a),-.64-A*2.15+Math.sin(n)*.26*a,4.14-7.06*A+Math.cos(n)*a*(1.46+.071*Math.sin(A*52))]}),f(38,16,(A,n)=>{const r=Math.pow(1-A,.63);return[s*A*4.61,.1+Math.sin(n)*r*.33+.43*A*A,-10.18+Math.cos(n)*r*(.56+Math.sin(Math.PI*A)*1.2)-2.25*A*A]});const i=new T;i.setAttribute("position",new F(m,3)),i.setIndex(g),i.computeVertexNormals();const h=new S({uniforms:o,transparent:!0,depthWrite:!1,side:me,forceSinglePass:!0,vertexShader:`
 uniform float time,bend;varying vec3 loc,viewN,viewP;
 void main(){
   loc=position;
   vec3 p=position;
   float a=time*1.24+p.z*.33;
   float k=smoothstep(0.,11.,-p.z);
   p.y+=sin(a)*2.05*k+.21*max(0.,abs(p.x)-2.)*sin(time-.2*p.x);
   p.x+=k*cos(a*.75)*.91;
   // Arc-length bend: steer the nose first and let the tail follow the turn.
   vec3 n=normal;
   if(abs(bend)>.0001){
     float angle=bend*p.z;
     mat2 turn=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
     p.xz=turn*vec2(p.x,0.)+vec2(1.-cos(angle),sin(angle))/bend;
     n.xz=turn*n.xz;
   }
   viewN=normalMatrix*n;
   viewP=(modelViewMatrix*vec4(p,1.)).xyz;
   gl_Position=projectionMatrix*vec4(viewP,1.);
 }`,fragmentShader:`
 uniform float time,alpha;
 varying vec3 loc,viewN,viewP;
 void main(){
  float rim=pow(max(0.,1.-abs(dot(normalize(viewN),normalize(viewP)))),2.4);
  vec2 w=loc.xz+loc.y*vec2(.84,.41);
  float w1=sin(w.x*3.3+sin(w.y*2.1+time)) + sin(w.y*2.35+cos(w.x*1.72-time*.7));
  float w2=sin(w1*3.+time)+sin(w.y*2.+time*.43+w1);
  float line=pow(max(0.,1.-abs(w2)),22.);
  float throat=smoothstep(.44,1.36,-loc.y)*smoothstep(-2.,4.,loc.z)*pow(.5+.5*cos(42.*atan(loc.x,-loc.y)),11.);
  float glitter=step(.992,fract(sin(dot(floor(w*35.),vec2(21.48,15.35)))*1371.733));
  vec3 c=vec3(.006,.26,.49)+vec3(.25,1.36,1.85)*(rim*1.49+line*.6+.59*throat)+glitter*vec3(3.,2.,1.);
  gl_FragColor=vec4(c,alpha*(.23+.48*rim+.24*line+.18*throat));
 }`}),u=new V(i,h);u.renderOrder=4,e.add(u);const l=i.clone();l.setIndex(null);const d=new X(l,new S({uniforms:o,vertexShader:h.vertexShader.replace("gl_Position=","gl_PointSize=1.2;gl_Position="),fragmentShader:`uniform float alpha;varying vec3 loc;
  void main(){float spark=pow(fract(sin(dot(loc,vec3(13.,5.,3.7)))*714.31),28.);
  gl_FragColor=vec4(.7,1.3,2.,spark*alpha*.087);}`,transparent:!0,depthWrite:!1,blending:Y}));return e.add(d),(s,A,n)=>{const r=K().fromArray(s,9).normalize();e.position.fromArray(s,6),e.position.y+=Math.sin(A*.5)*.57,e.lookAt(e.position.clone().add(r)),e.rotateZ(.09*Math.sin(A*.46)),o.alpha.value=N.smoothstep(n,2,5.6)}}const Ie=`
float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
float field(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float cloud(vec2 p){
  float f=0.,a=.53;
  for(int i=0;i<6;i++){
    f+=a*field(p);
    p=mat2(1.71,1.21,-1.21,1.71)*p+11.6;
    a*=.52;
  }
  return f;
}
float sq(float a){return a*a;}
`,be=`varying vec3 world;
void main(){
  world=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`;function Ee(t,o){const e=new V(new pe(620,64,40),new S({side:he,depthWrite:!1,uniforms:o,vertexShader:be,fragmentShader:Ie+`
    varying vec3 world;
    uniform vec3 hole;
    uniform float time;
    uniform float scale;
    uniform float influence;
    void main(){
      vec3 ray=normalize(world-cameraPosition);
      vec3 axis=normalize(hole-cameraPosition);
      vec3 east=normalize(cross(axis,vec3(0.,1.,0.)));
      vec3 north=cross(east,axis);
      vec2 p=vec2(dot(ray,east),dot(ray,north))*scale;
      p=mat2(.977,.213,-.213,.977)*p;
      float r=length(p);
      float facing=step(.0,dot(ray,axis));
      vec3 d=normalize(ray-(ray-axis)*facing*influence*1.33/(.42+r*r));
      // Slow drift across the galactic plane, independent of the chase camera.
      float phase=time*.009;
      d.xz=mat2(cos(phase),-sin(phase),sin(phase),cos(phase))*d.xz;
      float latitude=dot(d,normalize(vec3(.22,1.,-.27)))+.09*sin(time*.064);
      // Two continuous charts on the celestial sphere; no longitude cut.
      vec2 st=vec2(d.x,latitude);
      vec2 other=vec2(d.z,latitude);
      float mixAxis=smoothstep(.44,.87,abs(d.x));
      float wisps=cloud(st*vec2(7.,12.));
      wisps=mix(wisps,cloud(other*vec2(7.,12.)),mixAxis);
      float ridge=latitude+.13*(wisps-.5);
      float band=exp(-abs(ridge)*8.);
      float core=pow(.5-.5*cos(time*.067),3.);
      float dust=mix(cloud(st*41.+wisps*3.),cloud(other*41.+wisps*3.),mixAxis);
      float clouds=band*pow(.37+wisps,3.)*(.4+dust);
      float lane=smoothstep(.0,.085,abs(ridge+.025)+.065*(dust-.5));
      vec3 col=vec3(.003,.008,.023)+vec3(.024,.05,.102)*wisps;
      col+=mix(vec3(.13,.22,.37),vec3(.94,.70,.48),core)*clouds*(.18+lane);
      col+=vec3(.24,.12,.28)*band*dust*dust;
      float speck=mix(hash(floor(st*1580.)),hash(floor(other*1580.)),mixAxis);
      col+=pow(speck,17.)*clouds*(.23+.71*core);
      if(facing>.5&&r<7.&&influence>0.){
        vec3 background=col;
        float side=atan(p.y,p.x);
        float arc=abs(r-1.08);
        float x=abs(p.x);
        float warp=p.y+.175*exp(-sq(x*.92));
        float disc=length(vec2(p.x,warp*5.6));
        float flow=cloud(vec2(disc*8.-time*.32,side*2.1+time*.2));
        float hot=exp(-max(0.,disc-1.18)*1.16)*smoothstep(.47,1.21,disc);
        float halo=.18*exp(-arc*1.28)+.32*exp(-arc*8.);
        float bend=exp(-sq((r-1.16)*7.))*(.51+.48*max(0.,p.y));
        float line=.8*exp(-arc*83.)+.63*exp(-abs(warp)*48.-x*.63);
        float energy=(halo+line+hot*(.43+flow)+bend*(.45+dust))*max(.05,1.-.21*p.x);
        col*=smoothstep(1.,1.18,r);
        vec3 glow=vec3(1.,.49,.17)*energy+vec3(.6,.79,1.)*energy*energy*.5;
        col+=glow*smoothstep(.98,1.08,r)*(1.-smoothstep(4.6,7.,r));
        col+=vec3(1.,.82,.59)*exp(-sq((r-1.)*148.));
        col+=vec3(1.,.52,.27)*hot*(.46+flow)*smoothstep(.02,.13,-p.y);
        col=mix(background,col,influence);
      }
      gl_FragColor=vec4(col,1.);
    }`}));return e.renderOrder=-10,t.add(e),e}function Ce(t,o){o.hole={value:new J},o.scale={value:14},o.influence={value:0};const e=Ee(t,o);let m=25813;const g=()=>(m=m*16807%2147483647)/2147483647,f=new T,p=[],i=[];for(let A=0;A<18600;A++){const n=A<1200?120:490;p.push((g()-.57)*n*1.35,(g()-.62)*n,g()*n),i.push(g()**4)}f.setAttribute("position",new F(p,3)),f.setAttribute("power",new F(i,1));const h=new X(f,new S({transparent:!0,depthWrite:!1,uniforms:o,blending:Y,vertexShader:`uniform float time,scale,influence;uniform vec3 hole;
      attribute float power;varying float l;
      void main(){
        // Recycle points beyond the far end of each depth layer. The two
        // edges are feathered so passing a star never resets the scene.
        float range=gl_VertexID<1200?120.:490.;
        float along=mod(cameraPosition.z-position.z,range);
        vec3 star=vec3(position.xy,cameraPosition.z-along);
        vec4 p=viewMatrix*vec4(star,1.);
        float depth=-p.z;
        float nearDust=1.-smoothstep(15.,90.,depth);
        float distanceToHole=length(normalize(star-cameraPosition)-normalize(hole-cameraPosition))*scale;
        l=(.26+.82*power)*(.76+.24*sin(position.z*13.+.78*time));
        l*=smoothstep(10.,35.,along)*(1.-smoothstep(.8*range,range,along));
        l*=mix(1.,smoothstep(1.1,1.7,distanceToHole),influence*smoothstep(90.,140.,depth));
        gl_Position=projectionMatrix*p;
        gl_PointSize=1.65+power*2.+8.*pow(power,34.)+nearDust*power*6.;
      }`,fragmentShader:`varying float l;
      void main(){
        float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(.78,.89,1.,l*(exp(-78.*r*r)+.25*exp(-16.*r*r)));
      }`}));h.renderOrder=-1,h.frustumCulled=!1,t.add(h);let u,l;function d(A,n,r){l=r,u=r?1:Math.min(1,n/A*1.65),o.scale.value=r?21:18/u}function s(A,n){e.position.copy(n);const r=.18*u-.33,a=.52-1.52*((A+(l?6:3))%96)/96;o.hole.value.set(270*a,n.y+270*r,n.z-270),o.influence.value=1-N.smoothstep(Math.abs(a),.32,.51)}return{arrange:d,advance:s}}const x=document.querySelector("#brand"),te=x.querySelector("canvas"),G=x.querySelector("button"),Z=matchMedia("(prefers-reduced-motion:reduce)");let Q,v,B,Ae,M,W,k,R=!1,I=Z.matches,U=0,L=0;const b={time:{value:.4},alpha:{value:1},bend:{value:0}},O=new Float32Array(12);function ze(){B=new ce({canvas:te,alpha:!0,antialias:!0}),B.setPixelRatio(Math.min(devicePixelRatio,1.65)),Q=new fe,v=new ue(42,1,.15,800),k=Ce(Q,b),Ae=Be(Q,b);const t=()=>{const o=x.clientWidth,e=x.clientHeight;M=matchMedia("(max-aspect-ratio:1/1)").matches;const m=M?33:53;v.fov=N.radToDeg(2*Math.atan(m*e/(120*o))),v.setViewOffset(o,e,M?0:-o*.222,M?e*.5-x.querySelector("div").offsetTop*.51:-.068*e,o,e),v.updateProjectionMatrix(),k.arrange(o,e,M),B.setSize(o,e,!1),oe()};W=new ResizeObserver(t),W.observe(x),t(),G.hidden=!1,G.onclick=()=>{I=!I,P()},Z.onchange=()=>{I=Z.matches,P()},document.addEventListener("visibilitychange",P)}function oe(){const t=b.time.value,o=Math.PI/16,e=t*o-.57,m=15*Math.sin(e),g=1.65*Math.sin(1.5*e),f=-2*t+1.8*Math.sin(2*e),p=61+4*Math.sin(.75*e),i=M?.14:.22;v.position.set((M?11.6:10.2)*Math.sin(e-i),p*.33+1.4*Math.sin(.5*e),p-2*t),v.rotation.x=-Math.atan(.33),b.bend.value=.047*Math.sin(e),O.set([m,g,f,15*o*Math.cos(e),2.475*o*Math.cos(1.5*e),-2+3.6*o*Math.cos(2*e)],6),Ae(O,t,6),k.advance(t,v.position),B.render(Q,v)}function ae(t){b.time.value+=Math.min(.14,(t-L)*.001),L=t,oe(),U=requestAnimationFrame(ae)}function P(){cancelAnimationFrame(U),G.textContent=I?"再生":"一時停止",R&&!I&&!document.hidden&&(L=performance.now(),U=requestAnimationFrame(ae))}new IntersectionObserver(([t])=>{if(R=t.isIntersecting,R&&!B){if(!te.getContext("webgl2",{alpha:!0,antialias:!0}))return;ze()}P()}).observe(x);
