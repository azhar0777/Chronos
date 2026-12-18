'use client'
import {useState} from 'react'
import {supabase} from '@/lib/supabase'
export default function Login(){const [e,setE]=useState(''),[pw,setPw]=useState(''),[m,setM]=useState('')
async function go(up:boolean){const c={email:e,password:pw};const r=up?await supabase.auth.signUp(c):await supabase.auth.signInWithPassword(c);setM(r.error?r.error.message:up?'Тіркелдіңіз. Қажет болса поштаңызды растап, кіріңіз.':'Кірдіңіз.')}
return <><h1>Кіру / тіркелу</h1><input type="email" placeholder="Email" value={e} onChange={x=>setE(x.target.value)}/><input type="password" placeholder="Құпиясөз (6+ таңба)" value={pw} onChange={x=>setPw(x.target.value)}/>
<button onClick={()=>go(false)}>Кіру</button> <button onClick={()=>go(true)}>Тіркелу</button> <button onClick={async()=>{await supabase.auth.signOut();setM('Шықтыңыз.')}}>Шығу</button><p>{m}</p></>}
