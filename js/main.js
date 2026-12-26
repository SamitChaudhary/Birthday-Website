/* =========================================================
   PERSONALIZE THESE SETTINGS BEFORE SHARING THE WEBSITE
   ========================================================= */

// Replace this with your own secret password.
// IMPORTANT: This is only a casual-access gate, not real security.
const SECRET_PASSWORD = "k@li_p@rru_b@nd@ria";

// Add your 15 public photo paths below.
// Example: "assets/images/gallery/photo-01.jpg"
const GALLERY_PHOTOS = [
  "assets/images/gallery/photo-01.jpeg", 
  "assets/images/gallery/photo-02.jpg",
   "assets/images/gallery/photo-03.png",
    "assets/images/gallery/photo-04.jpeg",
     "assets/images/gallery/photo-05.jpeg",
      "assets/images/gallery/photo-06.png",
       "assets/images/gallery/photo-07.jpeg", 
       "assets/images/gallery/photo-08.jpg", 
       "assets/images/gallery/photo-09.jpeg", 
       "assets/images/gallery/photo-10.jpg", 
       "assets/images/gallery/photo-11.jpeg", 
       "assets/images/gallery/photo-12.jpg",
        "assets/images/gallery/photo-13.jpeg",
         "assets/images/gallery/photo-14.jpeg", 
         "assets/images/gallery/photo-15.jpeg"
];

// Add exactly 10 private photo paths, one per memory card.
const PRIVATE_PHOTOS = [
  "assets/images/memories/p1.jpg", 
  "assets/images/memories/p2.jpeg", 
  "assets/images/memories/p3.jpeg",
   "assets/images/memories/p4.jpeg",
    "assets/images/memories/p5.jpeg",
     "assets/images/memories/p6.jpeg", 
     "assets/images/memories/p7.jpeg",
      "assets/images/memories/p8.jpeg", 
      "assets/images/memories/p9.jpeg",
       "assets/images/memories/p10.jpeg"
];

// Personalize these memory titles and descriptions.
const PRIVATE_MEMORIES = [
  { title: "Our First Photo In public", description: "When you grapped my hand I forgot the world for a moment." },
  { title: "First date out of the city", description: "DO you remember its was your first birthday with me...." },
  { title: "Moments when we are togrther", description: "When we were together , I forget every thing." },
  { title: "Our photo together at our fair-well party of 12th grade", description: "I still remember how happy you are that day.You are so happy with me that day.And we went home together." },
  { title: "When we makes Eye-contact", description: "When i look in your eyes, i see my whole world in them.Keep smiling paglu ..You are so beautiful.." },
  { title: "When we kiss..", description: "When we kiss,i feel like you are the part of my body which i never want to deattach.." },
  { title: "Look how preety we looked together", description: "When i see our this photo , i think we are the made for each other..,i never want to leave you ever.." },
  { title: "Our crazy selfie", description: "When we are taking selfie you always make some funny expressions which makes me laugh from my heart.." },
  { title: "We on video-call", description: "When you look at me making big eyes with angry face... You look more preety as usual..." },
  { title: "Do you remember this day", description: "We spend time together just like husband and wife,and this is my best moments of life.." }
];

