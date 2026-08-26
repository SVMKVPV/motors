const state = {
  service: "General service",
  timing: "As soon as possible",
};

document.querySelectorAll("[data-choice-group]").forEach((group) => {
  group.addEventListener("click", (event) => {
    const button = event.target.closest(".choice");
    if (!button) return;

    group.querySelectorAll(".choice").forEach((item) => {
      item.classList.remove("active");
      item.textContent = item.dataset.value;
    });

    button.classList.add("active");
    button.textContent = `✓ ${button.dataset.value}`;
    state[group.dataset.choiceGroup] = button.dataset.value;
  });
});

const form = document.querySelector("#service-form");
const successState = document.querySelector("#success-state");
const summary = document.querySelector("#request-summary");
const resetButton = document.querySelector("#reset-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  summary.textContent = `${state.service} · ${state.timing}`;
  form.hidden = true;
  successState.hidden = false;
  successState.focus?.();
});

resetButton.addEventListener("click", () => {
  form.reset();
  state.service = "General service";
  state.timing = "As soon as possible";

  document.querySelectorAll("[data-choice-group]").forEach((group) => {
    group.querySelectorAll(".choice").forEach((button, index) => {
      button.classList.toggle("active", index === 0);
      button.textContent = `${index === 0 ? "✓ " : ""}${button.dataset.value}`;
    });
  });

  successState.hidden = true;
  form.hidden = false;
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
