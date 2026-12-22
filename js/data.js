// All editable content lives here. Times use the 24-hour clock, Asia/Dhaka.
// days: 0 = Sunday ... 6 = Saturday
window.SITE = {
  facts: [
    { value: "MD", label: "Critical Care Medicine" },
    { value: "BCS", label: "Health cadre" },
    { value: "ICU", label: "Consultant, NINS&H" },
    { value: "3", label: "Places of practice" }
  ],
  timeline: [
    { type: "Education", icon: "🎓", title: "MBBS", text: "Rajshahi Medical College" },
    { type: "Experience", icon: "🩺", title: "Medical Officer", text: "Khwaja Yunus Ali Medical College & Hospital (KYAMCH)" },
    { type: "Civil service", icon: "🏛️", title: "BCS (Health)", text: "Bangladesh Civil Service" },
    { type: "Education", icon: "📘", title: "MD (Critical Care Medicine)", text: "Postgraduate specialisation" },
    { type: "Experience", icon: "🏥", title: "Assistant Professor", text: "Critical Care Medicine and ICU Consultant, National Institute of Neurosciences & Hospital, Dhaka", period: "March 2021 – present", current: true }
  ],
  services: [
    { icon: "🫁", title: "Mechanical ventilation", text: "Breathing support for respiratory failure, including careful weaning from the ventilator." },
    { icon: "🧠", title: "Neurocritical care", text: "Intensive monitoring after stroke, brain injury, seizures and neurosurgery." },
    { icon: "❤️", title: "Shock & haemodynamics", text: "Assessment and support of blood pressure and circulation." },
    { icon: "🦠", title: "Sepsis management", text: "Early recognition and treatment of severe infection and organ dysfunction." },
    { icon: "📈", title: "Multi-organ monitoring", text: "Continuous review of vital organs and coordination between specialties." },
    { icon: "🤝", title: "Family counselling", text: "Clear explanation of a patient's condition, options and expected course." }
  ],
  places: [
    {
      id: "nins", type: "Government institute", name: "National Institute of Neurosciences & Hospital",
      role: "Assistant Professor & ICU Consultant, Critical Care Medicine", address: "Sher-e-Bangla Nagar, Agargaon, Dhaka",
      hoursText: "Institutional duty", schedule: [], phone: "", phoneLabel: "", url: "https://www.nins.gov.bd/", bookable: false
    },
    {
      id: "millennium", type: "Private chamber", name: "Millennium Specialized Hospital Ltd.",
      role: "Critical Care Medicine Consultant", address: "4/1 Walter Road, Sutrapur, Dhaka",
      hoursText: "Tuesday, 3:00 – 4:00 PM", schedule: [{ days: [2], from: 15, to: 16 }],
      phone: "01920151757", phoneLabel: "Doctor serial", url: "https://mshlbd.com/doctor/IQBZ241002125446", bookable: true
    },
    {
      id: "dcimch", type: "Private practice", name: "Dhaka Central International Medical College & Hospital",
      role: "Critical Care Medicine", address: "2/1 Ring Road, Shyamoli, Dhaka 1207",
      hoursText: "Call the hospital for hours", schedule: [],
      phone: "10651", phoneLabel: "Hotline", url: "https://dcimch.com/", bookable: true
    }
  ],
  publications: [
    {
      short: "Predicting when patients can come off the ventilator",
      title: "Evaluating Diaphragmatic Rapid Shallow Breathing Index for Predicting Weaning Outcome of Ready to Wean Mechanically Ventilated Patients: A Prospective Cohort Study in A Tertiary Care Intensive Care Unit of Bangladesh",
      summary: "A study of 32 ventilated ICU patients. An ultrasound-based diaphragm index predicted weaning outcome more accurately than the standard rapid shallow breathing index.",
      journal: "Bangladesh Critical Care Journal", year: 2026, image: "assets/research-demo.svg",
      url: "https://doi.org/10.3329/bccj.v14i1.88317"
    },
    {
      short: "Drug-resistant sepsis in the ICU",
      title: "MDR Sepsis in Critically Ill Patient: Global Trend and Specific Challenges for Bangladesh",
      summary: "A review of the global burden of multidrug-resistant sepsis and the particular challenges for Bangladesh.",
      journal: "Bangladesh Critical Care Journal", year: 2025,
      url: "https://doi.org/10.3329/bccj.v13i2.84412"
    },
    {
      short: "Deaths among neuro-medicine inpatients",
      title: "Trends of Mortality among Neuro-Medicine Inpatient admitted at a Tertiary Care Neuro Specialized Referral Hospital in Bangladesh",
      summary: "A review of 1,312 admissions from 2017 to 2022, with 244 deaths (18.6%).",
      journal: "Journal of National Institute of Neurosciences Bangladesh", year: 2025,
      url: "https://doi.org/10.3329/jninb.v10i1.76314"
    },
    {
      short: "Respiratory viruses in Dhaka",
      title: "The Distribution of Respiratory Viral Pathogens Among the Symptomatic Respiratory Tract Infection Patients From Dhaka City in the Pre-COVID-19 Pandemic Era",
      summary: "Testing of 152 samples from outpatients and ICU patients found a virus in about one in three.",
      journal: "Cureus", year: 2024,
      url: "https://doi.org/10.7759/cureus.70781"
    }
  ]
};