// Replace each message with your own words.
const SECRET_MESSAGES = [
  "You make ordinary days feel special. ❤️Your smile is one of my favourite things. Distance may separate our hands, but it can never separate our hearts. No matter where life takes us, you'll always have a special place in my heart.",
  "I don't promise that every day will be perfect, but I promise to keep choosing you, understanding you, and loving you through every season of life",
  "Among billions of people, my heart found you. And even after a thousand lifetimes, I would still look for you.",
  `My love, always remember to put yourself first when it comes to your happiness and self-respect. Never beg for attention, never lower your standards to please someone, and never allow anyone to make you question your worth. Be kind, but be wise. Trust slowly, love genuinely, and never lose yourself while trying to make others happy.

Keep chasing your dreams, keep smiling, and never forget how beautiful you are, inside and out.

You deserve happiness, respect, loyalty, and a love that makes you feel safe. I love you, Paglu. Always take care of yourself. ❤️`,
  `Sometimes my heart fights battles my lips cannot explain. My insecurities make me overthink, and my sadness makes me silent. But through every fear, one thing remains certain: I never want to lose the beautiful person my heart chose.

No matter how difficult my days get, no matter how many fears I carry, my heart will always have a reason to smile because of you. I love you, Paglu. Always and forever. ❤️`,
  `And last advice for you:---Don't think i will leave you for others because you are one and only queen of my heart and nobody can replece you ❤️❤️❤️
  always smile and be happy my love  `
];

// Replace this with your personal letter.
const LOVE_LETTER = `To My Favourite Person ❤️ 
My Dear Love,

Sometimes I wonder how you came into my life and became such an important part of it. I never knew that one person could make my ordinary days feel so special. But you did.

Since you came into my life, many little things have started making me happy. Your messages bring a smile to my face, your voice makes my day better, and even a small conversation with you can make me forget all my worries.

I know I'm not always good at expressing my feelings. Sometimes I tease you, sometimes I annoy you, and sometimes I may not understand you properly. But please remember that behind all those silly things, there is someone who truly loves you and never wants to lose you.

I don't want to be someone who is there only during your happy moments. I want to be there when you're sad, when you're tired, when things don't go as planned, and when you feel like giving up. I want to celebrate your success, support your dreams, and remind you how special you are whenever you forget it.

I don't expect you to be perfect. I love you for who you are, with your cute habits, your little anger, your smile, your silly moments, and everything that makes you YOU. I want you to feel comfortable being yourself with me, without hiding your feelings or pretending to be someone else.

On your special day, I wish you endless happiness, good health, success, and all the beautiful things you deserve. May every dream in your heart come true, and may you always have a reason to smile.

And if I could make one wish for myself, it would be to stay beside you through many more birthdays, creating beautiful memories together. I don't know what the future holds for us, but I hope we keep choosing each other, understanding each other, and growing together.

Thank you for coming into my life and making it more beautiful. Thank you for being my happiness, my favourite person, and my sweetest reason to smile.

**You are not just someone I love. You are someone I never want to stop making memories with.**

Happy Birthday, My Paglu! ❤️

Keep smiling, keep shining, and never forget how special you are to me.

**I love you today, and I hope to love you even more tomorrow.** ❤️

Forever yours,
Your Favourite Person ❤️`;

// Replace the final paragraph with your own message.
const FINAL_MESSAGE = `No matter how many birthdays come and go, I hope I get to make you smile in every one of them. You mean more to me than words can ever explain. Happy birthday, my Paglu. ❤️`;

let girlfriendName = "";
let galleryIndex = 0;
let currentScreen = "loadingScreen";
let musicEnabled = false;

const $ = (id) => document.getElementById(id);

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.remove("active");
  });
  const next = $(id);
  if (!next) return;
  next.classList.add("active");
  currentScreen = id;
  createAmbientDecorations();
}

function personalizeText() {
  document.querySelectorAll(".name-slot").forEach((element) => {
    element.textContent = girlfriendName || "my love";
  });
  $("personalGreeting").textContent = `A little birthday magic for you, ${girlfriendName}! 💗`;
  $("finalGreeting").textContent = `You are my favourite part of every day, ${girlfriendName}. ❤️`;
  $("finalMessage").textContent = FINAL_MESSAGE;
}

function startLoading() {
  let progress = 0;
  const fill = $("progressFill");
  const number = $("progressNumber");
  const interval = setInterval(() => {
    // This is a short visual intro; optional audio never blocks it.
    progress = Math.min(100, progress + Math.floor(Math.random() * 9) + 4);
    fill.style.width = `${progress}%`;
    number.textContent = progress;
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => showScreen("nameScreen"), 500);
    }
  }, 130);
}

