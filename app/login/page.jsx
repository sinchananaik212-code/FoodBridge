"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {useApp,categories} from "@/context/AppContext";
export default function Login(){
  const {login}=useApp(),router=useRouter();
  const [name,setName]=useState(""),[role,setRole]=useState("donor"),[needs,setNeeds]=useState([]),[err,setErr]=useState("");
  return(<form className="card mx-auto max-w-md space-y-3" onSubmit={e=>{e.preventDefault();if(name.trim().length<2)return setErr("Enter a name of at least 2 characters.");login(name.trim(),role,needs);router.push("/"+role)}}>
    <h1>Sign in or register</h1>
    <p className="text-sm text-gray-600">Demo mode: your name and role identify you in this browser. There are no passwords yet.</p>
    <label className="block text-sm">Name or organisation<input className="input" value={name} onChange={e=>{setName(e.target.value);setErr("")}}/></label>
    <label className="block text-sm">Role<select className="input" value={role} onChange={e=>setRole(e.target.value)}>{["donor","receiver","volunteer","admin"].map(r=><option key={r}>{r}</option>)}</select></label>
    {role==="receiver"&&<fieldset className="text-sm"><legend>Food you need</legend>{categories.map(c=><label key={c} className="mr-3"><input type="checkbox" checked={needs.includes(c)} onChange={e=>setNeeds(e.target.checked?[...needs,c]:needs.filter(n=>n!==c))}/> {c}</label>)}</fieldset>}
    {err&&<p role="alert" className="text-red-700">{err}</p>}<button className="btn">Continue</button></form>);
}
