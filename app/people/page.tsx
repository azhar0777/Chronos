import Link from 'next/link'
import {P} from '@/lib/data'
export default function People(){return <><h1>Тұлғалар</h1><p>Таңдап, сөйлесіңіз.</p>{P.map((p,i)=><Link key={p} className="b" style={{margin:4,display:'inline-block'}} href={`/chat?p=${i}`}>{p}</Link>)}</>}
