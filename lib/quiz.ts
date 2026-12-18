import {D} from './data'
export type Q={q:string;a:string;w:string[]}
function rng(s:string){let a=[...s].reduce((h,c)=>h*31+c.charCodeAt(0)|0,7);return()=>(a=Math.imul(a^a>>>15,2246822519)+1|0,(a>>>0)/4294967296)}
export const mix=<T,>(a:T[],r:()=>number=Math.random):T[]=>a.map(x=>[r(),x] as [number,T]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
export function daily(key:string):Q[]{const r=rng(key),ids=D.map((_,i)=>i)
return mix(ids,r).slice(0,20).map((i,n)=>{const c=n%2,o=mix(ids.filter(j=>j!=i&&Math.abs(j-i)<9),r).slice(0,3)
return {q:c?`«${D[i][0]}» жылы қай оқиға болды?`:`${D[i][1]} қашан болды?`,a:D[i][c],w:o.map(j=>D[j][c])}})}
