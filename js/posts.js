// SAMPLE ARTICLES. Not written or reviewed by Dr. Begum.
// When a post is approved, set sample: false and add its date (e.g. "12 January 2027").
// Each section becomes a numbered card: title, text and bullet points.
window.POSTS = [
  {
    slug: "icu-guide-for-families", sample: true, date: "", tag: "For families", image: "assets/blog-icu.svg",
    title: "When someone you love is in the ICU",
    excerpt: "What the machines are for, who looks after your relative and which questions to ask.",
    intro: "An intensive care unit looks after people whose organs need close watching or support. Knowing what you are seeing can make it less frightening.",
    sections: [
      { icon: "📟", title: "The monitor watches continuously", text: "The screen beside the bed shows how the body is doing from moment to moment.", points: ["It tracks heart rate, blood pressure and oxygen level. Not every alarm means danger."] },
      { icon: "🫁", title: "A ventilator may help with breathing", text: "Some patients cannot breathe well enough on their own for a while.", points: ["The ventilator helps with or takes over breathing, and support is reduced as the patient improves."] },
      { icon: "💧", title: "Pumps give medicines precisely", text: "Several lines and pumps may be connected at once.", points: ["They deliver medicines and fluids at a controlled rate. Please do not touch the settings."] },
      { icon: "💬", title: "Ask the team clear questions", text: "Writing questions down before an update helps.", points: ["What is the main problem today? Which organs need support? What has changed since yesterday?"] },
      { icon: "🤝", title: "Look after each other", text: "A long stay is tiring for the whole family.", points: ["Choose one person to receive updates, and follow the hand-washing and visiting rules."] }
    ]
  },
  {
    slug: "sepsis-warning-signs", sample: true, date: "", tag: "Awareness", image: "assets/blog-sepsis.svg",
    title: "Sepsis: warning signs not to ignore",
    excerpt: "An infection can become an emergency quickly. Know when to go to hospital.",
    intro: "Sepsis happens when the body's response to an infection starts to damage its own organs. It needs urgent treatment.",
    sections: [
      { icon: "🧠", title: "Changes in alertness", text: "Behaviour that is new for the person matters.", points: ["Confusion, unusual sleepiness or difficulty waking need emergency care."] },
      { icon: "🫁", title: "Changes in breathing", text: "Watch how hard the person is working to breathe.", points: ["Fast or difficult breathing alongside an infection is a warning sign."] },
      { icon: "🌡️", title: "Changes in skin and body", text: "Circulation problems can show on the skin.", points: ["Cold, pale or mottled skin, fainting or feeling severely unwell should not wait."] },
      { icon: "💧", title: "Passing very little urine", text: "The kidneys can be affected early.", points: ["A clear drop in urine during an illness needs a doctor urgently."] },
      { icon: "⚠️", title: "Who is at higher risk", text: "Some people can become ill faster.", points: ["Older people, young babies, pregnant women and people with diabetes or weak immunity."] }
    ]
  },
  {
    slug: "stroke-act-fast", sample: true, date: "", tag: "Brain health", image: "assets/blog-stroke.svg",
    title: "Stroke: every minute counts",
    excerpt: "Use BE-FAST to spot a possible stroke and act at once.",
    intro: "A stroke happens when blood supply to part of the brain is blocked or a blood vessel bleeds. Some treatments work only within a few hours.",
    sections: [
      { icon: "⚖️", title: "Balance and eyes", text: "The first two letters of BE-FAST.", points: ["Sudden loss of balance, or sudden loss of vision in one or both eyes."] },
      { icon: "🙂", title: "Face and arm", text: "Compare one side of the body with the other.", points: ["One side of the face droops, or an arm or leg becomes weak."] },
      { icon: "🗣️", title: "Speech", text: "Ask the person to repeat a simple sentence.", points: ["Slurred, muddled or missing speech is a warning sign."] },
      { icon: "⏱️", title: "Time to go to hospital", text: "Do not wait to see if it passes.", points: ["Note when symptoms started and give no food, drink or medicine by mouth on the way."] }
    ]
  },
  {
    slug: "recovery-after-icu", sample: true, date: "", tag: "Recovery", image: "assets/blog-recovery.svg",
    title: "Life after intensive care",
    excerpt: "Weakness, poor sleep and low mood are common. Recovery takes time.",
    intro: "Leaving the ICU is an important step, but many people need weeks or months to feel like themselves again.",
    sections: [
      { icon: "💪", title: "Strength returns gradually", text: "Muscle weakness and tiredness are common.", points: ["Build activity up step by step, as your doctor advises."] },
      { icon: "😴", title: "Sleep and memory", text: "You may find it hard to sleep, concentrate or remember.", points: ["Keep a regular routine and tell your doctor if it does not improve."] },
      { icon: "💙", title: "Mood matters too", text: "Worry and low mood can follow a serious illness.", points: ["Talk to your family and ask for professional help when you need it."] },
      { icon: "📋", title: "Keep follow-up organised", text: "A short written record helps at every visit.", points: ["List your medicines, appointments and any change in breathing or swallowing."] }
    ]
  }
];
