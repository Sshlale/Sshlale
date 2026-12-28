import { database, ref, set, onValue } from "./firebase.js";

const timelineListUI = document.getElementById("timeline-list");

// --- READ AND RENDER TIMELINE LIVE ---
const timelineRef = ref(database, 'timeline/');

onValue(timelineRef, (snapshot) => {
  const data = snapshot.val();
  
  // Clear any existing static items in the HTML list
  timelineListUI.innerHTML = "";

  if (data) {
    // Loop through each event in the database
    Object.keys(data).forEach((key) => {
      const event = data[key];
      
      // Create a new <li> element dynamically
      const listItem = document.createElement("li");
      listItem.textContent = `${event.date} — ${event.title}`;
      
      // Append the new item to our timeline list
      timelineListUI.appendChild(listItem);
    });
  } else {
    // Fallback if the database is currently empty
    timelineListUI.innerHTML = "<li>No timeline events found in the archive.</li>";
  }
});

// Global helper function to easily write new events
window.addNewEvent = function(eventId, title, date) {
  const eventRef = ref(database, 'timeline/' + eventId);
  set(eventRef, { title, date });
};
