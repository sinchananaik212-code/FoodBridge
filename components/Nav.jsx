"use client";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {HeartHandshake} from "lucide-react";
import {useApp} from "@/context/AppContext";
export default function Nav(){
  const {me,logout}=useApp(),router=useRouter();
  return(<header className="flex flex-wrap items-center gap-3 bg-teal-950 px-4 py-3 text-white">
    <Link href="/" className="flex items-center gap-2 text-xl font-bold"><HeartHandshake size={22}/>FoodBridge</Link>
    <span className="flex-1"/>
    {me?<><Link className="underline" href={"/"+me.role}>{me.name} ({me.role})</Link><button className="ghost" onClick={()=>{logout();router.push("/")}}>Sign out</button></>:<Link className="rounded-lg bg-amber-400 px-3 py-1 font-semibold text-teal-950" href="/login">Sign in</Link>}
  </header>);
}
