// --- TRIGGER UPLOAD ON FILE SELECT ---
const fileInput = document.getElementById('registration-file');

fileInput.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (file) {
    console.log("Selected file: ", file.name);
    // Trigger our network upload function for a test user
    uploadRegistrationFile(file, "test_user_123");
  }
});
