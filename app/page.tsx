'use client'
import Link from 'next/link'
import {useProgress} from '@/lib/progress'
import {streak,today} from '@/lib/util'
export default function Home(){const {p,uid,ready}=useProgress()
if(!ready)return <p>Жүктелуде…</p>
return <><h1>CHRONOS — Дүниежүзі тарихы</h1><div className="card"><div className="big">🔥 {streak(p.days)}</div>күн қатарынан · {p.xp} XP
<p>{p.days.includes(today())?'Бүгінгі тест тапсырылды.':'Streak үшін бүгінгі тестте кемінде 16/20 керек.'}</p><Link className="b" href="/test">Тестті бастау</Link></div>
<p>{uid?'Аккаунтқа кірдіңіз: прогресс бұлтта сақталады.':'Кірмедіңіз: прогресс осы браузерде ғана.'} <Link href="/login">Кіру / тіркелу</Link></p></>}
