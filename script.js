const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
    }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const orbitCard = document.querySelector(".collab-card");

window.addEventListener("pointermove", (event) => {
  if (!orbitCard) return;

  const { innerWidth, innerHeight } = window;
  const rotateY = ((event.clientX / innerWidth) - 0.5) * 10;
  const rotateX = ((event.clientY / innerHeight) - 0.5) * -10;

  orbitCard.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

document.body.addEventListener("pointerleave", () => {
  if (orbitCard) {
    orbitCard.style.transform = "";
  }
});
