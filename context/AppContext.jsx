"use client";
import {createContext,useContext,useEffect,useState} from "react";
const Ctx=createContext(null);
export const useApp=()=>useContext(Ctx);
const perish={Cooked:25,Dairy:20,Bakery:15,"Fruits & veg":10,Packaged:5};
export const categories=Object.keys(perish);
export const hoursLeft=d=>(new Date(d.deadline)-Date.now())/36e5;
// Rescue Priority Score (0-100): time pressure + perishability + quantity.
export const priority=d=>{const h=hoursLeft(d);return h<=0?0:(h<=2?50:h<=6?40:h<=12?25:10)+perish[d.category]+Math.min(25,Math.round(d.servings/2))};
const call=(col,method,body)=>fetch(`/api/data/${col}`,{method,headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}).then(r=>{if(!r.ok)throw Error()});
export function AppProvider({children}){
  const [s,setS]=useState({users:[],donations:[],me:null});
  const [ready,setReady]=useState(false),[msg,setMsg]=useState("");
  useEffect(()=>{try{const v=JSON.parse(localStorage.getItem("foodbridge"));if(v)setS(v)}catch{}setReady(true)},[]);
  useEffect(()=>{if(ready)try{localStorage.setItem("foodbridge",JSON.stringify(s))}catch{setMsg("Could not save in this browser.")}},[s,ready]);
  useEffect(()=>{if(msg){const t=setTimeout(()=>setMsg(""),3000);return()=>clearTimeout(t)}},[msg]);
  const save=(col,item)=>{
      const generateId = () => {
    if (
      typeof crypto !== "undefined" &&
      typeof crypto.randomUUID === "function"
    ) {
      return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(36).substring(2, 12)}`;
  };

  const row = {
    ...item,
    id: item.id || generateId(),
  };

  setS((p) => ({
    ...p,
    [col]: item.id
      ? p[col].map((x) => (x.id === row.id ? row : x))
      : [...p[col], row],
  }));

  call(col, item.id ? "PATCH" : "POST", row).catch(() =>
    setMsg("Saved locally, server sync failed.")
  );

  return row;
};
  const remove=(col,id)=>{setS(p=>({...p,[col]:p[col].filter(x=>x.id!==id)}));call(col,"DELETE",{id}).catch(()=>{});setMsg("Deleted")};
  const login=(name,role,needs)=>{
    let u=s.users.find(x=>x.name.toLowerCase()===name.toLowerCase()&&x.role===role);
    if(!u){u={name,role,needs,verified:role!=="receiver"};u=save("users",u);setS(p=>({...p,me:u.id}));return u}
    setS(p=>({...p,me:u.id}));return u;
  };
  const ai=async body=>{const r=await fetch("/api/ai",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const j=await r.json();if(!r.ok)throw Error(j.error);return j};
  const me=s.users.find(u=>u.id===s.me)||null;
  return <Ctx.Provider value={{...s,me,ready,msg,setMsg,save,remove,login,logout:()=>setS(p=>({...p,me:null})),ai}}>
    {children}{msg&&<p role="status" className="fixed bottom-4 right-4 rounded-lg bg-teal-950 px-4 py-2 text-white">{msg}</p>}</Ctx.Provider>;
}
