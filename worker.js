const RETAILERS = [
  {name:"Amazon", aliases:["amazon","amazon.com"]},
  {name:"Walmart", aliases:["walmart","walmart.com"]},
  {name:"Best Buy", aliases:["best buy","bestbuy"]},
  {name:"Target", aliases:["target","target.com"]},
  {name:"Costco", aliases:["costco","costco wholesale"]},
  {name:"Sam’s Club", aliases:["sam's club","sam’s club","samsclub"]},
  {name:"Home Depot", aliases:["the home depot","home depot"]},
  {name:"Lowe’s", aliases:["lowe's","lowe’s","lowes"]},
  {name:"B&H Photo", aliases:["b&h","b&h photo","bh photo","bhphotovideo"]},
  {name:"Newegg", aliases:["newegg"]}
];
function identifyRetailer(source="") {
  const normalized = source.toLowerCase().replace(/[^a-z0-9&'’ ]/g," ").replace(/\s+/g," ").trim();
  return RETAILERS.find(store => store.aliases.some(alias => normalized === alias || normalized.includes(alias)))?.name || null;
}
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
   const offers=(payload.shopping_results||[]).slice(0,40).map(x=>({title:x.title||"",merchant:x.source||"",retailer:identifyRetailer(x.source||""),price:x.price||"",numeric_price:typeof x.extracted_price==="number"?x.extracted_price:null,delivery:x.delivery||"",rating:x.rating||null,reviews:x.reviews||null,image:x.thumbnail||(x.thumbnails&&x.thumbnails[0])||"",url:x.product_link||x.link||""}));
   const stores=RETAILERS.map(store=>({name:store.name,count:offers.filter(o=>o.retailer===store.name).length}));
   return Response.json({query:q,offers,stores,fetched_at:new Date().toISOString(),source:"Google Shopping"},{headers:{...cors,"Cache-Control":"public, max-age=300"}});
  }catch(_){return Response.json({error:"Could not reach price provider"},{status:502,headers:cors});}
 }
};
