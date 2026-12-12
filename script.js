if(window.Element&&!Element.prototype.scrollIntoView){Element.prototype.scrollIntoView=function(){};}

var faqs=[["Is Verdant Notes free?","Yes. The Starter plan is free forever with up to 50 notes. Pro adds unlimited notes and reminders."],
["Does it work offline?","Yes. Notes are stored on your device first and sync when you are back online."],
["Can I export my data?","Anytime. Export everything as plain text or Markdown from Settings, no lock-in."],
["When does it launch?","Early access opens in small batches. Join the waitlist and we will email your invite."]];
var list=document.getElementById('faqList');
faqs.forEach(function(f,i){var d=document.createElement('div');d.className='faq';
var b=document.createElement('button');b.textContent=f[0];b.setAttribute('aria-expanded','false');
var p=document.createElement('div');p.textContent=f[1];
b.onclick=function(){var open=d.classList.contains('open');
document.querySelectorAll('.faq').forEach(function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});
if(!open){d.classList.add('open');b.setAttribute('aria-expanded','true')}};
d.appendChild(b);d.appendChild(p);list.appendChild(d);});
document.getElementById('billToggle').addEventListener('change',function(e){
var y=e.target.checked;
document.getElementById('proPrice').textContent=y?'₹2,870':'₹299';
document.getElementById('teamPrice').textContent=y?'₹7,670':'₹799';
document.getElementById('proNote').textContent=y?'per year, billed yearly (₹239/month). Unlimited notes, tags, reminders, export.':'per month, billed monthly. Unlimited notes, tags, reminders, export.';
document.getElementById('teamNote').textContent=y?'per year, billed yearly (₹639/month). Shared lists and roles for up to 10 people.':'per month, billed monthly. Shared lists and roles for up to 10 people.';});
function showSaved(){var s=localStorage.getItem('verdant_waitlist');
document.getElementById('savedInfo').textContent=s?('Saved on this device: '+s):'';}
document.getElementById('signupForm').addEventListener('submit',function(e){e.preventDefault();
var v=document.getElementById('email').value.trim(),m=document.getElementById('msg');
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){m.textContent='Please enter a valid email address.';m.className='msg err';return;}
localStorage.setItem('verdant_waitlist',v);m.textContent='You are on the list. Welcome aboard.';m.className='msg ok';showSaved();});
showSaved();
document.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(e){
var t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});}});});
