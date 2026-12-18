"use client";
import {useState} from "react";
import {useApp} from "@/context/AppContext";
import {Gate,Badge,Empty} from "@/components/ui";
function Task({d}){
  const {save,me,setMsg}=useApp();
  const [otp,setOtp]=useState(""),[err,setErr]=useState("");
  const dest=d.status==="picked",key=dest?"deliveryOtp":"pickupOtp";
  const confirmStep=()=>{if(otp.trim()!==d[key])return setErr("Wrong OTP. Ask the "+(dest?"receiver":"donor")+" again.");setErr("");setOtp("");save("donations",{...d,status:dest?"delivered":"picked"});setMsg(dest?"Delivery confirmed":"Pickup confirmed")};
  return(<article className="card"><div className="flex justify-between"><h2>{d.title}</h2><Badge s={d.status}/></div>
    <p className="text-sm">{d.servings} servings. Pickup: {d.location} (donor {d.donorName}). Deliver to {d.requestedBy}.</p>
    {!d.volunteerId&&<button className="btn mt-2" onClick={()=>save("donations",{...d,volunteerId:me.id,volunteerName:me.name})}>Accept task</button>}
    {d.volunteerId===me.id&&["accepted","picked"].includes(d.status)&&<div className="mt-2 flex gap-2"><input aria-label="OTP" inputMode="numeric" maxLength={4} className="input !w-28" placeholder="4-digit OTP" value={otp} onChange={e=>setOtp(e.target.value)}/>
      <button className="btn" onClick={confirmStep}>{dest?"Confirm delivery":"Confirm pickup"}</button></div>}
    {err&&<p role="alert" className="text-red-700 text-sm">{err}</p>}</article>);
}
function Page(){
  const {me,donations}=useApp();
  const open=donations.filter(d=>d.status==="accepted"&&!d.volunteerId),mine=donations.filter(d=>d.volunteerId===me.id);
  return(<><h1>Volunteer dashboard</h1><h2>Open pickups</h2>
    {!open.length?<Empty>No pickups waiting.</Empty>:<div className="grid gap-3 md:grid-cols-2">{open.map(d=><Task key={d.id} d={d}/>)}</div>}
    <h2 className="mt-8">My tasks</h2>{!mine.length?<Empty>Accept a pickup to see it here.</Empty>:<div className="grid gap-3 md:grid-cols-2">{mine.map(d=><Task key={d.id} d={d}/>)}</div>}</>);
}
export default function Volunteer(){return <Gate role="volunteer"><Page/></Gate>}
