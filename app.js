"use strict";
const GH = "https://github.com/nivethjunnithan/";
const projects = [
  [
    "Business Admin Application",
    "Web",
    "web",
    "React client and Java/Spring Boot REST API connecting customers and small businesses in arts and recreation.",
    "business-admin-application",
  ],
  [
    "ClassApp",
    "Mobile",
    "mobile",
    "A Flutter student app for attendance, timetables, marks and assignments.",
    "ClassApp",
  ],
  [
    "Flutter + Flask Login",
    "Mobile",
    "mobile",
    "A Flutter client and Python/Flask backend with login and registration flows.",
    "Flutter-flask-login",
  ],
  [
    "Custom Hooks in React",
    "Web",
    "web",
    "Examples of reusable React hooks for component state and side effects.",
    "custom-hooks-react",
  ],
  [
    "Android Kernel · MSM8953",
    "Systems",
    "systems",
    "Android kernel work for Xiaomi devices based on Qualcomm’s Snapdragon 625 platform. C, Linux.",
    "android_kernel_xiaomi_msm8953",
  ],
  [
    "Bike Demand Forecasting",
    "Coursework",
    "coursework ai",
    "Graduate coursework exploring a time-series forecasting workflow with daily bike rental data.",
    "#experience",
  ],
  [
    "Field Robotics with ROS 2",
    "Coursework",
    "coursework systems",
    "Practical work with ROS 2 Jazzy, including teleoperation and mapping exercises.",
    "#experience",
  ],
  [
    "Spotify React Web Client",
    "Web",
    "web",
    "A React web client inspired by Spotify.",
    "spotify-react-web-client",
  ],
  [
    "Spotify UI Clone",
    "Web",
    "web",
    "A front-end exercise recreating the Spotify interface with HTML and CSS.",
    "spotify-clone",
  ],
  [
    "Spring Boot Sandbox",
    "Web",
    "web",
    "A Java repository for experimenting with Spring Boot.",
    "spring-boot",
  ],
  [
    "Array Functions",
    "Web",
    "web",
    "JavaScript exercises on array manipulation.",
    "array-functions",
  ],
  [
    "Machine Learning Specialization",
    "Coursework",
    "coursework ai",
    "Notebook work accompanying University of Washington machine-learning coursework.",
    "coursera-university-of-washington",
  ],
  [
    "Compiler Design Lab",
    "Coursework",
    "coursework systems",
    "Python coursework repository for compiler design lab exercises.",
    "cdlab",
  ],
  [
    "AI II Exercises",
    "Coursework · Fork",
    "coursework ai",
    "Fork of the HSWT Digital Farming AI II exercise repository.",
    "AI2-exercise-tasks",
  ],
  [
    "Wander Nest",
    "Web · Fork",
    "web",
    "Fork of a travel website from Hacktoberfest 2024.",
    "Wander-nest",
  ],
  [
    "Portfolio · Previous Edition",
    "Web",
    "web",
    "The earlier portfolio that informed this redesign.",
    "https://github.com/nivethjunnithan/nivethjunnithan.github.io/tree/0eb7f1ece3a85a521787d8e82a237371343ad16f",
  ],
];
const list = document.querySelector("#project-list");
if (list) {
  const count = document.querySelector("#results");
  const field = document.querySelector("#project-search");
  const buttons = [...document.querySelectorAll("[data-filter]")];
  let active = "all";
  document.querySelector(".archive-tools").hidden = false;
  count.hidden = false;
  const draw = () => {
    const query = field.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const picked = projects.filter(
      (p) =>
        (active === "all" || p[2].split(" ").includes(active)) &&
        query.every((q) => p.join(" ").toLowerCase().includes(q)),
    );
    const frag = document.createDocumentFragment();
    for (const [title, kind, , description, route] of picked) {
      const card = document.createElement("article");
      card.className = "project-card";
      const tag = document.createElement("p");
      tag.className = "eyebrow";
      tag.textContent = kind;
      const heading = document.createElement("h3");
      const a = document.createElement("a");
      a.textContent = title;
      a.href =
        route.startsWith("#") || route.startsWith("https://")
          ? route
          : GH + route;
      heading.append(a);
      const d = document.createElement("p");
      d.textContent = description;
      card.append(tag, heading, d);
      frag.append(card);
    }
    if (!picked.length) {
      const message = document.createElement("p");
      message.className = "empty";
      message.textContent =
        "No matching projects. Try another search or choose All.";
      frag.append(message);
    }
    list.replaceChildren(frag);
    count.textContent =
      picked.length + " " + (picked.length === 1 ? "project" : "projects");
  };
  for (const button of buttons)
    button.addEventListener("click", () => {
      active = button.dataset.filter;
      for (const b of buttons)
        b.setAttribute("aria-pressed", String(b === button));
      draw();
    });
  field.addEventListener("input", draw);
  draw();
  const tabs = [...document.querySelectorAll("[data-region]")];
  document.querySelector(".map-buttons").hidden = false;
  for (const tab of tabs)
    tab.addEventListener("click", () => {
      for (const t of tabs) {
        const active = t === tab;
        t.setAttribute("aria-pressed", String(active));
        document.getElementById(t.dataset.region).hidden = !active;
      }
    });
}
document
  .querySelector("#print-resume")
  ?.addEventListener("click", () => window.print());
