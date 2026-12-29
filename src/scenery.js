// Local +Z faces the visitor. Bake fixed props into one mesh per place.
const villageScenes = new Map();
const residentActors = new Map();
const residentHomes = new Map();

function drawVillage(time, playerX, playerZ, places, progress) {
  drawStreetSigns();
  // Actors have their own scene graph. Hiding a workplace never hides a walker.
  for (const resident of residentsNow()) {
    const { index, home, x, z, yaw, person } = resident;
    let actor = residentActors.get(index);
    const distance = Math.hypot(x - playerX, z - playerZ);
    if (distance < 76) {
      if (!actor) {
        actor = createVillageScene({ id: "resident", name: person, index, x, z, yaw });
        residentActors.set(index, actor);
      }
      actor.root.visible = true;
      actor.root.position.set(x, F6(x, z), z);
      actor.root.rotation.y = yaw;
      for (const update of actor.motion) update(time + index * 1.15, false, 0, resident);
    } else if (actor) actor.root.visible = false;
    let door = residentHomes.get(index);
    if (Math.hypot(home.x - playerX, home.z - playerZ) < 98) {
      if (!door) {
        door = createVillageScene({ ...home, id: "home", name: person, index });
        residentHomes.set(index, door);
      }
      door.root.visible = true;
      for (const update of door.motion) update(time);
    } else if (door) door.root.visible = false;
  }
  for (const place of places) {
    let scene = villageScenes.get(place.id);
    const distance = Math.hypot(place.x - playerX, place.z - playerZ);
    if (distance > 105) {
      if (scene) scene.root.visible = false;
      continue;
    }
    if (!scene) {
      scene = createVillageScene(place);
      villageScenes.set(place.id, scene);
    }
    scene.root.visible = true;
    if (distance < 45 || scene.stage !== progress.stage || scene.chairs !== progress.chairs) {
      for (const move of scene.motion) move(time, progress.stage >= 5, progress.chairs || 0);
      scene.stage = progress.stage;
      scene.chairs = progress.chairs;
    }
  }
}

