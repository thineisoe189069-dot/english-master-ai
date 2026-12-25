const $ = (s) => document.querySelector(s);
const nav = $("#nav");
$("#menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

const phrases = [
  ["How are you today?", "ဒီနေ့ နေကောင်းလား။"],
  ["I would like to learn English.", "ကျွန်တော်/ကျွန်မ အင်္ဂလိပ်စာ သင်ချင်ပါတယ်။"],
  ["Could you please help me?", "ကျေးဇူးပြုပြီး ကျွန်တော့်/ကျွန်မကို ကူညီပေးနိုင်မလား။"],
  ["What does this word mean?", "ဒီစကားလုံးက ဘာအဓိပ္ပာယ်လဲ။"]
];
let phraseIndex = 0;
$("#nextPhrase").addEventListener("click", () => {
  phraseIndex = (phraseIndex + 1) % phrases.length;
  $("#phrase").textContent = phrases[phraseIndex][0];
  $(".translation").textContent = phrases[phraseIndex][1];
  $("#speechStatus").textContent = "အသံထွက်နားထောင်ရန် ခလုတ်ကို နှိပ်ပါ။";
});
$("#listenBtn").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    $("#speechStatus").textContent = "ဒီ browser မှာ အသံဖတ်စနစ် မရနိုင်ပါ။";
    return;
  }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance($("#phrase").textContent);
  utterance.lang = "en-US";
  utterance.rate = 0.85;
  speechSynthesis.speak(utterance);
  $("#speechStatus").textContent = "အသံထွက် ဖွင့်နေပါပြီ။";
});
document.querySelectorAll(".answer").forEach(btn => btn.addEventListener("click", () => {
  $("#quizFeedback").textContent = btn.classList.contains("correct") ? "မှန်ပါတယ်။ Beautiful = လှပသော 🎉" : "မမှန်သေးပါ။ ထပ်စမ်းကြည့်ပါ။";
  $("#quizFeedback").style.color = btn.classList.contains("correct") ? "#24845f" : "#b65a4b";
}));

const history = [];
function addMessage(text, who) {
  const el = document.createElement("div");
  el.className = "message " + who;
  el.textContent = text;
  $("#chatBody").appendChild(el);
  $("#chatBody").scrollTop = $("#chatBody").scrollHeight;
}
async function askTeacher(message) {
  addMessage(message, "user");
  const wait = document.createElement("div");
  wait.className = "message teacher";
  wait.textContent = "စဉ်းစားနေပါတယ်…";
  $("#chatBody").appendChild(wait);
  $("#chatBody").scrollTop = $("#chatBody").scrollHeight;
  try {
    const response = await fetch("/api/teach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history })
    });
    const data = await response.json();
    wait.remove();
    if (!response.ok) throw new Error(data.error || "တစ်ခုခု မှားယွင်းနေပါတယ်။");
    addMessage(data.answer, "teacher");
    history.push({ role: "user", parts: [{ text: message }] });
    history.push({ role: "model", parts: [{ text: data.answer }] });
  } catch (err) {
    wait.textContent = "AI Teacher: " + err.message;
  }
}
$("#chatForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = $("#chatInput");
  const message = input.value.trim();
  if (!message) return;
  input.value = "";
  askTeacher(message);
});
document.querySelectorAll(".suggestions button").forEach(btn => btn.addEventListener("click", () => askTeacher(btn.textContent)));
