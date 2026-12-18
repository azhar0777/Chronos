import Link from 'next/link'
import {L} from '@/lib/data'
export default function Learn(){return <><h1>Сабақтар</h1>{L.map(l=><div className="card" key={l[0]}><h2>{l[0]}</h2><p>{l[1]}</p>
<Link className="b" href={`/chat?q=${encodeURIComponent('«'+l[0]+'» тақырыбын 6–11 сынып пен ҰБТ деңгейінде толық түсіндір: даталар, тұлғалар, себеп-салдар')}`}>Толық түсіндіру</Link>{' '}
<a className="b" target="_blank" rel="noopener" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(l[0]+' дүниежүзі тарихы')}`}>Видео іздеу</a></div>)}</>}