function createVillageScene({ id, name, x, z, yaw = 0, index }) {
  const base = F6(x, z);
  const root = ce(Me, x, base, z, yaw);
  const props = ce(root);
  const motion = [];
  const wood = 0x88502b,
    honey = 0xd49854,
    cream = 0xffedc2,
    iron = 0x38464b;
  const teal = 0x197873,
    red = 0xc64036,
    gold = 0xfeba35,
    navy = 0x264669;
  const sides = [-1, 1];
  const cos = Math.cos(yaw),
    sin = Math.sin(yaw);
  const floor = (u, v) => F6(x + cos * u + sin * v, z + cos * v - sin * u) - base;
  const anchor = (u, v, angle = 0) => ce(props, u, floor(u, v), v, angle);
  // Use fixed rotations so scenery never consumes the farm's random sequence.
  const oval = (group, color, u, y, v, w, h = w, d = w, tilt = 0) =>
    C5(group, hv, color, u, y, v, w, h, d, 0, 0, tilt);

  function sign(background) {
    const depth = -1.1;
    for (const side of sides) {
      const u = side * 1.54,
        bottom = floor(u, depth) - 0.22;
      S(props, wood, u, (2.78 + bottom) / 2, depth, 0.12, 2.78 - bottom, 0.12);
      S(props, honey, u, 2.79, depth, 0.17, 0.06, 0.17);
    }
    S(props, wood, 0, 2.43, depth, 3.35, 0.58, 0.14);
    S(props, honey, 0, 2.74, depth, 3.46, 0.07, 0.24);
    const label = vA(
      root,
      0,
      2.43,
      depth + 0.075,
      3.25,
      0.49,
      [name.toLocaleUpperCase("tr-TR")],
      background,
    );
    const back = label.clone();
    back.rotation.y = Math.PI;
    back.position.z = depth - 0.075;
    root.add(back);
  }

  function villager(u, v, turn, style, shirt, scarf, dancer = false) {
    const standing = floor(u, v);
    const person = ce(root, u, standing, v, turn);
    const skin = style === "fisher" ? 0xc78557 : 0xe7ab79;
    const hair = style === "elder" || style === "fisher" ? 0xd9d7ca : 0x59392a;
    const wrapped = style === "elder" || style === "grower";
    const limbs = [],
      legs = ce(person),
      body = ce(person, 0, 0.7);
    for (const side of sides) {
      const hip = ce(person, side * 0.128, 0.7, 0);
      H(hip, navy, 0, -0.31, 0, 0.101, 0.66, 0.122);
      oval(hip, 0x51382a, 0, -0.62, 0.05, 0.127, 0.09, 0.181);
      limbs.push(At(hip));
    }
    if (wrapped) {
      H(legs, navy, 0, 0.46, 0, 0.346, 0.62, 0.239);
      H(legs, scarf, 0, 0.21, 0, 0.342, 0.04, 0.337);
    }
    H(body, shirt, 0, 0.227, 0, 0.288, 0.56, 0.263);
    H(body, scarf, 0, 0.48, 0, 0.255, 0.074, 0.18);
    if (style === "host" || wrapped) {
      S(body, cream, 0, 0.08, 0.263, 0.33, 0.62, 0.046);
      S(body, scarf, 0, -0.14, 0.289, 0.31, 0.052, 0.014);
      S(body, honey, 0, 0.08, 0.29, 0.155, 0.108, 0.018);
    } else {
      for (let i = 0; i < 3; i++) oval(body, cream, 0, 0.06 + i * 0.13, 0.285, 0.021);
    }
    oval(body, skin, 0, 0.774, 0.024, 0.292, 0.33, 0.296);
    oval(body, skin, 0, 0.73, 0.305, 0.056, 0.054, 0.066);
    for (const side of sides) {
      oval(body, skin, side * 0.282, 0.775, 0, 0.062, 0.085, 0.064);
      oval(body, 0x30262a, side * 0.112, 0.795, 0.291, 0.028, 0.042, 0.028);
      oval(body, 0xffffff, side * 0.112 + 0.009, 0.81, 0.314, 0.009);
      oval(body, hair, side * 0.116, 0.876, 0.272, 0.068, 0.018, 0.023, side * 0.1);
      if (!wrapped) oval(body, hair, side * 0.062, 0.677, 0.304, 0.084, 0.032, 0.032, -side * 0.2);
      if (wrapped) oval(body, scarf, side * 0.264, 0.772, -0.06, 0.093, 0.287, 0.241);
      st(body, 0x863f36, [0, 0.617, 0.273], [side * 0.061, 0.639, 0.27], 0.012);
    }
    if (wrapped) {
      oval(body, scarf, 0, 0.896, -0.084, 0.356, 0.271, 0.351);
      oval(body, scarf, 0, 0.973, 0.101, 0.314, 0.179, 0.238);
      for (let i = -2; i <= 2; i++) oval(body, cream, i * 0.103, 1.005, 0.337 - 0.016 * i * i, 0.028);
    } else {
      oval(body, hair, 0, 0.946, -0.064, 0.317, 0.203, 0.297);
      if (style === "fisher") {
        H(body, scarf, 0, 1.044, 0, 0.304, 0.215, 0.19);
        H(body, scarf, 0, 0.955, 0, 0.373, 0.057, 0.348);
        H(body, navy, 0, 1, 0, 0.293, 0.04, 0.277);
      }
    }
    const arm = ce(body, -0.303, 0.433, 0);
    const sleeve = (group) => {
      H(group, shirt, 0, -0.168, 0, 0.092, 0.395, 0.098);
      H(group, scarf, 0, -0.352, 0, 0.098, 0.052);
      oval(group, skin, 0, -0.452, 0, 0.089, 0.129, 0.1);
    };
    sleeve(arm);
    arm.rotation.x = -0.23;
    const other = ce(body, 0.303, 0.433, 0);
    sleeve(other);
    other.rotation.z = dancer ? 1.63 : 0.08;
    arm.removeFromParent();
    other.removeFromParent();
    At(arm);
    At(other);
    At(legs);
    At(body);
    body.add(arm, other);
    person.scale.setScalar(style === "elder" ? 0.9 : 0.97);
    person.visible = !dancer;
    const tea = dancer ? null : ce(other, 0, -0.54, 0);
    if (tea) {
      H(tea, cream, 0, 0, 0, 0.103, 0.011);
      H(tea, 0xa43919, 0, 0.049, 0, 0.058, 0.083, 0.033);
      H(tea, 0x912b11, 0, 0.126, 0, 0.033, 0.073, 0.053);
      H(tea, cream, 0, 0.166, 0, 0.055, 0.009);
      At(tea);
    }
    motion.push((time, wedding, chairs, resident) => {
      if (dancer && !wedding) {
        person.visible = false;
        return;
      }
      person.visible = true;
      const beat = Math.sin(time * 5 + u);
      body.position.y = 0.7 + (dancer ? beat * 0.044 : Math.sin(time * 2 + u) * 0.012);
      body.rotation.y = Math.sin(time * 1.18 + u) * 0.097;
      body.rotation.z = dancer ? beat * 0.109 : 0;
      const wave = Math.max(0, Math.sin(time * 0.89 + u)) ** 3;
      arm.rotation.z = dancer ? -1.66 : -0.12 - wave * (2.23 + 0.29 * Math.sin(time * 10));
      if (!resident) return;
      const walking = resident.walking,
        talking = resident.phase === "coffee";
      const stride = walking ? Math.sin(time * 7.5) : 0;
      limbs[0].rotation.x = stride * 0.48;
      limbs[1].rotation.x = -stride * 0.48;
      legs.rotation.x = stride * 0.09;
      tea.visible = talking;
      if (walking) {
        body.position.y = 0.7 + Math.abs(stride) * 0.036;
        body.rotation.y = stride * 0.127;
        arm.rotation.z = -0.08;
      }
      arm.rotation.x = walking ? -stride * 0.52 : talking ? -0.75 - beat * 0.28 : -0.23;
      other.rotation.x = talking ? -1.43 - wave * 0.58 : stride * 0.52;
      if (talking) {
        arm.rotation.z = -0.27 - 0.25 * wave;
        body.rotation.y = 0.25 * Math.sin(time * 1.6);
        other.rotation.z = -0.18;
        tea.quaternion.copy(other.quaternion).invert();
      } else other.rotation.z = 0.08;
    });
  }

  function seat(u, v, turn, back = false, parent = props) {
    const frame = ce(parent, u, floor(u, v), v, turn);
    const color = back ? cream : honey;
    for (const a of sides)
      for (const b of sides) S(frame, color, a * 0.171, 0.198, b * 0.17, 0.052, 0.49, 0.052);
    S(frame, color, 0, 0.459, 0, 0.442, 0.065, 0.441);
    if (!back) return;
    for (const a of sides) S(frame, color, a * 0.177, 0.671, -0.192, 0.06, 0.445, 0.057);
    S(frame, color, 0, 0.823, -0.193, 0.427, 0.164, 0.055);
    S(frame, red, 0, 0.766, -0.193, 0.442, 0.06, 0.069);
  }

  function garden() {
    sign("#306642");
    for (const side of sides) {
      for (let row = 0; row < 2; row++) {
        const u = side * (0.92 + row * 1.07);
        const bed = anchor(u, -0.14);
        S(bed, 0x673a23, 0, -0.035, 0, 0.869, 0.314, 1.91);
        for (const end of sides) {
          S(bed, honey, end * 0.449, 0.031, 0, 0.046, 0.246, 1.98);
          S(bed, honey, 0, 0.031, end * 0.96, 0.926, 0.246, 0.051);
          H(bed, wood, 0, 0.538, end * 0.831, 0.025, 1.08);
        }
        for (const h of [0.44, 0.9]) S(bed, cream, 0, h, 0, 0.012, 0.012, 1.66);
        for (let i = -2; i <= 2; i++) {
          const v = i * 0.328,
            top = 0.917 + Math.sin(i + u) * 0.112;
          H(bed, 0x417536, 0, top / 2, v, 0.022, top);
          for (let j = 0; j < 5; j++) {
            const dir = j % 2 ? 1 : -1;
            oval(
              bed,
              j % 2 ? 0x498335 : 0x75a833,
              dir * 0.133,
              top * (0.26 + j * 0.172),
              v,
              0.193,
              0.082,
              0.129,
              dir * 0.391,
            );
          }
          oval(bed, 0x94c53d, 0.143, top - 0.264, v + 0.127, 0.041, 0.158, 0.049, 0.311);
          oval(bed, 0xfff8ed, -0.085, top, v, 0.055);
        }
      }
    }
  }

  function coffee() {
    sign("#8d362b");
    const table = anchor(2.35, 0.22, -0.14);
    H(table, iron, 0, 0.387, 0, 0.076, 0.748);
    H(table, iron, 0, 0.041, 0, 0.317, 0.082, 0.201);
    S(table, wood, 0, 0.763, 0, 1.03, 0.084, 0.932);
    S(table, teal, 0, 0.81, 0, 0.97, 0.021, 0.87);
    for (const side of sides) {
      S(table, honey, 0, 0.861, side * 0.322, 0.66, 0.081, 0.054);
      for (let i = -5; i <= 5; i++) {
        S(table, cream, i * 0.051, 0.907, side * 0.282, 0.046, 0.081, 0.022);
        oval(table, i % 2 ? navy : red, i * 0.051, 0.92, side * 0.282 + 0.013, 0.01);
      }
      const u = 0.358 * side;
      H(table, cream, u, 0.832, 0, 0.087, 0.017);
      H(table, 0x8e2711, u, 0.876, 0, 0.054, 0.072, 0.031);
      H(table, 0x9e3615, u, 0.942, 0, 0.031, 0.065, 0.049);
      H(table, cream, u, 0.977, 0, 0.05, 0.007);
    }
    seat(2.27, 1.123, 0.194);
    seat(3.13, 0.056, -0.43);
    const board = anchor(-2.19, -0.18);
    for (const side of sides) S(board, honey, side * 0.379, 0.55, 0, 0.062, 1.23, 0.071);
    S(board, honey, 0, 0.762, 0, 0.869, 0.699, 0.11);
    vA(root, -2.19, floor(-2.19, -0.18) + 0.762, -0.12, 0.81, 0.643, ["ÇAY", "KAHVE", "OKEY"], "#23413d");
  }

  function figs() {
    sign("#883e57");
    const tree = anchor(-3.1, -2.1);
    H(tree, wood, 0, 0.958, 0, 0.202, 2.36, 0.122);
    for (let i = 0; i < 7; i++) {
      const u = Math.sin(i * 2.4),
        v = Math.cos(i * 2.4);
      const h = 2.3 + 0.24 * (i % 3);
      st(tree, wood, [0, 1.24, 0], [u, h, v], 0.078);
      oval(tree, i % 2 ? 0x598834 : 0x7c9f40, u, h + 0.81, v, 1.03, 0.916, 1.007);
      for (let k = 0; k < 3; k++)
        oval(tree, 0x733158, u + k * 0.28, h - 0.13, v + 0.461, 0.068, 0.098, 0.077);
    }
    const cauldron = anchor(-0.864, 0.244);
    H(cauldron, iron, 0, 0.163, 0, 0.341, 0.433, 0.26);
    H(cauldron, 0xb85a29, 0, 0.542, 0, 0.261, 0.352, 0.447);
    H(cauldron, honey, 0, 0.722, 0, 0.468, 0.044);
    H(cauldron, 0x952d3d, 0, 0.746, 0, 0.417, 0.012);
    for (const side of sides) S(cauldron, iron, side * 0.434, 0.663, 0, 0.23, 0.052, 0.102);
    st(cauldron, wood, [0.11, 0.75, 0], [0.35, 1.192, 0.195], 0.032);
    const stand = anchor(1.123, 0);
    S(stand, wood, 0, 0.257, 0, 0.951, 0.636, 0.477);
    S(stand, cream, 0, 0.58, 0, 0.986, 0.049, 0.52);
    for (let i = -1; i <= 1; i++) {
      H(stand, 0x8c2f43, i * 0.254, 0.754, 0, 0.109, 0.31);
      H(stand, cream, i * 0.254, 0.749, 0, 0.111, 0.128);
      H(stand, red, i * 0.254, 0.91, 0, 0.117, 0.052);
    }
    for (let i = 0; i < 3; i++) {
      const puff = oval(root, cream, -0.864, 0, 0.224, 0.061);
      puff.castShadow = false;
      motion.push((time) => {
        const age = (time * 0.6 + i / 3) % 1;
        puff.position.x = -0.9 + Math.sin(time * 2 + i) * 0.095;
        puff.position.y = cauldron.position.y + 0.75 + age * 0.726;
        puff.scale.setScalar(Math.sin(age * Math.PI) * 0.052);
      });
    }
  }

  function square() {
    sign("#9a342d");
    const rows = [ce(root), ce(root), ce(root)];
    for (const side of sides) {
      for (let i = 0; i < 5; i++) {
        const angle = i * 0.423;
        seat(
          side * (2.627 * Math.cos(angle) + 0.66),
          0.671 - 2.861 * Math.sin(angle),
          side * (angle - Math.PI / 2),
          true,
          rows[Math.floor(i / 2)],
        );
      }
      villager(
        side * 1.318,
        0.253,
        -side * 0.421,
        side < 0 ? "grower" : "guest",
        side < 0 ? red : teal,
        gold,
        true,
      );
      S(props, wood, side * 3.42, 1.5, -0.779, 0.09, 4.38, 0.09);
    }
    rows.forEach((row, index) => {
      At(row);
      motion.push((time, wedding, chairs) => {
        row.visible = wedding || chairs > index;
      });
    });
    const bulbs = ce(root);
    const colors = [red, gold, teal, cream, 0x447ab5];
    const cable = (i) => [i * 0.38, 3.012 + 0.008 * i * i, -0.779];
    for (let i = -9; i <= 9; i++) {
      const [u, h, v] = cable(i);
      if (i < 9) st(props, iron, [u, h, v], cable(i + 1), 0.012);
      if (i % 2) {
        const pennant = H(props, colors[(i + 9) % 5], u, h - 0.227, v, 0.002, 0.463, 0.236, 4);
        pennant.scale.z *= 0.11;
      } else {
        H(props, iron, u, h - 0.05, v, 0.043, 0.11);
        oval(bulbs, 0xffda80, u, h - 0.149, v, 0.079);
      }
    }
    At(bulbs, false);
    const glow = new Ie.MeshBasicMaterial({ color: 0xffd885 });
    bulbs.children[0].material = glow;
    motion.push((time, wedding) => {
      glow.color.setHex(wedding && Math.sin(time * 3) > 0 ? 0xfffce7 : 0xffd885);
    });
  }

  function shore() {
    sign("#1d5573");
    const net = anchor(-1.32, -0.253, 0.21);
    for (const side of sides) H(net, wood, side * 0.714, 0.624, 0, 0.041, 1.755);
    const point = (i, j) => [i * 0.117, 1.19 + i * i * 0.006 - j * 0.128, Math.sin(j * 0.339) * 0.132];
    for (let i = -6; i <= 6; i++) {
      oval(net, i % 2 ? cream : red, ...point(i, 0), 0.051, 0.069, 0.054);
      for (let j = 1; j <= 8; j++) {
        if (i > -6) st(net, 0x517878, point(i - 1, j - 1), point(i, j), 0.009, 4);
        if (i < 6) st(net, 0x517878, point(i + 1, j - 1), point(i, j), 0.009, 4);
      }
    }
    const crate = anchor(0.997, 0.21, -0.29);
    S(crate, 0x20689a, 0, 0.146, 0, 0.976, 0.39, 0.663);
    for (const end of sides) {
      S(crate, 0x3b89b9, end * 0.47, 0.392, 0, 0.055, 0.196, 0.71);
      S(crate, 0x3b89b9, 0, 0.392, end * 0.329, 0.958, 0.196, 0.055);
    }
    for (let i = -1; i <= 1; i++) {
      const fish = ce(crate, 0, 0.444, i * 0.198, i % 2 ? Math.PI : 0);
      oval(fish, 0xcbe3e6, 0.047, 0, 0, 0.321, 0.092, 0.096);
      oval(fish, 0x51849a, 0.047, 0.051, 0, 0.292, 0.053, 0.078);
      oval(fish, iron, 0.271, 0.054, 0.037, 0.017);
      H(fish, teal, -0.285, 0, 0, 0.113, 0.201, 0.012, 3, 0, -Math.PI / 2);
    }
    const basket = anchor(1.805, -0.372);
    H(basket, honey, 0, 0.284, 0, 0.25, 0.645, 0.39);
    H(basket, 0x694329, 0, 0.608, 0, 0.356, 0.01);
    for (let i = 0; i < 6; i++) H(basket, wood, 0, i * 0.101 + 0.086, 0, 0.29 + i * 0.022, 0.024);
  }

  function resident() {
    const wardrobe = [
      ["grower", teal, 0xb53e4e],
      ["host", navy, red],
      ["elder", 0xa94849, 0x71458e],
      ["fisher", 0x356796, gold],
      ["guest", 0x843342, cream],
    ];
    villager(0, 0, 0, ...wardrobe[index]);
  }

  function lantern(u, v, height) {
    const post = anchor(u, v);
    H(post, iron, 0, height / 2 - 0.12, 0, 0.043, height + 0.26);
    H(post, iron, 0, 0.155, 0, 0.119, 0.44, 0.079);
    H(post, iron, 0, height, 0, 0.134, 0.078, 0.176);
    H(post, iron, 0, height + 0.42, 0, 0.221, 0.129, 0.041, 8);
    oval(post, honey, 0, height + 0.51, 0, 0.049);
    for (const side of sides)
      st(post, iron, [side * 0.115, height, 0], [side * 0.167, height + 0.38, 0], 0.013);
    const light = new Ie.MeshBasicMaterial({ color: 0xffe3a7 });
    const globe = H(root, light, u, floor(u, v) + height + 0.194, v, 0.113, 0.34, 0.162, 8);
    globe.castShadow = false;
    motion.push((t) => light.color.setRGB(1, 0.77 + 0.045 * Math.sin(t * 2.15 + u), 0.39));
  }

  function planter(u, v) {
    const pot = anchor(u, v);
    H(pot, 0xac5033, 0, 0.174, 0, 0.21, 0.45, 0.304);
    H(pot, 0xe48956, 0, 0.397, 0, 0.335, 0.075);
    H(pot, 0x5f4029, 0, 0.44, 0, 0.294, 0.027);
    for (let j = 0; j < 7; j++) {
      const a = j * 2.4,
        dx = 0.251 * Math.cos(a),
        dz = 0.241 * Math.sin(a);
      const height = 0.68 + 0.158 * Math.sin(a + u);
      st(pot, 0x458237, [0, 0.437, 0], [dx, height, dz], 0.017);
      oval(pot, j % 2 ? 0x729f34 : 0x428343, dx, 0.551, dz, 0.128, 0.072, 0.071, a);
      oval(pot, [red, gold, cream, 0xe55984][j % 4], dx, height, dz, 0.097, 0.067, 0.086);
      oval(pot, gold, dx, height + 0.059, dz, 0.036);
    }
  }

  function home() {
    lantern(-1.04, -0.18, 1.98);
    planter(1.12, -0.16);
    planter(1.64, -0.39);
    const post = anchor(-1.04, -0.18);
    S(post, honey, 0, 1.433, 0.05, 1.045, 0.442, 0.096);
    vA(
      root,
      -1.04,
      floor(-1.04, -0.18) + 1.433,
      -0.073,
      0.985,
      0.387,
      [name.toLocaleUpperCase("tr-TR")],
      ["#23694c", "#824038", "#823359", "#235576", "#754534"][index],
    );
    for (const side of sides) {
      S(props, wood, side * 1.7, floor(side * 1.7, -0.6) + 0.197, -0.6, 1.29, 0.096, 0.107);
      for (let i = 0; i < 6; i++) {
        const u = side * (1.12 + i * 0.22);
        S(props, cream, u, floor(u, -0.6) + 0.25, -0.609, 0.136, 0.691, 0.069);
      }
    }
  }

  function courtyard() {
    for (const side of sides) {
      lantern(side * 3.72, 1.17, 2.71);
      planter(side * 3.18, 1.52);
      planter(side * 3.88, 0.63);
    }
    for (let j = -4; j < 6; j++) {
      for (let i = -5; i < 6; i++) {
        const u = i * 0.682 + (j % 2) * 0.318,
          v = j * 0.574;
        S(
          props,
          [0xe2c69d, 0xd1b491, 0xd8bc99][(i + j + 12) % 3],
          u,
          floor(u, v) - 0.091,
          v,
          0.669,
          0.231,
          0.563,
        );
      }
    }
  }

  ({ garden, coffee, fig: figs, square, shore, resident, home })[id]();
  if (id === "coffee" || id === "square") courtyard();
  At(props);
  return { root, motion };
}
