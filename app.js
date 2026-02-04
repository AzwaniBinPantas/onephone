import { db } from './firebase.js';
import { collection, addDoc, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const form = document.getElementById('applyForm');

form.addEventListener('submit', async e => {
 e.preventDefault();

 const phone = phoneInput.value;
 const q = query(collection(db,'applications'), where('phone','==',phone));
 const snap = await getDocs(q);
 if(!snap.empty){ alert('Already applied'); return; }

 await addDoc(collection(db,'applications'),{
   name: name.value,
   phone,
   email: email.value,
   address: address.value,
   city: city.value,
   country: country.value,
   status: 'pending',
   createdAt: new Date()
 });

 alert('Application received!');
 form.reset();
});
