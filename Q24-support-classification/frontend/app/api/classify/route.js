export async function POST(request) {
 const key=process.env.API_KEY;
 if(!key) return Response.json({detail:"Backend configuration missing"},{status:503});
 try {
  const res=await fetch((process.env.BACKEND_URL||"http://127.0.0.1:8000")+"/classify",{
   method:"POST",headers:{"Content-Type":"application/json","X-API-Key":key},
   body:JSON.stringify(await request.json()),signal:AbortSignal.timeout(15000)
  });
  return Response.json(await res.json(),{status:res.status});
 } catch { return Response.json({detail:"Backend unavailable or invalid request"},{status:502}); }
}
