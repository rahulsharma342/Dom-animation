let h1=document.createElement("h1");
setTimeout(()=>{
    h1.textContent="Hello bhaiyo";
    h1.classList.add("animate");
    document.body.appendChild(h1);
}, 1000);
setTimeout(()=>{
    h1.textContent=" Kya haal hai?";
    document.body.appendChild(h1);
    h1.classList.add("animate");
}, 3000);  