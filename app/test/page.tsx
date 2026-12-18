'use client'
import {useState} from 'react'
import {daily,mix} from '@/lib/quiz'
import {useProgress} from '@/lib/progress'
import {today} from '@/lib/util'
type Z={qs:{q:string;a:string;o:string[]}[];i:number;ok:number;hp:number;pick:number|null}
export default function Test(){const {update}=useProgress(),[z,setZ]=useState<Z|null>(null)
const start=()=>setZ({qs:daily(today()).map(x=>({q:x.q,a:x.a,o:mix([x.a,...x.w])})),i:0,ok:0,hp:5,pick:null})
function pick(k:number){if(!z||z.pick!==null)return;const good=z.qs[z.i].o[k]===z.qs[z.i].a
const n={...z,pick:k,ok:z.ok+(good?1:0),hp:z.hp-(good?0:1)};setZ(n)
if(good)update(s=>({...s,xp:s.xp+10}))
if(n.i===n.qs.length-1&&n.hp>0)update(s=>s.days.includes(today())?s:{...s,days:[...s.days,today()]})}
if(!z)return <><h1>Бүгінгі тест</h1><p>20 сұрақ, 5 жүрек. Streak үшін кемінде 16 дұрыс жауап керек.</p><button onClick={start}>Бастау</button></>
if(z.hp<=0||z.i>=z.qs.length)return <><h1>{z.hp>0?'Өттіңіз':'Өтпедіңіз'}</h1><div className="big">{z.ok}/{z.qs.length}</div><button onClick={()=>setZ(null)}>Жаңадан</button></>
const q=z.qs[z.i]
return <><p>{z.i+1}/{z.qs.length} · {'❤️'.repeat(z.hp)}</p><h2>{q.q}</h2>{q.o.map((o,k)=><button key={k} className={'ans '+(z.pick===null?'':o===q.a?'good':z.pick===k?'bad':'')} onClick={()=>pick(k)}>{o}</button>)}
{z.pick!==null&&<><p>Дұрыс жауап: <b>{q.a}</b></p><button onClick={()=>setZ({...z,i:z.i+1,pick:null})}>Келесі</button></>}</>}
