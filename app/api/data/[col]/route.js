// REST layer: temporary in-memory copy. The browser (localStorage) is the source of truth in demo mode.
const db={users:[],donations:[]};
const bad=(m,s=400)=>Response.json({error:m},{status:s});
async function handle(req,{params}){
  const {col}=await params;
  if(!Object.hasOwn(db,col)) return bad("Unknown collection",404);
  if(req.method==="GET") return Response.json(db[col]);
  const b=await req.json().catch(()=>null);
  if(!b?.id) return bad("id is required");
  if(req.method==="DELETE") db[col]=db[col].filter(x=>x.id!==b.id);
  else{
    if(!String(b.name||b.title||"").trim()) return bad("A name or title is required");
    db[col]=[...db[col].filter(x=>x.id!==b.id),b];
  }
  return Response.json({ok:true});
}
export {handle as GET,handle as POST,handle as PATCH,handle as DELETE};
