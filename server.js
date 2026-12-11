const express=require("express"),path=require("path");
const app=express(),PORT=process.env.PORT||10000,SERVICE_ID=process.env.NITRADO_SERVICE_ID||"20164063";
app.disable("x-powered-by");
app.use(express.json({limit:"100kb"}));
app.use(express.static(path.join(__dirname,"public")));
app.get("/api/health",(_req,res)=>res.json({ok:true,app:"ARAB NINJA",mode:"starter",nitradoConfigured:Boolean(process.env.NITRADO_TOKEN),note:"No server settings are changed."}));
app.get("/api/nitrado/service",async(_req,res)=>{
 const token=process.env.NITRADO_TOKEN;
 if(!token)return res.status(503).json({ok:false,error:"NITRADO_TOKEN is not configured. Add it privately in hosting environment settings only."});
 try{
  const r=await fetch(`https://api.nitrado.net/services/${encodeURIComponent(SERVICE_ID)}`,{headers:{Authorization:`Bearer ${token}`,Accept:"application/json"},signal:AbortSignal.timeout(15000)});
  const t=await r.text();let body;try{body=JSON.parse(t)}catch{body={message:"Nitrado returned a non-JSON response."}}
  if(!r.ok)return res.status(r.status===401?502:r.status).json({ok:false,upstreamStatus:r.status,error:r.status===401?"Nitrado rejected the credential or its permissions.":"Nitrado service lookup failed.",details:body.message||body.error||undefined});
  res.json({ok:true,readOnly:true,serviceId:SERVICE_ID,data:body});
 }catch(e){res.status(502).json({ok:false,error:"Could not reach Nitrado API. Check service ID, credentials, and API availability."})}
});
app.get("*",(req,res)=>req.path.startsWith("/api/")?res.status(404).json({ok:false,error:"API route not found"}):res.sendFile(path.join(__dirname,"public","index.html")));
app.listen(PORT,"0.0.0.0",()=>console.log("ARAB NINJA panel listening on "+PORT));
