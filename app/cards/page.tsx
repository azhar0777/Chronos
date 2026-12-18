'use client'
import {useState} from 'react'
import {D} from '@/lib/data'
import {useProgress} from '@/lib/progress'
export default function Cards(){const {p,update,ready}=useProgress(),[flip,setFlip]=useState(false)
if(!ready)return <p>Жүктелуде…</p>
const due=Object.keys(p.rev).map(Number).filter(i=>p.rev[i].due<=Date.now()),fresh=D.map((_,i)=>i).filter(i=>!p.rev[i]).slice(0,10),q=[...due,...fresh],i=q[0]
function rate(g:boolean){const b=g?Math.min((p.rev[i]?.b||0)+1,5):0;update(s=>({...s,rev:{...s.rev,[i]:{b,due:Date.now()+[0,1,3,7,14,30][b]*864e5}}}));setFlip(false)}
return <><h1>Даталар карточкасы</h1>{i===undefined?<p>Бүгінгі карточкалар бітті.</p>:<div className="card"><p>{q.length} қалды</p><h2>{D[i][1]}</h2>{flip?<><div className="big">{D[i][0]}</div><button onClick={()=>rate(true)}>Білдім</button> <button onClick={()=>rate(false)}>Ұмыттым</button></>:<button onClick={()=>setFlip(true)}>Жауабын көру</button>}</div>}</>}
