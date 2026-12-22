
const messages = {
  family: {
    emoji: "👨‍👩‍👧‍👦",
    title: "Merry Christmas, My Dear Family!",
    text: `Dear Family,

Merry Christmas! ❤️

I am truly grateful to have all of you in my life. Thank you for the love, care, support, and happiness you bring every day.

May this Christmas bring our home more laughter, peace, good health, and countless blessings.

Let's continue creating beautiful memories together.

I love you all so much! ❤️`
  },

  friends: {
    emoji: "🧑‍🤝‍🧑",
    title: "Merry Christmas, My Friends!",
    text: `Dear Mga Gwapo,

Merry Christmas! 🎄

Thank you for being part of my journey and for all the fun memories, laughter, and unforgettable moments we've shared.

I am lucky to have friends like you.

May this Christmas bring you happiness, success, good health, and new opportunities.

Enjoy the holidays and always stay safe!

Sending you lots of love! ❤️`
  },

  cousin: {
    emoji: "👫",
    title: "Merry Christmas, My Dear Cousin!",
    text: `Dear Cousin,

Merry Christmas! 🎄❤️

Thank you for being part of my life and for all the wonderful memories we've shared.

I'm grateful to have a cousin like you. May this Christmas bring you happiness, good health, success, and countless blessings.

May we continue making more fun and unforgettable memories together.

Enjoy the holidays and always take care!

Merry Christmas! ❤️`
  },

  mommy: {
    title: "Merry Christmas, Mommy!",
    text: `Dear Mommy Inday,

Merry Christmas! ❤️

Thank you for everything you have done for me. Your love and endless support mean more to me than words can explain.

I may not always express how thankful I am, but please know that I appreciate every thing you do.

My wish this Christmas is for you to have good health, happiness, peace, and many more beautiful days.

I love you so much, Mommy! ❤️`
  }
};


// COUSIN INFORMATION

const cousins = [
  { name: "Bebe", initial: "B", photo: "cousins/bebe.jpg" },
  { name: "Em-em", initial: "E", photo: "cousins/emem.jpg" },
  { name: "Princess", initial: "P", photo: "cousins/princess.jpg" },
  { name: "En-en", initial: "E", photo: "cousins/inin.jpg" },
  { name: "Beji", initial: "B", photo: "cousins/beji.jpg" },
  { name: "Eya", initial: "E", photo: "cousins/iya.jpg" },
  { name: "Kadong", initial: "K", photo: "cousins/kadong.jpg" }
];


// FRIEND INFORMATION

const friends = [
  { name: "Mike", photo: "friends/mike.jpg" },
  { name: "Nash", photo: "friends/nash.jpg" },
  { name: "Thata", photo: "friends/thata.jpg" },
  { name: "Jovelyn", photo: "friends/jovelyn.jpg" }
];


// BACKGROUND CHRISTMAS MUSIC

const bgMusic = document.getElementById("bgMusic");
let musicStarted = false;

function startChristmasMusic() {
  if (!bgMusic || musicStarted) return;

  bgMusic.volume = 0.5;

  bgMusic.play()
    .then(() => {
      musicStarted = true;
      console.log("Christmas music is playing!");
    })
    .catch(error => {
      console.error("Music playback failed:", error);
    });
}


// MESSAGE NAVIGATION

let previousMessagePage = "choices";

function hideAllMessagePhotos() {
  const photoIds = [
    "messagePhoto",
    "friendsMessagePhoto",
    "cousinMessagePhoto",
    "friendMessagePhoto"
  ];

  photoIds.forEach(id => {
    const photo = document.getElementById(id);
    if (photo) photo.style.display = "none";
  });
}


function showMessage(person) {
  const selected = messages[person];

  if (!selected) return;

  previousMessagePage = "choices";

  hideAllMessagePhotos();

  document.getElementById("messageEmoji").textContent =
    selected.emoji || "❤️";

  document.getElementById("messageTitle").textContent =
    selected.title;

  document.getElementById("messageText").textContent =
    selected.text;

  if (person === "mommy") {
    const mommyPhoto = document.getElementById("messagePhoto");

    if (mommyPhoto) {
      mommyPhoto.style.display = "block";
    }
  }

  showPage("messagePage");
}


// SHOW INDIVIDUAL COUSIN MESSAGE

