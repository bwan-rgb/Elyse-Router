// ELYSE AUTH - Urugi rwa mbere
function elyseSignup(){
  let name = prompt("Izina ryawe:");
  let email = prompt("Email yawe:");
  let pass = prompt("Password yawe:");
  if(!name || !email || !pass) return alert("Uzuza byose");
  let users = JSON.parse(localStorage.getItem("elyse_users")||"[]");
  if(users.find(u=>u.email===email)) return alert("Uyi email yamaze kwiyandikisha - Injira");
  users.push({name,email,pass});
  localStorage.setItem("elyse_users",JSON.stringify(users));
  localStorage.setItem("elyse_current",JSON.stringify({name,email}));
  alert("Murakaza neza "+name+"! Wiyandikishije neza.");
  location.reload();
}
function elyseLogin(){
  let email = prompt("Email yawe:");
  let pass = prompt("Password yawe:");
  let users = JSON.parse(localStorage.getItem("elyse_users")||"[]");
  let u = users.find(x=>x.email===email && x.pass===pass);
  if(!u) return alert("Email cyangwa Password si yo");
  localStorage.setItem("elyse_current",JSON.stringify(u));
  alert("Murakaza neza "+u.name);
  location.reload();
}
function elyseLogout(){
  localStorage.removeItem("elyse_current");
  location.reload();
}
function elyseCurrent(){
  try{return JSON.parse(localStorage.getItem("elyse_current")||"null")}catch(e){return null}
}
window.elyseSignup=elyseSignup;
window.elyseLogin=elyseLogin;
window.elyseLogout=elyseLogout;
window.elyseCurrent=elyseCurrent;
