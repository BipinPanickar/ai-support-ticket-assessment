"use client";
import {useState} from "react";
export default function Page() {
 const [text,setText]=useState("");
 const [result,setResult]=useState(null);
 const [loading,setLoading]=useState(false);
 const [error,setError]=useState("");
 async function submit(e) {
  e.preventDefault(); setLoading(true);setError("");setResult(null);
  try {
   const res=await fetch("/api/classify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text})});
   if(!res.ok) throw new Error("Classification failed ("+res.status+")");
   setResult(await res.json());
  }catch(err){setError(err.message);}finally{setLoading(false);}
 }
 return <main><h1>Support classification</h1><form onSubmit={submit}>
 <label htmlFor="query">Support query</label><textarea id="query" rows={6} style={{display:"block",width:"100%"}} required maxLength={5000} value={text} onChange={e=>setText(e.target.value)}/>
 <button disabled={loading}>{loading?"Processing…":"Classify ticket"}</button></form>
 {error&&<p role="alert">{error}</p>}{result&&<pre>{JSON.stringify(result,null,2)}</pre>}</main>;
}
