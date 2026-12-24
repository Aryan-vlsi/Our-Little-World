
/* ===================================
   OUR LITTLE WORLD ♡
   Personalise your website here
=================================== */

const HER_NAME = "Shailly";
const YOUR_NAME = "Aryan";
const NICKNAME = "sweetheart";
const ANNIVERSARY_DATE = "25 September 2026";

/* ===================================
   PHOTO COLLECTIONS

   Put your images in the assets folder.
   Filenames must match exactly.
=================================== */

const memories = {

  meet: [
    {
      file: "meet-01.jpg",
      caption: "Where it all began ♡"
    },
    {
      file: "meet-02.jpg",
      caption: "Our little on-screen memories"
    }
  ],

  diwali: [
    {
      file: "diwali-01.jpg",
      caption: "The Diwali mela chapter (Chal aaja mujhe chhed tu, jaise mei kehta hu chheda crow!!)" 
    },
    {
      file: "diwali-02.jpg",
      caption: "One of my favourite days"
    },
    {
      file: "diwali-03.jpg",
      caption: "OMG, kya ye kissi hai 😍"
    },
    {
      file: "diwali-04.jpg",
      caption: "A little selfie under the tree"
    },
    {
      file: "diwali-05.jpg",
      caption: "The silly candid"
    },
    {
      file: "diwali-06.jpg",
      caption: "Memory saved forever"
    }
  ],

  metro: [
    {
      file: "metro-01.jpg",
      caption: "Metro memories"
    },
    {
      file: "metro-02.jpg",
      caption: "Just us"
    },
    {
      file: "metro-03.jpg",
      caption: "Yaar caption ideas khatam 💔"
    }
  ],

  birthday: [
    {
      file: "birthday-cake.jpg",
      caption: "The sweetest birthday cake"
    },
    {
      file: "birthday-gift.jpg",
      caption: "A gift from my favourite person"
    }
  ],

  silly: [
    "birthday-silly-01.jpg",
    "birthday-silly-02.jpg",
    "birthday-silly-03.jpg",
    "birthday-silly-04.jpg",
    "birthday-silly-05.jpg",
    "birthday-silly-06.jpg",
    "birthday-silly-07.jpg"
  ],

  romantic: [
    {
      file: "softlaunch-kiss.jpg",
      caption: "A moment just for us ♡ (NI NO THARKII!!!)"
    },
    {
      file: "softlaunch-hand.jpg",
      caption: "A little mark, a big memory"
    }
  ]

};


/* ===================================
   CREATE PHOTO CARDS
=================================== */

function createPhotoCard(file, caption, index = 0) {

  const figure = document.createElement("figure");

  figure.className = "photo-card";

  const tilt = index % 2 === 0 ? "-2deg" : "2deg";

  figure.style.setProperty("--tilt", tilt);

  const img = document.createElement("img");

  img.src = `assets/${file}`;
  img.alt = caption;
  img.loading = "lazy";

  img.onerror = function () {
    this.style.opacity = "0.25";
    this.alt = `Please add ${file} to the assets folder`;
  };

  const figcaption = document.createElement("figcaption");

  figcaption.textContent = caption;

  figure.appendChild(img);
  figure.appendChild(figcaption);

  return figure;

}


/* ===================================
   LOAD GALLERIES
=================================== */

function loadGallery(containerId, photos) {

  const gallery = document.getElementById(containerId);

  photos.forEach((photo, index) => {

    gallery.appendChild(
      createPhotoCard(photo.file, photo.caption, index)
    );

  });

}

loadGallery("meetGallery", memories.meet);

loadGallery("diwaliGallery", memories.diwali);

loadGallery("metroGallery", memories.metro);

loadGallery("birthdayFeature", memories.birthday);

loadGallery(
  "sillyGallery",
  memories.silly.map((file, index) => ({
    file,
    caption: [
      "Dentist visit 😬",
      "Certified goofballs",
      "Very serious people",
      "Awwww cute",
      "Closest we got to our photo-booth",
      "Nashedi sa dikhra hu",
      "One more for the album"
    ][index]
  }))
);

loadGallery("romanticGallery", memories.romantic);


/* ===================================
   PERSONALISE TEXT
=================================== */

document.querySelector(".intro h2").innerHTML =
  `Dear <span>${HER_NAME},</span>`;

document.querySelector(".intro-details strong").textContent =
  ANNIVERSARY_DATE;

document.querySelector(".ending > p:not(.eyebrow)").textContent =
  `Happy 3 months, ${NICKNAME} ♡`;


/* ===================================
   SMOOTH OPENING BUTTON
=================================== */

document.getElementById("startButton").addEventListener("click", () => {

  document.getElementById("story").scrollIntoView({
    behavior: "smooth"
  });

});


/* ===================================
   SCROLL REVEAL ANIMATIONS
=================================== */

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(section => {

  observer.observe(section);

});


/* ===================================
   PHOTO ENLARGEMENT
=================================== */

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

document.addEventListener("click", (event) => {

  if (event.target.matches(".photo-card img")) {

    if (!event.target.naturalWidth) return;

    lightboxImage.src = event.target.src;

    lightbox.classList.add("open");

  }

});


function closeLightbox() {

  lightbox.classList.remove("open");

}

document.getElementById("closeLightbox")
  .addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {

  if (event.target === lightbox) {
    closeLightbox();
  }

});

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeLightbox();
  }

});


/* ===================================
   INTERACTIVE HEART SURPRISE
=================================== */

document.getElementById("heartButton")
  .addEventListener("click", () => {

    const colours = [
      "#ef5363",
      "#ffb6c9",
      "#6289ed",
      "#ffda67"
    ];

    const symbols = ["♥", "♡", "✿", "✦"];

    for (let i = 0; i < 30; i++) {

      const heart = document.createElement("div");

      heart.className = "floating-heart";

      heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

      heart.style.color =
        colours[Math.floor(Math.random() * colours.length)];

      heart.style.left =
        Math.random() * 100 + "vw";

      heart.style.bottom =
        Math.random() * 15 + "vh";

      heart.style.animationDuration =
        (1.5 + Math.random() * 1.5) + "s";

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 3000);

    }

    document.getElementById("heartMessage").textContent =
      "A little extra love, just for you, sweetheart! ♡";

  });


/* ===================================
   CONSOLE EASTER EGG
=================================== */

console.log(
  "%cMade with love by Aryan ♡",
  "color:#ef5363;font-size:20px;font-weight:bold;"
);

