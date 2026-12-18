import {P} from '@/lib/data'
export async function POST(req:Request){
const key=process.env.ANTHROPIC_API_KEY
if(!key)return Response.json({error:'ANTHROPIC_API_KEY бапталмаған (.env.local).'},{status:503})
const {messages,person}=await req.json()
if(!Array.isArray(messages)||!P.includes(person))return Response.json({error:'Қате сұраныс'},{status:400})
const msgs=messages.slice(-10).map((m:any)=>({role:m.role==='assistant'?'assistant':'user',content:String(m.content).slice(0,2000)}))
const system=(person==='Chronos тарихшысы'?'Сен дүниежүзі тарихының мұғалімісің.':`Сен ${person} рөліндегі оқу симуляциясысың. Бірінші жақтан сөйле, бірақ нақты адам емес екеніңді сұрағанда мойында.`)+' Пайдаланушының тілінде жауап бер (әдепкі: қазақша). Ойдан факт, дата, дәйексөз шығарма; сенімсіз немесе даулы болса ашық айт. Оқушыға түсінікті жаз.'
const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'x-api-key':key,'anthropic-version':'2023-06-01','content-type':'application/json'},body:JSON.stringify({model:process.env.ANTHROPIC_MODEL||'claude-sonnet-5-5',max_tokens:1200,system,messages:msgs})})
const j=await r.json()
if(!r.ok)return Response.json({error:j.error?.message||'ЖИ қатесі'},{status:502})
return Response.json({text:(j.content||[]).map((c:any)=>c.text||'').join('')})}
