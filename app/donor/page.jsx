"use client";
import {useState} from "react";
import {useApp,categories,priority} from "@/context/AppContext";
import {Gate,Form,Badge,Empty,Stat} from "@/components/ui";
const later=h=>new Date(Date.now()+h*36e5-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,16);
const blank=()=>({title:"",category:"Cooked",servings:10,location:"",deadline:later(3),notes:""});
const fields=[["title","Food","text",true],["category","Category",categories],["servings","Servings","number",true],["location","Pickup address","text",true],["deadline","Pickup deadline","datetime-local",true],["notes","Notes"]];
const otp=()=>String(1000+Math.floor(Math.random()*9000));
function Page(){
  const {me,donations,users,save,remove,ai,setMsg}=useApp();
  const [init,setInit]=useState(blank()),[key,setKey]=useState(0),[busy,setBusy]=useState(false),[error,setError]=useState("");
  const mine=donations.filter(d=>d.donorId===me.id);
  const done=mine.filter(d=>d.status==="delivered");
  const scan=e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
    if(f.size>3e6)return setError("Choose an image under 3 MB.");
    const r=new FileReader();r.onload=async()=>{setBusy(true);setError("");try{
      const d=await ai({mode:"recognize",image:r.result.split(",")[1],mimeType:f.type});
      setInit({...blank(),title:d.title,category:categories.includes(d.category)?d.category:"Packaged",servings:Math.round(d.servings)||1,notes:d.note||""});setKey(k=>k+1);setMsg("AI filled the form. Check it before posting.");
    }catch(x){setError(x.message)}setBusy(false)};r.readAsDataURL(f)};
  const suggest=d=>users.filter(u=>u.role==="receiver"&&u.verified&&u.needs?.includes(d.category)).slice(0,2).map(u=>u.name).join(", ")||"none yet";
  const submit=v=>{if(new Date(v.deadline)<=new Date()){alert("The pickup deadline must be in the future.");return false}
    save("donations",{...v,servings:Number(v.servings),donorId:me.id,donorName:me.name,status:"available"});setInit(blank());setKey(k=>k+1)};
  return(<><h1>Donor dashboard</h1>
    <div className="grid grid-cols-3 gap-3 mb-4"><Stat label="Donations" value={mine.length}/><Stat label="Delivered" value={done.length}/><Stat label="Servings rescued" value={done.reduce((a,d)=>a+d.servings,0)}/></div>
    <label className="card block mb-3 text-sm">Photo of the food (AI suggests the listing) <input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={scan}/>{busy&&" Recognising…"}{error&&<span role="alert" className="block text-red-700">{error} You can fill the form manually.</span>}</label>
    <Form key={key} fields={fields} initial={init} button="Post donation" onSubmit={submit}/>
    {!mine.length?<Empty>No donations yet.</Empty>:<div className="grid gap-3 md:grid-cols-2">{mine.map(d=><article key={d.id} className="card">
      <div className="flex justify-between"><h2>{d.title}</h2><Badge s={d.status}/></div>
      <p className="text-sm">{d.servings} servings, {d.category}. Pickup by {new Date(d.deadline).toLocaleString()}. Priority {priority(d)}/100</p>
      {d.status==="available"&&<p className="text-sm">Suggested NGOs: {suggest(d)}</p>}
      {d.status==="requested"&&<p className="text-sm">Requested by {d.requestedBy}. <button className="btn ml-2" onClick={()=>save("donations",{...d,status:"accepted",pickupOtp:otp(),deliveryOtp:otp()})}>Accept request</button></p>}
      {d.status==="accepted"&&<p className="text-sm">Give this pickup OTP to the volunteer: <b>{d.pickupOtp}</b></p>}
      {d.volunteerName&&<p className="text-sm">Volunteer: {d.volunteerName}</p>}
      {["available","delivered"].includes(d.status)&&<button className="ghost mt-2" onClick={()=>confirm("Delete this donation?")&&remove("donations",d.id)}>Delete</button>}</article>)}</div>}</>);
}
export default function Donor(){return <Gate role="donor"><Page/></Gate>}
