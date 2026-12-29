const STORAGE_KEY = "ayvo-light-settings";

async function loadLights() {
  const response = await fetch("./lights.json");

  if (!response.ok) {
    throw new Error("Lichtdaten konnten nicht geladen werden.");
  }

  const data = await response.json();

  let savedLights = {};

  try {
    savedLights = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "{}"
    );
  } catch (error) {
    console.error("Fehler beim Lesen der Speicherung:", error);
  }

  renderRooms(data.rooms, savedLights);
}

function renderRooms(rooms, savedLights) {
  const roomsContainer = document.querySelector("#rooms");
  roomsContainer.innerHTML = "";

  rooms.forEach((room) => {
    const section = document.createElement("section");
    section.className = "room";

    const heading = document.createElement("h2");
    heading.textContent = room.name;
    section.appendChild(heading);

    const roomLights = [];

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

      const storageId = `${room.name}::${lightData.name}`;
      const saved = savedLights[storageId];

      let level = saved
        ? Number(saved.brightness)
        : Number(lightData.brightness);

      if (!Number.isFinite(level)) {
        level = 0;
      }

      level = Math.max(0, Math.min(100, level));

      let isOn = saved
        ? saved.on === true && level > 0
        : lightData.on === true && level > 0;

      if (!isOn) {
        level = 0;
      }

      function saveLight() {
        savedLights[storageId] = {
          on: isOn,
          brightness: level
        };

        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(savedLights)
          );
        } catch (error) {
          console.error("Fehler beim Speichern:", error);
        }
      }

      function updateLight() {
        status.textContent = isOn
          ? "Status: Eingeschaltet"
          : "Status: Ausgeschaltet";

        brightness.textContent = level;
        slider.value = level;

        light.setAttribute("aria-pressed", String(isOn));

        saveLight();
      }

      function toggleLight() {
        if (isOn) {
          isOn = false;
          level = 0;
        } else {
          isOn = true;
          level = 100;
        }

        updateLight();
      }

      function turnOff() {
        isOn = false;
        level = 0;
        updateLight();
      }

      roomLights.push(turnOff);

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
        isOn = level > 0;
        updateLight();
      });

      light.append(title, status, label, slider);
      section.appendChild(light);

      updateLight();
    });

    const allOffButton = document.createElement("button");
    allOffButton.textContent = "Alle aus";
    allOffButton.addEventListener("click", () => {
      roomLights.forEach((turnOffLight) => turnOffLight());
    });

    section.appendChild(allOffButton);
    roomsContainer.appendChild(section);
  });
}

loadLights().catch((error) => {
  console.error("Fehler beim Laden:", error);
});
