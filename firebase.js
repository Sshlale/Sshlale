import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY", // Replace with your Firebase API Key
  authDomain: "reflected-song-429001-t7.firebaseapp.com",
  databaseURL: "https://reflected-song-429001-t7-default-rtdb.firebaseio.com",
  projectId: "reflected-song-429001-t7",
  storageBucket: "reflected-song-429001-t7.firebasestorage.app",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database, ref, set, onValue };
