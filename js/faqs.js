// Questions for the home page (first three) and faq.html (all).
(() => {
  const faqs = [
    { q: "How can I book an appointment?", a: "Call the serial number or hotline of the hospital you want to visit. The appointment form on the home page helps you keep your details ready; it does not send or book anything by itself." },
    { q: "What should I bring to a visit?", a: "Previous prescriptions, discharge summaries, test reports, imaging and a list of current medicines." },
    { q: "What if the patient is seriously ill right now?", a: "Do not wait for a chamber visit. Call 999 or go to the nearest emergency department immediately." },
    { q: "What does Dr. Begum specialise in?", a: "Critical Care Medicine, which is the care of patients who need close monitoring or organ support." },
    { q: "What are Dr. Begum's qualifications?", a: "MBBS from Rajshahi Medical College, BCS (Health) and MD in Critical Care Medicine." },
    { q: "Where does Dr. Begum practise?", a: "At the National Institute of Neurosciences & Hospital, and privately at Millennium Specialized Hospital and Dhaka Central International Medical College & Hospital." },
    { q: "When is the chamber at Millennium Specialized Hospital?", a: "Tuesday, 3:00 – 4:00 PM, at 4/1 Walter Road, Sutrapur, Dhaka. Please call 01920151757 to confirm before you visit." },
    { q: "How do I reach Dhaka Central International Medical College & Hospital?", a: "It is at 2/1 Ring Road, Shyamoli, Dhaka 1207. Call the hotline 10651 to ask about visiting hours." },
    { q: "Are the blog articles medical advice?", a: "No. They give general information only. Speak to a doctor about your own or your relative's condition." },
    { q: "Has Dr. Begum published research?", a: "Yes. The Research section on the home page links to the papers listed on Dr. Begum's ORCID record." }
  ];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const short = document.querySelector("#faqs"), all = document.querySelector("#allFaqs");
  // Sharing one name makes the browser keep a single answer open at a time.
  if (short) short.innerHTML = faqs.slice(0, 3).map((f, i) => `<details class="qa reveal" name="faq"${i === 1 ? " open" : ""}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
  if (all) all.innerHTML = faqs.map((f) => `<article class="answer"><h2>${esc(f.q)}</h2><p>${esc(f.a)}</p></article>`).join("");
})();
