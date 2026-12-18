const cats='"Cooked","Dairy","Bakery","Fruits & veg","Packaged"';
const prompts={
 recognize:`Identify the surplus food in this photo for a donation listing. Never invent facts: if unsure, use category "Packaged" and servings 1. Reply as JSON {"title":"","category":one of [${cats}],"servings":number,"note":"short storage or safety tip"}`,
 explain:'In 2 short sentences, explain why this donation suits this receiver. Mention urgency and need match only if the data shows them. Reply as JSON {"text":""}',
};
const valid={recognize:d=>typeof d.title==="string"&&d.title&&typeof d.category==="string"&&Number(d.servings)>0,explain:d=>typeof d.text==="string"&&d.text};
export async function POST(req){
  const fail=(error,status)=>Response.json({error},{status});
  const {mode,image,mimeType,context}=await req.json().catch(()=>({}));
  if(!Object.hasOwn(prompts,mode)) return fail("Unknown request",400);
  if(!process.env.GEMINI_API_KEY) return fail("Gemini is not configured. Add GEMINI_API_KEY to .env.local.",503);
  const parts=[{text:prompts[mode]+(context?"\nData: "+JSON.stringify(context).slice(0,2000):"")}];
  if(image) parts.push({inline_data:{mime_type:mimeType,data:image}});
  try{
    const res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL||"gemini-flash-latest"}:generateContent`,{
      method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":process.env.GEMINI_API_KEY},
      body:JSON.stringify({contents:[{parts}],generationConfig:{responseMimeType:"application/json"}})});
    if(!res.ok) return fail(res.status===429?"Gemini free quota is used up. Try again later.":`Gemini request failed (${res.status}).`,502);
    const data=JSON.parse((await res.json()).candidates[0].content.parts[0].text);
    return valid[mode](data)?Response.json(data):fail("Gemini returned an incomplete answer. Try again.",502);
  }catch{return fail("Could not reach Gemini or read its answer.",502);}
}
