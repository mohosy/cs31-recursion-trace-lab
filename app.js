const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<input id="n" type="number" value="6" min="0" max="20" /><button id="fib">Fib Trace</button>';
function fib(n,trace){if(n<=1){trace.push(`fib(${n}) -> ${n}`);return n;}const a=fib(n-1,trace),b=fib(n-2,trace),v=a+b;trace.push(`fib(${n}) -> ${v}`);return v;}
function run(){const n=Number(document.getElementById('n').value||0);const trace=[];const v=fib(n,trace);out.textContent=`Result: fib(${n}) = ${v}\n\nTrace:\n${trace.slice(-20).join('\n')}`;}
ui.onclick=e=>{if(e.target.id==='fib')run()};run();
