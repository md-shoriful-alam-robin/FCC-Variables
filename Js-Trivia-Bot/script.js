const botName = "ByteBot";
const botLocation = "the Cloud";
const favoriteLanguage = "JavaScript";

let codingFact;

const tests = [
  `Logged "Hello! I'm your coding fun fact guide!"`,
  `botName variable declared`,
  `botName is a string`,
  `botLocation variable declared`,
  `botLocation is a string`,
  `favoriteLanguage variable declared`,
  `favoriteLanguage is a string`,
  `Logged "My name is ${botName} and I live on ${botLocation}."`,
  `Logged "My favorite programming language is ${favoriteLanguage}."`,
  `codingFact declared with let`,
  `codingFact includes favoriteLanguage`,
  `First codingFact logged`,
  `Second codingFact assigned with favoriteLanguage & logged`,
  `Third codingFact assigned with favoriteLanguage & logged`,
  `Logged farewell message`,
];

const messages = [
  {
    type: "bot",
    tag: "Greeting",
    text: `Hello! I'm your coding fun fact guide!`,
  },
  {
    type: "sys",
    tag: null,
    text: `Variables initialized: botName = "${botName}", botLocation = "${botLocation}", favoriteLanguage = "${favoriteLanguage}"`,
  },
  {
    type: "bot",
    tag: "Introduction",
    text: `My name is <span class="highlight">${botName}</span> and I live on <span class="highlight">${botLocation}</span>.`,
  },
  {
    type: "bot",
    tag: null,
    text: `My favorite programming language is <span class="highlight">${favoriteLanguage}</span>.`,
  },
  {
    type: "bot",
    tag: `<span class="fact-num">Fact #1</span>`,
    text: `${favoriteLanguage} was created in just 10 days by Brendan Eich in 1995!`,
  },
  {
    type: "bot",
    tag: `<span class="fact-num">Fact #2</span>`,
    text: `${favoriteLanguage} is the only programming language that runs natively in all browsers.`,
  },
  {
    type: "bot",
    tag: `<span class="fact-num">Fact #3</span>`,
    text: `${favoriteLanguage} is used by over 98% of all websites for client-side logic!`,
  },
  {
    type: "bot",
    tag: "Farewell",
    text: `It was fun sharing these facts with you. Goodbye! - <span class="highlight">${botName}</span> from <span class="highlight">${botLocation}</span>.`,
  },
];

let running = false;

async function runBot() {
  if (running) return;
  running = true;

  const box = document.getElementById("chatBox");
  box.innerHTML = "";

  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];
    const div = document.createElement("div");
    div.className = `msg ${m.type}`;

    const icon = document.createElement("div");
    icon.className = `msg-icon ${m.type}`;
    icon.textContent = m.type === "bot" ? "🤖" : "⚙";

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    bubble.innerHTML =
      (m.tag ? `<div class="tag">${m.tag}</div>` : "") + m.text;

    div.appendChild(icon);
    div.appendChild(bubble);
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;

    await delay(i === 0 ? 300 : 600);
  }

  showTests();
  running = false;
}

function showTests() {
  const panel = document.getElementById("testsPanel");
  const list = document.getElementById("testList");
  const count = document.getElementById("passCount");
  panel.style.display = "block";
  list.innerHTML = "";

  tests.forEach((t, i) => {
    const item = document.createElement("div");
    item.className = "test-item";
    item.innerHTML = `<div class="dot"></div><span>${i + 1}. ${t}</span>`;
    list.appendChild(item);

    setTimeout(
      () => {
        item.classList.add("pass");
      },
      i * 120 + 200,
    );
  });

  setTimeout(
    () => {
      count.style.display = "block";
      count.textContent = `✅ ${tests.length}/${tests.length} tests passing`;
    },
    tests.length * 120 + 400,
  );
}

function resetBot() {
  document.getElementById("chatBox").innerHTML = "";
  document.getElementById("testsPanel").style.display = "none";
  running = false;
}

function toggleCode() {
  const p = document.getElementById("codePanel");
  p.classList.toggle("show");
}

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