function setImageOrPlaceholder(image, placeholder, path, altText) {
  if (!path) {
    image.removeAttribute("src");
    image.style.display = "none";
    placeholder.style.display = "flex";
    return;
  }
  image.onload = () => {
    image.style.display = "block";
    placeholder.style.display = "none";
  };
  image.onerror = () => {
    image.style.display = "none";
    placeholder.style.display = "flex";
    placeholder.textContent = "Check this photo's file path ♡";
  };
  image.alt = altText;
  image.src = path;
}

function renderGallery() {
  const path = GALLERY_PHOTOS[galleryIndex] || "";
  setImageOrPlaceholder($("galleryPhoto"), $("galleryPlaceholder"), path, `Gallery photo ${galleryIndex + 1}`);
  $("galleryCount").textContent = `${galleryIndex + 1} / ${GALLERY_PHOTOS.length}`;
  $("previousPhoto").disabled = galleryIndex === 0;
  $("previousPhoto").style.opacity = galleryIndex === 0 ? ".4" : "1";
  $("nextPhoto").disabled = galleryIndex === GALLERY_PHOTOS.length - 1;
  $("nextPhoto").style.opacity = galleryIndex === GALLERY_PHOTOS.length - 1 ? ".4" : "1";
  $("galleryContinue").classList.toggle("hidden", galleryIndex !== GALLERY_PHOTOS.length - 1);
}

function renderMemories() {
  const grid = $("memoryGrid");
  grid.innerHTML = "";
  PRIVATE_MEMORIES.forEach((memory, index) => {
    const card = document.createElement("button");
    card.className = "memory-card";
    card.type = "button";
    card.innerHTML = `<span class="heart">♡</span><strong>${index + 1}. ${escapeHTML(memory.title)}</strong><br><small>Tap to open</small>`;
    card.addEventListener("click", () => openMemory(index));
    grid.appendChild(card);
  });
}

