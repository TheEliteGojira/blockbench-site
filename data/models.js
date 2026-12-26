/* Gallery + lightbox data. One object per model.
   thumb  : render PNG in assets/renders/  (optional; falls back to a text placeholder)
   glb    : exported .glb in assets/models/ (Embed Textures ON, keep <2MB)
   tag    : category label — also drives the gallery filter chips (shown when 2+ tags)
   orient : optional model-viewer "roll pitch yaw" to fix a model's facing, e.g.
            "0deg 0deg 180deg" turns it 180° so its front faces the camera.
            (The Mecha/Character/Creature pieces below are already baked to face
            forward, so they need no orient.) */
window.MODELS = [
  { name: "Uwovacht",        tag: "Entity",    thumb: "assets/renders/uwovacht.png",       glb: "assets/models/uwovacht.glb", orient: "0deg 0deg 180deg" },
  { name: "Vanguard Frame",  tag: "Mecha",     thumb: "assets/renders/vanguard-frame.png",  glb: "assets/models/vanguard-frame.glb" },
  { name: "Siege Frame",     tag: "Mecha",     thumb: "assets/renders/siege-frame.png",     glb: "assets/models/siege-frame.glb" },
  { name: "Crimson Duelist", tag: "Mecha",     thumb: "assets/renders/crimson-duelist.png", glb: "assets/models/crimson-duelist.glb" },
  { name: "Orbital Loader",  tag: "Mecha",     thumb: "assets/renders/orbital-loader.png",  glb: "assets/models/orbital-loader.glb" },
  { name: "Verdant Gunship", tag: "Mecha",     thumb: "assets/renders/verdant-gunship.png", glb: "assets/models/verdant-gunship.glb" },
  { name: "Iron Knight",     tag: "Character", thumb: "assets/renders/iron-knight.png",     glb: "assets/models/iron-knight.glb" },
  { name: "Wanderer",        tag: "Character", thumb: "assets/renders/wanderer.png",        glb: "assets/models/wanderer.glb" },
  { name: "Snowkin",         tag: "Character", thumb: "assets/renders/snowkin.png",         glb: "assets/models/snowkin.glb" },
  { name: "Stone Golem",     tag: "Creature",  thumb: "assets/renders/stone-golem.png",     glb: "assets/models/stone-golem.glb" }
];
