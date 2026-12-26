// API — Ollama + LM Studio — Local — Nta Key
async function askOllama(q){
  try{
    let r=await fetch('http://localhost:11434/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'llama3.2',prompt:q,stream:false})});
    let d=await r.json();return d.response;
  }catch(e){return '❌ Ollama ntiyafungutse — Fungura CMD: ollama serve';}
}
async function askLMStudio(q){
  try{
    let r=await fetch('http://localhost:1234/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'local-model',messages:[{role:'user',content:q}]})});
    let d=await r.json();return d.choices[0].message.content;
  }catch(e){return '❌ LM Studio ntiyafungutse — Start Server';}
}
console.log('✅ api.js irimo — Ollama + LM Studio');
