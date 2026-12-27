import { database, ref, set } from "./firebase.js";
// Import Storage utilities from the official Google CDN
import { getStorage, ref as sRef, uploadBytesResumable, getDownloadURL } 
  from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";

const storage = getStorage();

function uploadRegistrationFile(file, userId) {
  // Create a storage reference over the network
  const storageRef = sRef(storage, `registrations/${userId}/${file.name}`);
  
  // Start the resumable upload task
  const uploadTask = uploadBytesResumable(storageRef, file);

  // Monitor the network transfer progress
  uploadTask.on('state_changed', 
    (snapshot) => {
      // Calculate progress percentage over the network
      const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
      console.log(`Upload is ${progress.toFixed(2)}% done! 📡`);
      
      // (Optional) Update a loading progress bar in your HTML here!
    }, 
    (error) => {
      console.error("Upload failed over the network: ", error);
    }, 
    () => {
      // Upload completed successfully! Now get the secure download URL
      getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
        console.log("File is now available at: ", downloadURL);
        
        // Save this file URL directly inside your Realtime Database!
        const dbRef = ref(database, `users/${userId}/registrationUrl`);
        set(dbRef, downloadURL);
      });
    }
  );
}
