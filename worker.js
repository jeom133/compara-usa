export default {
 async fetch(request, env) {
  const cors={"Access-Control-Allow-Origin":"https://jeom133.github.io","Access-Control-Allow-Methods":"GET, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Vary":"Origin"};
  const url=new URL(request.url);
  if(request.method==="OPTIONS") return new Response(null,{headers:cors});
  if(url.pathname!=="/search"||request.method!=="GET") return Response.json({error:"Not found"},{status:404,headers:cors});
  const q=(url.searchParams.get("q")||"").trim().slice(0,120);
  if(!q) return Response.json({error:"Missing query"},{status:400,headers:cors});
  if(!env.SERPAPI_KEY) return Response.json({error:"Price provider is not configured"},{status:503,headers:cors});
  const api=new URL("https://serpapi.com/search.json");api.searchParams.set("engine","google_shopping");api.searchParams.set("q",q);api.searchParams.set("gl","us");api.searchParams.set("hl","en");api.searchParams.set("api_key",env.SERPAPI_KEY);
  try{
   const upstream=await fetch(api.toString(),{headers:{"Accept":"application/json"}});
   if(!upstream.ok) return Response.json({error:"Price provider unavailable"},{status:502,headers:cors});
   const payload=await upstream.json();if(payload.error) return Response.json({error:"Price provider returned an error"},{status:502,headers:cors});
   const offers=(payload.shopping_results||[]).slice(0,30).map(x=>({title:x.title||"",merchant:x.source||"",price:x.price||"",delivery:x.delivery||"",rating:x.rating||null,reviews:x.reviews||null,image:x.thumbnail||(x.thumbnails&&x.thumbnails[0])||"",url:x.product_link||x.link||""}));
   return Response.json({query:q,offers,fetched_at:new Date().toISOString(),source:"Google Shopping"},{headers:{...cors,"Cache-Control":"public, max-age=300"}});
  }catch(_){return Response.json({error:"Could not reach price provider"},{status:502,headers:cors});}
 }
};