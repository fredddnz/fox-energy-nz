"use strict";

const backupDemo = document.querySelector("[data-backup-demo]");

if (backupDemo) {
  const streetScene = document.querySelector("[data-street-scene]");
  const scenePhotos = streetScene.querySelectorAll("[data-scene-photo]");
  const buttons = document.querySelectorAll("[data-power-mode]");
  const grid = backupDemo.querySelector("[data-grid-status]");
  const battery = backupDemo.querySelector("[data-battery-status]");
  const caption = backupDemo.querySelector("[data-power-caption]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const settings = {
    grid: {
      grid: "Available",
      battery: "Reserve",
      caption: "The street grid supplies the home. A configured system can hold energy in reserve for a power cut.",
      trace: ".flow-line span",
    },
    outage: {
      grid: "Off",
      battery: "Supplying",
      caption: "The battery supplies the circuits selected for backup, such as lights, the fridge or Wi-Fi.",
      trace: ".line-home span",
    },
  };

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const mode = button.dataset.powerMode;
      if (backupDemo.dataset.mode === mode) return;

      const state = settings[mode];
      backupDemo.dataset.mode = mode;
      streetScene.dataset.mode = mode;
      for (const control of buttons) {
        control.setAttribute("aria-pressed", String(control.dataset.powerMode === mode));
      }
      for (const photo of scenePhotos) {
        photo.setAttribute("aria-hidden", String(photo.dataset.scenePhoto !== mode));
      }
      grid.textContent = state.grid;
      battery.textContent = state.battery;
      caption.textContent = state.caption;

      for (const trace of backupDemo.querySelectorAll(".flow-line span")) {
        for (const animation of trace.getAnimations()) animation.cancel();
      }
      if (!reduceMotion.matches) {
        for (const trace of backupDemo.querySelectorAll(state.trace)) {
          trace.animate(
            [
              { transform: "translateX(-100%)", opacity: 0 },
              { opacity: 1, offset: .2 },
              { transform: "translateX(370%)", opacity: 0 },
            ],
            { duration: 710, easing: "ease-out" },
          );
        }
      }
    });
    button.disabled = false;
  }
  streetScene.querySelector("[data-scene-controls]").hidden = false;
  streetScene.querySelector("[data-scene-fallback]").hidden = true;
}

for (const form of document.querySelectorAll("[data-enquiry]")) {
  const fields = form.querySelector("fieldset");
  const editableFields = Array.from(fields.querySelectorAll("[data-sample]"));
  const result = form.parentElement.querySelector("[data-enquiry-result]");
  const summary = result.querySelector("dl");
  const summaryHeading = result.querySelector("h3");

  form.querySelector("[data-sample-button]").addEventListener("click", () => {
    for (const field of editableFields) field.value = field.dataset.sample;
    form.querySelector("[type=submit]").focus();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const rows = editableFields.map((field) => {
      const row = document.createElement("div");
      const label = document.createElement("dt");
      const value = document.createElement("dd");
      label.textContent = field.labels[0].querySelector("span").textContent;
      value.textContent = field.value;
      row.append(label, value);
      return row;
    });
    summary.replaceChildren(...rows);
    form.hidden = true;
    result.hidden = false;
    summaryHeading.focus();
  });

  result.querySelector("[data-edit-enquiry]").addEventListener("click", () => {
    form.hidden = false;
    result.hidden = true;
    summary.replaceChildren();
    editableFields[0].focus();
  });

  fields.disabled = false;
}
