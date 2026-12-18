'use client'
import {useEffect,useState} from 'react'
import {P} from '@/lib/data'
type M={role:'user'|'assistant';content:string}
export default function Chat(){const [who,setWho]=useState(0),[h,setH]=useState<M[]>([]),[t,setT]=useState(''),[busy,setBusy]=useState(false),[err,setErr]=useState('')
async function send(text:string,w=who,hist:M[]=h){text=text.trim();if(!text||busy)return;const next:M[]=[...hist,{role:'user',content:text}];setH(next);setT('');setBusy(true);setErr('')
try{const r=await fetch('/api/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:next,person:P[w]})});const j=await r.json();if(!r.ok)throw new Error(j.error);setH([...next,{role:'assistant',content:j.text}])}catch(e:any){setErr(e.message||'Қате')}setBusy(false)}
useEffect(()=>{const u=new URLSearchParams(location.search),pi=Number(u.get('p'))||0,q=u.get('q');setWho(pi);if(q)send(q,pi,[])},[])
return <><h1>{P[who]}</h1><p>Бұл ЖИ симуляциясы, нақты тұлға емес. Қателесуі мүмкін.</p>
<select value={who} onChange={e=>{setWho(Number(e.target.value));setH([])}}>{P.map((p,i)=><option key={p} value={i}>{p}</option>)}</select>
{h.map((m,i)=><div key={i} className={'card msg '+(m.role==='user'?'me':'')}>{m.content}</div>)}{busy&&<p>Ойланып жатыр…</p>}{err&&<p role="alert">{err}</p>}
<input value={t} placeholder="Сұрағыңызды жазыңыз" onChange={e=>setT(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send(t)}/><button onClick={()=>send(t)}>Жіберу</button> <button onClick={()=>setH([])}>Тазалау</button></>}
