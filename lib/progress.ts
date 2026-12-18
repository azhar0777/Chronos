'use client'
import {useCallback,useEffect,useState} from 'react'
import {supabase} from './supabase'
export type Prog={rev:Record<number,{b:number;due:number}>;days:string[];xp:number}
const init:Prog={rev:{},days:[],xp:0}
export function useProgress(){
const [p,setP]=useState<Prog>(init),[uid,setUid]=useState<string|null>(null),[ready,setReady]=useState(false)
useEffect(()=>{(async()=>{let d:any=null,id:string|null=null
try{const {data:{user}}=await supabase.auth.getUser();id=user?.id??null
if(id){const r=await supabase.from('progress').select('data').eq('user_id',id).maybeSingle();d=r.data?.data}}catch{}
if(!d){const s=localStorage.getItem('chronos');d=s?JSON.parse(s):null}
setUid(id);if(d)setP({...init,...d});setReady(true)})()},[])
const update=useCallback((f:(p:Prog)=>Prog)=>setP(old=>{const n=f(old);localStorage.setItem('chronos',JSON.stringify(n));if(uid)supabase.from('progress').upsert({user_id:uid,data:n}).then(()=>{});return n}),[uid])
return {p,update,uid,ready}}
