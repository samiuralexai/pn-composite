import{_t as e,gt as t,lt as n,mt as r}from"./index-lg_pBI4Y.js";import{a,i,n as o,r as s,t as c}from"./gl-BzXq4cmc.js";var l=e(t(),1),u={moss:`#2F6B45`,leaf:`#8CC04B`,orange:`#F58432`,ecru:`#EFEBDD`},d=[`......###`,`....####.#`,`..#####.##`,`.#####.###`,`.####.###.`,`.###.####.`,`.##.####..`,`.#.####...`,`..###.....`,`.#........`],f=[`####.`,`#...#`,`#...#`,`####.`,`#....`,`#....`,`#....`],p=[`#...#`,`##..#`,`#.#.#`,`#..##`,`#...#`,`#...#`,`#...#`],m=(e,t,n)=>e[e.length-1-n]?.[t]===`#`,h=(e,t)=>(e%t+t)%t;function g(e,t,n=18,r=14){let a=Math.floor(t/r);return m(d,h(e+a%2*(n/2),n)-3,h(t,r)-2)?a:-1}function _(e,t){let n=Math.abs(e);if((e/5.4)**2+((t-17.5)/4.6)**2<1)return 0;let r=17-.3*(n-5);if(n<=11.5)return+(t>-18&&t<r);if(n>20)return 0;let a=15-.85*(n-11.5),i=4.6-.32*(n-11.5);return t<a&&t>i?e<0?2:3:0}function v(e,t,n,r,a,i){let o=u.moss,s=e-Math.floor(n/2)+6,c=t-Math.floor(r/2)-3,l=!(s>-3&&s<15&&c>-4&&c<11)&&g(e,t)>=0?u.leaf:o,d=m(f,s,c)||m(p,s-7,c)?u.orange:l,h=_(a,i);return[o,l,d,h&&[[1,0],[-1,0],[0,.8],[0,-.8]].some(([e,t])=>_(a+e,i+t)!==h)?u.ecru:d]}var y=r(),b=.8,x=Math.PI*2,S=`
in vec3 position; in vec3 normal; in vec2 uv;
uniform mat4 uView; uniform mat3 uTurn; uniform float uZ;
in vec2 aPos; in vec4 aInfo;
in vec3 aA; in vec3 aB; in vec3 aC; in vec3 aD;
uniform float uTime, uRows, uKnit, uDye, uPrint, uEmb, uWash, uCut, uSew, uCalm;
uniform vec3 uRaw; uniform vec3 uPointer;
out vec3 vCol; out vec3 vN; out vec2 vUv; out float vDepth; out float vWet;
void main() {
  float row = aInfo.x, col = aInfo.y, piece = aInfo.z, rnd = aInfo.w;
  float across = mod(row, 2.0) < 1.0 ? col : 1.0 - col;
  float on = smoothstep(0.0, 1.6, uKnit * (uRows + 2.6) - row - across);
  vec3 p = position * on + vec3(aPos, 0.0) + (1.0 - on) * vec3(0.0, 2.5, 2.0);

  float amp = mix(0.75, 0.22, uCalm) + uWash * 1.5;
  float sp = 0.45 + uWash * 2.2;
  float a = p.x * 0.24 + uTime * sp, b = p.y * 0.2 - uTime * sp * 0.7;
  float dx = amp * 0.24 * cos(a) * cos(b), dy = -amp * 0.2 * sin(a) * sin(b);
  p.z += amp * sin(a) * cos(b);
  vec2 d = p.xy - uPointer.xy;
  float g = uPointer.z * 2.4 * exp(-dot(d, d) / 22.0);
  p.z -= g; dx += g * d.x / 11.0; dy += g * d.y / 11.0;

  if (piece < 0.5) {
    float f = clamp(uCut * 1.7 - rnd * 0.7, 0.0, 1.0);
    p.y -= f * f * 34.0; p.x += (rnd - 0.5) * 9.0 * f; p.z += f * 5.0 * rnd;
    p = mix(p, vec3(aPos.x, p.y, p.z), step(0.995, f));
    if (f > 0.995) p = vec3(0.0, -999.0, 0.0);
  } else if (piece > 1.5) {
    float s = piece > 2.5 ? 1.0 : -1.0;
    p.xy += vec2(s * 2.6, -1.2) * (uCut - uSew);
  }

  float hn = row / uRows;
  float dye = smoothstep(0.0, 0.16, uDye * 1.16 - hn + 0.03 * sin(col * 24.0));
  vCol = mix(uRaw, aA, dye);
  vCol = mix(vCol, aB, smoothstep(0.0, 0.12, uPrint * 1.12 - col));
  vCol = mix(vCol, aC, smoothstep(0.0, 0.05, uEmb * 1.05 - clamp((col - 0.33) * 3.0, 0.0, 1.0)));
  vCol = mix(vCol, aD, smoothstep(0.0, 0.1, uSew * 1.1 - (1.0 - hn)));
  vWet = uWash;
  vN = normalize(uTurn * normalize(normal + vec3(-dx, -dy, 0.0) * 1.4));
  vUv = uv; vDepth = position.z;
  gl_Position = uView * vec4(uTurn * p - vec3(0.0, 0.0, uZ), 1.0);
}`,C=`
out vec4 colour;
in vec3 vCol; in vec3 vN; in vec2 vUv; in float vDepth; in float vWet;
void main() {
  vec3 n = normalize(vN);
  float ply = sin((vUv.x * 7.0 + vUv.y * 2.0) * 6.2831);
  float key = max(dot(n, normalize(vec3(-0.45, 0.65, 0.75))), 0.0);
  float sky = 0.5 + 0.5 * n.y;
  float ao = smoothstep(-0.30, 0.20, vDepth);
  vec3 col = vCol * (0.20 + 0.28 * sky + 0.95 * key) * mix(0.32, 1.0, ao) * (0.92 + 0.10 * ply);
  col += vWet * 0.30 * pow(key, 14.0);
  col = clamp(col, 0.0, 1.0);
  colour = vec4(mix(1.055 * pow(col, vec3(0.41666)) - 0.055, col * 12.92, lessThanEqual(col, vec3(0.0031308))), 1.0);
}`,w=e=>[1,3,5].map(t=>(e=>e<.04045?e/12.92:((e+.055)/1.055)**2.4)(parseInt(e.slice(t,t+2),16)/255));function T(e=22,t=6,n=.135){let r=[],a=[],i=[],o=[],s=e=>{let t=e*x;return[e-.5+.19*Math.sin(2*t),-.72*Math.cos(t),-.17*Math.cos(2*t)]},c=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)};for(let o=0;o<=e;o++){let l=o/e,u=s(l),d=s(l-1e-4),f=c(s(l+1e-4).map((e,t)=>e-d[t])),p=c([-f[2]*f[0],-f[2]*f[1],1-f[2]*f[2]]),m=[f[1]*p[2]-f[2]*p[1],f[2]*p[0]-f[0]*p[2],f[0]*p[1]-f[1]*p[0]];for(let e=0;e<=t;e++){let o=e/t*x,s=p.map((e,t)=>-Math.cos(o)*e+Math.sin(o)*m[t]);a.push(...s),r.push(...u.map((e,t)=>e+n*s[t])),i.push(l,e/t)}}for(let n=1;n<=e;n++)for(let e=1;e<=t;e++){let r=t+1,a=r*(n-1)+e-1,i=r*n+e-1,s=r*n+e,c=r*(n-1)+e;o.push(a,i,c,i,s,c)}return{position:new Float32Array(r),normal:new Float32Array(a),uv:new Float32Array(i),index:new Uint16Array(o)}}var E=e=>Math.min(1,Math.max(0,e)),D=e=>{let t=E(e);return t*t*(3-2*t)};function O({progress:e,cols:t,rows:r,className:d=``}){let f=l.useRef(),p=!!n(),[m,h]=l.useState(0);return l.useEffect(()=>{let n=f.current,l=o(n,1.75);if(!l)return;let{gl:d,canvas:m,ratio:g}=l,y=i(d,S,C),{u:O}=y,k=T(),A=function(e,t){let n=e*t,r=new Float32Array(n*2),a=new Float32Array(n*4),i=[0,1,2,3].map(()=>new Float32Array(n*3)),o={},s=0;for(let n=0;n<t;n++)for(let c=0;c<e;c++,s++){let l=c-(e-1)/2,u=(n-(t-1)/2)*b;r.set([l,u],s*2),a.set([n,c/(e-1),_(l,u),Math.random()],s*4),v(c,n,e,t,l,u).forEach((e,t)=>i[t].set(o[e]??=w(e),s*3))}return{n,pos:r,info:a,col:i}}(t,r);d.useProgram(y.p),d.bindVertexArray(d.createVertexArray()),c(d,y,`position`,k.position,3),c(d,y,`normal`,k.normal,3),c(d,y,`uv`,k.uv,2),c(d,y,`aPos`,A.pos,2,{each:1}),c(d,y,`aInfo`,A.info,4,{each:1}),[`aA`,`aB`,`aC`,`aD`].forEach((e,t)=>c(d,y,e,A.col[t],3,{each:1})),d.bindBuffer(d.ELEMENT_ARRAY_BUFFER,d.createBuffer()),d.bufferData(d.ELEMENT_ARRAY_BUFFER,k.index,d.STATIC_DRAW),d.enable(d.DEPTH_TEST),d.enable(d.CULL_FACE),d.uniform1f(O(`uRows`),r),d.uniform3fv(O(`uRaw`),w(u.ecru));let j=null,M=100,N=0,P=0,F=0,I=null,L={x:0,y:0,over:!1},R=[999,999,0],z=t=>{if(!j)return;let n=e.get()*8,r=e=>D((n-e)/.75),i=Math.sin(r(7)*x)*.5;if(p||(N+=t),R[2]+=(+!!L.over-R[2])*Math.min(1,t*5),L.over){let e=(L.x+j[8])/j[0],n=(L.y+j[9])/j[5],r=Math.cos(i),a=Math.sin(i),o=M*r/(r-e*a),s=e*o,c=M-o,l=R[0]>900?1:Math.min(1,t*8);R[0]+=(r*s-a*c-R[0])*l,R[1]+=(n*o-R[1])*l}let o={uTime:N,uKnit:.12+.88*r(0),uDye:r(1),uPrint:r(2),uEmb:r(3),uWash:p?0:Math.sin(E(n-4)*Math.PI),uCut:r(5),uSew:r(6),uCalm:r(5),uZ:M};for(let e in o)d.uniform1f(O(e),o[e]);d.uniform3fv(O(`uPointer`),R),d.uniformMatrix4fv(O(`uView`),!1,j),d.uniformMatrix3fv(O(`uTurn`),!1,a(0,i)),d.clear(d.COLOR_BUFFER_BIT|d.DEPTH_BUFFER_BIT),d.drawElementsInstanced(d.TRIANGLES,k.index.length,d.UNSIGNED_SHORT,0,A.n)},B=e=>{F=requestAnimationFrame(B);let t=Math.min(.05,(e-P)/1e3);P=e,z(t)},V=new ResizeObserver(()=>{let e=n.clientWidth,t=n.clientHeight;if(!e||!t)return;m.width=Math.round(e*g),m.height=Math.round(t*g),d.viewport(0,0,m.width,m.height);let r=e>800;M=Math.max(22,(r?84:47)/2*(t/e))/Math.tan(28*Math.PI/360),j=s(28,e/t,1,400,r?-.2:0,r?28/t:0),z(0)});V.observe(n);let H=new IntersectionObserver(([e])=>{cancelAnimationFrame(F),e.isIntersecting&&!p&&(P=performance.now(),F=requestAnimationFrame(B))},{rootMargin:`100px`});H.observe(n);let U=e=>{I=n.getBoundingClientRect(),L.x=(e.clientX-I.left)/I.width*2-1,L.y=1-(e.clientY-I.top)/I.height*2,L.over=Math.abs(L.x)<1&&Math.abs(L.y)<1};p||window.addEventListener(`pointermove`,U,{passive:!0});let W=p?e.on(`change`,()=>requestAnimationFrame(()=>z(0))):()=>{},G=e=>{e.preventDefault(),cancelAnimationFrame(F)},K=()=>h(e=>e+1);return m.addEventListener(`webglcontextlost`,G),m.addEventListener(`webglcontextrestored`,K),()=>{cancelAnimationFrame(F),V.disconnect(),H.disconnect(),window.removeEventListener(`pointermove`,U),W(),m.removeEventListener(`webglcontextlost`,G),m.removeEventListener(`webglcontextrestored`,K),d.getExtension(`WEBGL_lose_context`)?.loseContext(),m.remove()}},[t,r,e,p,m]),y.jsx(`div`,{ref:f,className:`knit ${d}`,"aria-hidden":`true`})}export{O as default};