function renderMessages() {
  const grid = $("messageGrid");
  grid.innerHTML = "";
  SECRET_MESSAGES.forEach((message, index) => {
    const button = document.createElement("button");
    button.className = "message-card";
    button.type = "button";
    button.innerHTML = `<span>💌</span>Open note ${index + 1}`;
    button.addEventListener("click", () => {
      alert(message); // Simple, accessible fallback note reveal.
    });
    grid.appendChild(button);
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function openMemory(index) {
  const memory = PRIVATE_MEMORIES[index];
  const path = PRIVATE_PHOTOS[index] || "";
  $("memoryTitle").textContent = memory.title;
  $("memoryDescription").textContent = memory.description;
  setImageOrPlaceholder($("memoryPhoto"), $("memoryPhotoPlaceholder"), path, memory.title);
  $("memoryModal").classList.remove("hidden");
}

function closeMemory() {
  $("memoryModal").classList.add("hidden");
}

function typeLetter() {
  const target = $("letterText");
  target.textContent = "";
  let index = 0;
  const timer = setInterval(() => {
    target.textContent += LOVE_LETTER.charAt(index);
    index += 1;
    if (index >= LOVE_LETTER.length) clearInterval(timer);
  }, 24);
}

function startBirthdayScene() {
  $("birthdaySpeech").textContent = "Your Loved: Happy Birthdy bebe💗🎂💐";
  $("bubuCharacter").classList.add("arrived");
  setTimeout(() => {
    $("birthdaySpeech").textContent = " Enjoy your Special Day 💗";
  }, 2600);
  setTimeout(() => {
    $("birthdayLine").classList.remove("hidden");
    $("birthdayContinue").classList.remove("hidden");
    $("birthdaySpeech").textContent = "Happy-Birthday, " + (girlfriendName || "Paglu") + "! 🎂💐❤️";
  }, 5200);
}

function toggleMusic() {
  const audio = $("backgroundMusic");
  if (!audio.querySelector("source").getAttribute("src")) {
    $("soundToggle").innerHTML = "♫ <span>Music file not added</span>";
    return;
  }
  if (musicEnabled) {
    audio.pause();
    musicEnabled = false;
    $("soundToggle").innerHTML = "♫ <span>Music off</span>";
  } else {
    audio.play().then(() => {
      musicEnabled = true;
      $("soundToggle").innerHTML = "♫ <span>Music on</span>";
    }).catch(() => {
      $("soundToggle").innerHTML = "♫ <span>Tap to play</span>";
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  startLoading();

  $("nameForm").addEventListener("submit", (event) => {
    event.preventDefault();
    girlfriendName = $("guestName").value.trim() || "Paglu";
    personalizeText();
    showScreen("birthdayScreen");
    startBirthdayScene();
  });

  $("birthdayContinue").addEventListener("click", () => showScreen("giftScreen"));
  $("giftButton").addEventListener("click", () => {
    $("giftButton").classList.add("gift-open");
    setTimeout(() => {
      galleryIndex = 0;
      renderGallery();
      showScreen("galleryScreen");
    }, 650);
  });

  $("previousPhoto").addEventListener("click", () => {
    if (galleryIndex > 0) galleryIndex -= 1;
    renderGallery();
  });
  $("nextPhoto").addEventListener("click", () => {
    if (galleryIndex < GALLERY_PHOTOS.length - 1) galleryIndex += 1;
    renderGallery();
  });
  $("galleryContinue").addEventListener("click", () => showScreen("constellationScreen"));

  $("openLetter").addEventListener("click", () => {
    $("openLetter").classList.add("open");
    $("letterPaper").classList.remove("hidden");
    $("letterContinue").classList.remove("hidden");
    typeLetter();
  });
  $("letterContinue").addEventListener("click", () => showScreen("passwordScreen"));

  $("passwordForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const entered = $("secretInput").value;
    if (entered === SECRET_PASSWORD || SECRET_PASSWORD === "YOUR_PASSWORD_HERE" && entered === "YOUR_PASSWORD_HERE") {
      $("passwordFeedback").textContent = "Unlocked! Welcome to our little world. ❤️";
      renderMemories();
      setTimeout(() => showScreen("memoriesScreen"), 650);
    } else {
      $("passwordFeedback").textContent = "Not quite, my love. Try again. 💗";
      $("secretInput").value = "";
    }
  });

  $("memoriesBack").addEventListener("click", () => showScreen("passwordScreen"));
  // Private Memories → Video Memories
$("memoriesContinue").addEventListener("click", () => {
  showScreen("videoScreen");
});

// Video Memories → Private Memories
$("videoBack").addEventListener("click", () => {
  showScreen("memoriesScreen");
});

// Video Memories → Secret Messages
$("videoContinue").addEventListener("click", () => {
  renderMessages();
  showScreen("messagesScreen");
});
  $("messagesBack").addEventListener("click", () => showScreen("memoriesScreen"));
  $("messagesContinue").addEventListener("click", () => showScreen("finalScreen"));
  $("closeMemory").addEventListener("click", closeMemory);
  $("memoryModal").addEventListener("click", (event) => {
    if (event.target === $("memoryModal")) closeMemory();
  });
  $("replayButton").addEventListener("click", () => {
    girlfriendName = "";
    galleryIndex = 0;
    $("guestName").value = "";
    $("secretInput").value = "";
    $("birthdayLine").classList.add("hidden");
    $("birthdayContinue").classList.add("hidden");
    $("letterPaper").classList.add("hidden");
    $("letterContinue").classList.add("hidden");
    $("openLetter").classList.remove("open");
    $("passwordFeedback").textContent = "";
    personalizeText();
    showScreen("nameScreen");
  });
  $("soundToggle").addEventListener("click", toggleMusic);
});
