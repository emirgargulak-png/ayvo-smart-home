async function loadLights() {
  const response = await fetch("./lights.json");

  if (!response.ok) {
    throw new Error("Die Lichtdaten konnten nicht geladen werden.");
  }

  const data = await response.json();
  renderRooms(data.rooms);
}

function renderRooms(rooms) {
  const roomsContainer = document.querySelector("#rooms");
  roomsContainer.innerHTML = "";

  rooms.forEach((room) => {
    const section = document.createElement("section");
    section.className = "room";

    const heading = document.createElement("h2");
    heading.textContent = room.name;
    section.appendChild(heading);

    room.lights.forEach((lightData) => {
      const light = document.createElement("div");
      light.className = "light";
      light.tabIndex = 0;
      light.setAttribute("role", "button");

      const title = document.createElement("h3");
      title.textContent = lightData.name;

      const status = document.createElement("p");
      status.className = "status";

      const label = document.createElement("label");
      label.className = "brightness-label";
      label.textContent = "Helligkeit: ";

      const brightness = document.createElement("span");
      label.append(brightness, "%");

      const slider = document.createElement("input");
      slider.type = "range";
      slider.min = "0";
      slider.max = "100";
      slider.setAttribute(
        "aria-label",
        `${lightData.name} Helligkeit`
      );

      let isOn = lightData.on;
      let level = lightData.brightness;

      function updateLight() {
        isOn = level > 0;
        status.textContent = isOn
          ? "Status: Eingeschaltet"
          : "Status: Ausgeschaltet";

        brightness.textContent = level;
        slider.value = level;
        light.setAttribute("aria-pressed", String(isOn));
      }

      function toggleLight() {
        if (isOn) {
          level = 0;
        } else {
          level = level > 0 ? level : 100;
        }

        updateLight();
      }

      light.addEventListener("click", (event) => {
        if (event.target !== slider) {
          toggleLight();
        }
      });

      light.addEventListener("keydown", (event) => {
        if (
          event.target === light &&
          (event.key === "Enter" || event.key === " ")
        ) {
          event.preventDefault();
          toggleLight();
        }
      });

      slider.addEventListener("input", () => {
        level = Number(slider.value);
        updateLight();
      });

      light.append(title, status, label, slider);
      section.appendChild(light);

      updateLight();
    });

    roomsContainer.appendChild(section);
  });
}

loadLights().catch((error) => {
  console.error("Fehler beim Laden der Lampen:", error);
});