function showCousinMessage(index) {
  const cousin = cousins[index];

  if (!cousin) return;

  previousMessagePage = "cousinChoices";

  hideAllMessagePhotos();

  const cousinPhoto =
    document.getElementById("cousinMessagePhoto");

  if (cousinPhoto) {
    cousinPhoto.src = cousin.photo;
    cousinPhoto.alt = cousin.name;
    cousinPhoto.style.display = "block";
  }

  document.getElementById("messageEmoji").textContent = "";

  document.getElementById("messageTitle").textContent =
    `Merry Christmas, ${cousin.name}!`;

  document.getElementById("messageText").textContent =
    `Dear ${cousin.name},

Merry Christmas! 🎄❤️

Thank you for being part of my life and for all the wonderful memories we've shared.

I'm grateful to have a cousin like you. May this Christmas bring you happiness, good health, success, and countless blessings.

May we continue making more fun and unforgettable memories together.

Enjoy the holidays and always take care!

Merry Christmas! ❤️`;

  showPage("messagePage");
}


// SHOW INDIVIDUAL FRIEND MESSAGE

function showFriendMessage(index) {
  const friend = friends[index];

  if (!friend) return;

  previousMessagePage = "friendsChoices";

  hideAllMessagePhotos();

  const friendPhoto =
    document.getElementById("friendMessagePhoto");

  if (friendPhoto) {
    friendPhoto.src = friend.photo;
    friendPhoto.alt = friend.name;
    friendPhoto.style.display = "block";
  }

  document.getElementById("messageEmoji").textContent = "";

  document.getElementById("messageTitle").textContent =
    `Merry Christmas, ${friend.name}!`;

  document.getElementById("messageText").textContent =
    `Dear ${friend.name},

Merry Christmas! 🎄❤️

Thank you for being part of my journey and for all the fun memories, laughter, and unforgettable moments we've shared.

I am lucky to have a friend like you.

May this Christmas bring you happiness, success, good health, and new opportunities.

Enjoy the holidays and always stay safe!

Sending you lots of love! ❤️`;

  showPage("messagePage");
}


// HIDE COUSIN PHOTO INITIALLY

const cousinPhoto =
  document.getElementById("cousinMessagePhoto");

if (cousinPhoto) {
  cousinPhoto.style.display = "none";
}


// BACK BUTTON

function goBackFromMessage() {
  showPage(previousMessagePage);
}


// SHOW ONLY ONE PAGE

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const selectedPage =
    document.getElementById(pageId);

  if (selectedPage) {
    selectedPage.classList.add("active");

    // Christmas envelope opening animation
if (pageId === "messagePage") {
  const envelope = selectedPage.querySelector(".letter-envelope");

  if (envelope) {
    envelope.classList.remove("envelope-opening");

    // Restart animation
    void envelope.offsetWidth;

    envelope.classList.add("envelope-opening");
  }
}
  }

  // Navigation visibility
  const navbar =
    document.getElementById("mainNavbar");

  if (navbar) {
    if (pageId === "home") {
      navbar.classList.remove("show-navbar");
    } else {
      navbar.classList.add("show-navbar");
    }
  }

  // Start music on selection pages
  if (
    pageId === "choices" ||
    pageId === "cousinChoices" ||
    pageId === "friendsChoices"
  ) {
    startChristmasMusic();
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// NAVIGATION TO RECIPIENT CARDS

function openRecipientCard(cardId) {
  showPage("choices");

  setTimeout(() => {
    const card =
      document.getElementById(cardId);

    if (card) {
      card.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  }, 200);
}


// CHRISTMAS GIFT

const giftButton =
  document.getElementById("giftButton");

const surprise =
  document.getElementById("surprise");

if (giftButton && surprise) {
  giftButton.addEventListener("click", () => {
    const isHidden =
      surprise.classList.contains("hidden");

    surprise.classList.toggle("hidden");

    giftButton.textContent =
      isHidden ? "💝" : "🎁";
  });
}


// FALLING SNOW

const snowContainer =
  document.getElementById("snow");

function createSnowflake() {
  if (!snowContainer) return;

  const snowflake =
    document.createElement("div");

  snowflake.className = "snowflake";

  snowflake.textContent =
    Math.random() > 0.5 ? "❄" : "❅";

  snowflake.style.left =
    Math.random() * 100 + "vw";

  snowflake.style.fontSize =
    (Math.random() * 15 + 12) + "px";

  const duration =
    Math.random() * 5 + 5;

  snowflake.style.animationDuration =
    duration + "s";

  snowContainer.appendChild(snowflake);

  setTimeout(() => {
    snowflake.remove();
  }, duration * 1000);
}

if (
  snowContainer &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  setInterval(createSnowflake, 180);
}
