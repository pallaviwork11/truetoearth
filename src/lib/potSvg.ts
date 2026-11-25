// potSvg: plant-stage clay pots for the Sustainability guide summary (step 2).
// stage: 'now' | 'voluntary' | 'coming' | 'expected' | 'notlaw'. c: the group colour.
// Needs the #clay and #soft SVG filters already on the page.
export function potSvg(c: string, stage: string): string {
 const G='#869176',GD='#6f7b5c',L=(x:number,y:number,a:number,k=1)=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(${k})" d="M0 0 q7 -7 15 0 q-8 7 -15 0z" fill="${G}"/>`;
 const stem=(top:number)=>`<path d="M35 40 V${top}" stroke="${GD}" stroke-width="3" stroke-linecap="round"/>`;
 const art: Record<string,string> = {
  now: stem(8)+L(35,30,-150)+L(35,30,-30)+L(35,21,-160,1.05)+L(35,21,-20,1.05)+L(35,13,-140,.9)+L(35,13,-40,.9)+L(35,9,-90,.8),
  voluntary: stem(14)+L(35,31,-150,.9)+L(35,31,-30,.9)+L(35,23,-155,.85)+L(35,23,-25,.85)+[0,72,144,216,288].map(a=>`<circle cx="${35+5.5*Math.cos(a*Math.PI/180)}" cy="${12+5.5*Math.sin(a*Math.PI/180)}" r="4.2" fill="#E8BFB0"/>`).join('')+`<circle cx="35" cy="12" r="3.3" fill="#DB9B43"/>`,
  coming: stem(29)+L(35,30,-155,.75)+L(35,30,-25,.75),
  expected: `<ellipse cx="36" cy="34.5" rx="6" ry="4" transform="rotate(-20 36 34.5)" fill="#8A6440"/><path d="M32.5 34 q3 -2.2 6.5 -1" stroke="#D9C29E" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
  notlaw: ''
 };
 const soil=stage==='notlaw'?`<ellipse cx="35" cy="39" rx="18" ry="3.6" fill="rgba(50,44,40,.35)"/>`:`<ellipse cx="35" cy="39" rx="18" ry="3.6" fill="#6B4A33"/>`;
 const plant=stage==='expected'?'':art[stage]||'';
 const top=stage==='expected'?art.expected:'';
 return `<svg width="70" height="82" viewBox="0 0 70 82" aria-hidden="true"><g filter="url(#soft)"><g filter="url(#clay)">${plant}<path d="M18 44 h34 l-4 30 q-1 5 -6 5 h-14 q-5 0 -6 -5z" fill="${c}"/><rect x="13" y="36" width="44" height="10" rx="5" fill="${c}"/>${soil}${top}<path d="M25 52 q5 6 0 14" stroke="rgba(255,255,255,.35)" stroke-width="3" fill="none"/></g></g></svg>`}
