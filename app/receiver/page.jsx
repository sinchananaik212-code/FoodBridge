"use client";
import {useState} from "react";
import {useApp,categories,priority,hoursLeft} from "@/context/AppContext";
import {Gate,Badge,Empty} from "@/components/ui";
function Page(){
  const {me,donations,save,ai}=useApp();
  const [q,setQ]=useState(""),[cat,setCat]=useState("All"),[why,setWhy]=useState({}),[busy,setBusy]=useState("");
  const rank=d=>priority(d)+(me.needs?.includes(d.category)?20:0);
  const list=donations.filter(d=>d.status==="available"&&hoursLeft(d)>0&&(cat==="All"||d.category===cat)&&(d.title+d.location).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>rank(b)-rank(a));
  const mine=donations.filter(d=>d.requestedById===me.id);
  const local=d=>`${hoursLeft(d).toFixed(1)} hours left to collect.${me.needs?.includes(d.category)?` Matches your need for ${d.category}.`:""}`;
  const explain=async d=>{setBusy(d.id);try{setWhy({...why,[d.id]:(await ai({mode:"explain",context:{donation:{title:d.title,category:d.category,servings:d.servings,hoursLeft:+hoursLeft(d).toFixed(1),priority:priority(d)},receiverNeeds:me.needs}})).text})}catch{setWhy({...why,[d.id]:local(d)+" (AI explanation unavailable.)"})}setBusy("")};
  return(<><h1>Receiver dashboard</h1>
    {!me.verified&&<p className="card mb-4 bg-amber-50">Your organisation is waiting for admin verification. You can browse, but not request yet.</p>}
    <div className="flex flex-wrap gap-2 mb-3"><input aria-label="Search" placeholder="Search food or place" className="input !w-60" value={q} onChange={e=>setQ(e.target.value)}/>
      <select aria-label="Category" className="input !w-44" value={cat} onChange={e=>setCat(e.target.value)}>{["All",...categories].map(c=><option key={c}>{c}</option>)}</select></div>
    {!list.length?<Empty>No donations match right now.</Empty>:<div className="grid gap-3 md:grid-cols-2">{list.map(d=><article key={d.id} className="card">
      <div className="flex justify-between"><h2>{d.title}</h2><span className="rounded-full bg-red-100 px-2 py-1 text-xs text-red-800">Rescue score {priority(d)}</span></div>
      <p className="text-sm">{d.servings} servings, {d.category}, from {d.donorName}. {d.location}</p>
      {why[d.id]&&<p className="mt-2 rounded bg-teal-50 p-2 text-sm">{why[d.id]}</p>}
      <div className="mt-3 flex gap-2"><button className="ghost" disabled={busy===d.id} onClick={()=>explain(d)}>{busy===d.id?"Thinking…":"Why recommended?"}</button>
      <button className="btn" disabled={!me.verified} onClick={()=>save("donations",{...d,status:"requested",requestedBy:me.name,requestedById:me.id})}>Request</button></div></article>)}</div>}
    <h2 className="mt-8">My requests</h2>
    {!mine.length?<Empty>You have not requested anything yet.</Empty>:<div className="grid gap-3 md:grid-cols-2">{mine.map(d=><article key={d.id} className="card"><div className="flex justify-between"><b>{d.title}</b><Badge s={d.status}/></div>
      <p className="text-sm">{d.servings} servings from {d.donorName}</p>
      {["accepted","picked"].includes(d.status)&&<p className="text-sm">Give this delivery OTP to the volunteer on arrival: <b>{d.deliveryOtp}</b></p>}
      {d.status==="requested"&&<button className="ghost mt-2" onClick={()=>save("donations",{...d,status:"available",requestedBy:null,requestedById:null})}>Cancel request</button>}</article>)}</div>}</>);
}
export default function Receiver(){return <Gate role="receiver"><Page/></Gate>}
