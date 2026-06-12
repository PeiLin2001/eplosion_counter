// var currentcount = 5;

// const countDisplay = document.getElementById('count');
// const increamentBtn = document.getElementById('increamentBtn');

// countDisplay.textContent = currentcount;

// increamentBtn.addEventListener('click', () => {
//     currentcount ++;
//     countDisplay.textContent = currentcount;
// })


import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, onValue, set } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAOCb2QYOpKZiY-W2Kc6sOL9hRDvyOyxsk",
  authDomain: "explosion-counter.firebaseapp.com",
  databaseURL: "https://explosion-counter-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "explosion-counter",
  storageBucket: "explosion-counter.firebasestorage.app",
  messagingSenderId: "782007313151",
  appId: "1:782007313151:web:129a18c2f92c16b3d8e2ca"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const countRef = ref(db, 'count');

const countDisplay = document.getElementById('count');
const btn = document.getElementById('increamentBtn');
const resetBtn = document.getElementById('resetBtn');
const decreamentBtn = document.getElementById('decreamentBtn');

let currentCount = 0;

// 即時監聽雲端數值（任何裝置更新都會自動同步）
onValue(countRef, (snapshot) => {
    currentCount = snapshot.val() ?? 0;
    countDisplay.textContent = currentCount;
});

// 按下按鈕 +1 並存回雲端
btn.addEventListener('click', () => {
    set(countRef, currentCount + 1);
});

decreamentBtn.addEventListener('click', () => {
    set(countRef, currentCount - 1);
});

resetBtn.addEventListener('click', () => {
    set(countRef, currentCount = 0 );
});