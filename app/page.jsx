import Link from "next/link";
const steps=["A donor lists surplus food and a pickup deadline","A verified NGO requests it, ranked by Rescue Priority Score","A volunteer collects it with a pickup OTP","The NGO confirms delivery with a delivery OTP"];
export default function Landing(){return(<div className="grid md:grid-cols-2 gap-10 items-center py-10">
  <div><h1 className="!text-5xl">Good food should reach a plate, not a bin.</h1>
  <p className="mb-6 text-lg">FoodBridge connects restaurants, hostels and homes with NGOs and volunteers, and uses AI to list and rank donations.</p>
  <Link href="/login" className="btn">Start donating or receiving</Link></div>
  <ol className="card list-decimal space-y-3 pl-8">{steps.map(s=><li key={s}>{s}</li>)}</ol></div>);}