const cvControls = document.querySelector(".cv-controls");
if (cvControls) {
  const buttons = [...cvControls.querySelectorAll("button")];
  const box = document.querySelector("#cv-box"),
    mask = document.querySelector("#cv-mask"),
    status = document.querySelector("#cv-layer-status");
  const messages = {
    original: "Original photo shown with no overlays.",
    box: "Two bounding boxes shown, one for each animal.",
    mask: "Two distinct segmentation masks and bounding boxes shown.",
  };
  cvControls.hidden = false;
  for (const button of buttons)
    button.addEventListener("click", () => {
      const active = button.dataset.cvLayer;
      for (const c of buttons)
        c.setAttribute("aria-pressed", String(c === button));
      box.hidden = active === "original";
      mask.hidden = active !== "mask";
      status.textContent = messages[active];
    });
}
const nexoButtons = [...document.querySelectorAll("[data-nexo-view]")];
if (nexoButtons.length) {
  nexoButtons[0].parentElement.hidden = false;
  for (const button of nexoButtons)
    button.addEventListener("click", () => {
      for (const choice of nexoButtons) {
        choice.setAttribute("aria-pressed", String(choice === button));
        document.getElementById(choice.getAttribute("aria-controls")).hidden =
          choice !== button;
      }
    });
}
const snakeDemo = document.querySelector(".snake-demo");
if (snakeDemo) {
  const pieces = snakeDemo.querySelector(".snake-pieces"),
    start = snakeDemo.querySelector(".snake-start");
  const controls = snakeDemo.querySelector(".snake-controls"),
    status = snakeDemo.querySelector("#snake-status");
  const points = snakeDemo.querySelector("#snake-score");
  const cols = 10,
    rows = 6,
    unit = 17,
    dirs = { Up: [0, -1], Down: [0, 1], Left: [-1, 0], Right: [1, 0] };
  let snake,
    food,
    direction,
    next,
    turnQueued,
    timer = null,
    state,
    score;
  const same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1];
  function shape(tag, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }
  function draw() {
    const items = snake.map(([x, y], i) =>
      shape("rect", {
        x: x * unit + 2,
        y: y * unit + 2,
        width: 13,
        height: 13,
        rx: 3,
        class: i ? "snake-body" : "snake-front",
      }),
    );
    if (food)
      items.push(
        shape("circle", {
          cx: (food[0] + 0.5) * unit,
          cy: (food[1] + 0.5) * unit,
          r: 6,
          class: "snake-food",
        }),
      );
    pieces.replaceChildren(...items);
    points.textContent = String(score);
  }
  function fresh() {
    snake = [
      [3, 3],
      [2, 3],
      [1, 3],
    ];
    food = [7, 3];
    direction = dirs.Right;
    next = direction;
    turnQueued = false;
    score = 0;
    state = "ready";
    draw();
  }
  function stop(mode, message) {
    if (timer !== null) clearInterval(timer);
    timer = null;
    state = mode;
    start.textContent = mode === "paused" ? "Resume" : "Play again";
    status.textContent = message;
  }
  function foodSpot() {
    const free = [];
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++)
        if (!snake.some((p) => same(p, [x, y]))) free.push([x, y]);
    return free.length ? free[Math.floor(Math.random() * free.length)] : null;
  }
  function tick() {
    direction = next;
    turnQueued = false;
    const [x, y] = snake[0],
      p = [x + direction[0], y + direction[1]],
      eat = same(p, food);
    if (
      p[0] < 0 ||
      p[0] >= cols ||
      p[1] < 0 ||
      p[1] >= rows ||
      (eat ? snake : snake.slice(0, -1)).some((c) => same(c, p))
    ) {
      stop("over", "Game over · Score " + score);
      return;
    }
    snake.unshift(p);
    if (eat) {
      score++;
      food = foodSpot();
    } else snake.pop();
    draw();
    if (!food) stop("over", "Board cleared!");
  }
  function steer(key) {
    const d = dirs[key];
    if (
      state !== "running" ||
      !d ||
      turnQueued ||
      same(d, direction) ||
      (d[0] === -direction[0] && d[1] === -direction[1])
    )
      return;
    next = d;
    turnQueued = true;
  }
  start.addEventListener("click", () => {
    if (state === "running") {
      stop("paused", "Paused.");
      return;
    }
    if (state !== "paused") fresh();
    state = "running";
    start.textContent = "Pause";
    status.textContent = "Use arrow keys or tap the controls.";
    timer = setInterval(tick, 290);
  });
  for (const b of controls.querySelectorAll("button"))
    b.addEventListener("click", () => steer(b.dataset.snakeDir));
  snakeDemo.addEventListener("keydown", (event) => {
    if (
      state === "running" &&
      event.key.startsWith("Arrow") &&
      dirs[event.key.slice(5)]
    ) {
      event.preventDefault();
      steer(event.key.slice(5));
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state === "running") stop("paused", "Paused.");
  });
  fresh();
  start.hidden = false;
  controls.hidden = false;
}
