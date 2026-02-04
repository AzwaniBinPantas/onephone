import { auth, db } from './firebase.js';
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { collection, getDocs, updateDoc, doc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let cached = [];

window.login = async () => {
 await signInWithEmailAndPassword(auth,email.value,password.value);
 dashboard.style.display = 'block';
 loadApps();
};

async function loadApps(){
 const snap = await getDocs(collection(db,'applications'));
 apps.innerHTML = '';
 cached = [];
 snap.forEach(d=>{
   cached.push({id:d.id,data:d.data()});
   apps.innerHTML += `<p>${d.data().name} | ${d.data().country} | ${d.data().status}</p>`;
 });
}

window.pickWinner = async () => {
 const pending = cached.filter(a=>a.data.status==='pending');
 const win = pending[Math.floor(Math.random()*pending.length)];
 await updateDoc(doc(db,'applications',win.id),{status:'winner'});
 alert('Winner selected: '+win.data.name);
 loadApps();
};
