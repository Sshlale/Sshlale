import { database, ref, set, onValue } from "./firebase.js";

// --- WRITE DATA EXAMPLE ---
function saveTimelineEvent(eventId, title, date) {
  const eventRef = ref(database, 'timeline/' + eventId);
  set(eventRef, {
    title: title,
    date: date
  }).then(() => {
    console.log("Timeline event saved successfully! 🎉");
  }).catch((error) => {
    console.error("Error saving: ", error);
  });
}

// --- READ DATA EXAMPLE ---
const timelineRef = ref(database, 'timeline/');
onValue(timelineRef, (snapshot) => {
  const data = snapshot.val();
  console.log("Live Database Timeline Data: ", data);
});

// Save a test event on page load
saveTimelineEvent("event_1", "Sovereign Homepage Live on Vercel", "Feb 2026");
