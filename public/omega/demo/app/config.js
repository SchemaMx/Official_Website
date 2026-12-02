// Demo config — the same shape scripts/build-config.mjs writes for a client.
// supabaseUrl is the made-up per-tab address boot.js answers for.
(function () {
  var here = new URL('.', document.currentScript.src).href.replace(/\/+$/, '');
  window.APP_CONFIG = Object.assign({"clinicName":"Latveria Bariatría","doctorName":"Dr. Víctor von Doom","specialty":"cirujano bariátrico y metabólico","city":"Monterrey, México","timezone":"America/Monterrey","primaryColor":"#1ab89a","formCode":"latveria-demo","supabaseAnonKey":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJsb29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAwMDAwMDAsImV4cCI6MjA3NTM2MDAwMH0.a-wQeEs8A41Z2DqJBczipM-vS85XfWSQDN8Yik49ELk"}, { appUrl: here, supabaseUrl: window.__DEMO_API_ORIGIN__ || here });
})();
