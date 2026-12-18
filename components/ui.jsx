"use client";
import {useEffect,useState} from "react";
import {useRouter} from "next/navigation";
import {useApp} from "@/context/AppContext";
export const Empty=({children})=><p className="card text-center text-gray-600">{children}</p>;
export const Stat=({label,value})=><div className="card"><p className="text-3xl font-bold">{value}</p><p className="text-sm text-gray-600">{label}</p></div>;
const tone={available:"bg-green-100 text-green-800",requested:"bg-amber-100 text-amber-900",accepted:"bg-blue-100 text-blue-800",picked:"bg-purple-100 text-purple-800",delivered:"bg-gray-200 text-gray-800"};
export const Badge=({s})=><span className={`rounded-full px-2 py-1 text-xs ${tone[s]}`}>{s}</span>;
export function Gate({role,children}){
  const {me,ready}=useApp(),router=useRouter();
  useEffect(()=>{if(ready&&!me)router.replace("/login")},[ready,me,router]);
  if(!ready||!me)return <p>Loading…</p>;
  return me.role===role?children:<Empty>This page is for the {role} role. You are signed in as {me.role}.</Empty>;
}
// fields: [key,label,type or option list,required]
export function Form({fields,initial,onSubmit,button}){
  const [v,setV]=useState(initial);
  return(<form className="card grid gap-3 sm:grid-cols-2 lg:grid-cols-3 mb-5" onSubmit={e=>{e.preventDefault();
    if(fields.some(([k,,,r])=>r&&!String(v[k]??"").trim()))return alert("Fill in all required fields.");
    if(onSubmit(v)!==false)setV(initial)}}>
    {fields.map(([k,label,type="text",req])=><label key={k} className="text-sm">{label}{req&&" *"}
      {Array.isArray(type)?<select className="input" value={v[k]} onChange={e=>setV({...v,[k]:e.target.value})}>{type.map(o=><option key={o}>{o}</option>)}</select>
      :<input className="input" type={type} min={type==="number"?1:undefined} value={v[k]??""} onChange={e=>setV({...v,[k]:e.target.value})}/>}</label>)}
    <button className="btn self-end">{button}</button></form>);
}
