const rooms = [
  {
    name: "Wohnzimmer",
    lights: ["Deckenlicht", "Stehlampe"]
  },
  {
    name: "Küche",
    lights: ["Arbeitsplattenlicht"]
  },
  {
    name: "Schlafzimmer",
    lights: ["Nachttischlicht"]
  }
];

const roomsContainer = document.querySelector("#rooms");

rooms.forEach((room) => {
  const section = document.createElement("section");
  section.className = "room";

  const heading = document.createElement("h2");
  heading.textContent = room.name;
  section.appendChild(heading);

  room.lights.forEach((lightName) => {
    const light = document.createElement("div");
    light.className = "light";

    const title = document.createElement("h3");
    title.textContent = lightName;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Einschalten";
    button.setAttribute("aria-pressed", "false");

    const status = document.createElement("p");
    status.className = "status";
    status.textContent = "Status: Ausgeschaltet";

    const label = document.createElement("label");
    label.className = "brightness-label";
    label.textContent = "Helligkeit: ";

    const brightness = document.createElement("span");
    brightness.textContent = "100";
    label.appendChild(brightness);
    label.append("%");

    const slider = document.createElement("input");
    slider.type = "range";
    slider.min = "0";
    slider.max = "100";
    slider.value = "100";
    slider.setAttribute("aria-label", `${lightName} Helligkeit`);

    let isOn = false;

    button.addEventListener("click", () => {
      isOn = !isOn;
      button.textContent = isOn ? "Ausschalten" : "Einschalten";
      button.setAttribute("aria-pressed", String(isOn));
      status.textContent = isOn
        ? "Status: Eingeschaltet"
        : "Status: Ausgeschaltet";
    });

    slider.addEventListener("input", () => {
      brightness.textContent = slider.value;
    });

    light.append(title, button, status, label, slider);
    section.appendChild(light);
  });

  roomsContainer.appendChild(section);
});
