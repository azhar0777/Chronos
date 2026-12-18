import Link from 'next/link'
const items=[['/','Басты'],['/learn','Сабақ'],['/test','Тест'],['/cards','Карточка'],['/people','Тұлғалар'],['/chat','Чат'],['/login','Кіру']]
export default function Nav(){return <nav>{items.map(([h,t])=><Link key={h} className="b" href={h}>{t}</Link>)}</nav>}
