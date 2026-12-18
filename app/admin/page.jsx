"use client";
import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer} from "recharts";
import {useApp,categories} from "@/context/AppContext";
import {Gate,Stat,Empty} from "@/components/ui";
const Chart=({title,data,k})=><section className="card"><h2>{title}</h2><ResponsiveContainer width="100%" height={220}><BarChart data={data}><XAxis dataKey="name"/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey={k} fill="#0f766e"/></BarChart></ResponsiveContainer></section>;
function Page(){
  const {users,donations,save,remove}=useApp();
  const done=donations.filter(d=>d.status==="delivered");
  const status=["available","requested","accepted","picked","delivered"].map(s=>({name:s,count:donations.filter(d=>d.status===s).length}));
  const byCat=categories.map(c=>({name:c,servings:done.filter(d=>d.category===c).reduce((a,d)=>a+d.servings,0)}));
  return(<><h1>Admin dashboard</h1>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4"><Stat label="Users" value={users.length}/><Stat label="Donations" value={donations.length}/><Stat label="Delivered" value={done.length}/><Stat label="Servings rescued" value={done.reduce((a,d)=>a+d.servings,0)}/></div>
    <div className="grid md:grid-cols-2 gap-4 mb-6"><Chart title="Donations by status" data={status} k="count"/><Chart title="Servings delivered by category" data={byCat} k="servings"/></div>
    <section className="card mb-6 overflow-x-auto"><h2>Users and verification</h2>{!users.length?<Empty>No users yet.</Empty>:<table className="w-full text-sm text-left"><thead><tr><th>Name</th><th>Role</th><th>Status</th><th/></tr></thead><tbody>{users.map(u=><tr key={u.id} className="border-t"><td className="py-2">{u.name}</td><td>{u.role}</td><td>{u.role==="receiver"?(u.verified?"Verified":"Pending"):"-"}</td>
      <td className="space-x-2">{u.role==="receiver"&&<button className="ghost" onClick={()=>save("users",{...u,verified:!u.verified})}>{u.verified?"Revoke":"Verify"}</button>}<button className="ghost" onClick={()=>confirm(`Remove ${u.name}?`)&&remove("users",u.id)}>Remove</button></td></tr>)}</tbody></table>}</section>
    <section className="card overflow-x-auto"><h2>All donations</h2>{!donations.length?<Empty>No donations yet.</Empty>:<table className="w-full text-sm text-left"><thead><tr><th>Food</th><th>Donor</th><th>Status</th><th/></tr></thead><tbody>{donations.map(d=><tr key={d.id} className="border-t"><td className="py-2">{d.title}</td><td>{d.donorName}</td><td>{d.status}</td><td><button className="ghost" onClick={()=>confirm("Delete this donation?")&&remove("donations",d.id)}>Delete</button></td></tr>)}</tbody></table>}</section></>);
}
export default function Admin(){return <Gate role="admin"><Page/></Gate>}
