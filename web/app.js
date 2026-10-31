(function(){
"use strict";

/* ---------- Furniture catalog (meters; front faces +z at rotation 0) ---------- */
const CATALOG = {
  bed_double:   {label:"Double bed",     w:1.6,  d:2.1,  h:0.95, color:"#7d8fa3"},
  bed_single:   {label:"Single bed",     w:1.0,  d:2.0,  h:0.95, color:"#7d8fa3"},
  nightstand:   {label:"Nightstand",     w:0.55, d:0.45, h:0.55, color:"#a9825a"},
  desk:         {label:"Desk",           w:1.2,  d:0.6,  h:0.75, color:"#b8926a"},
  office_chair: {label:"Desk chair",     w:0.6,  d:0.6,  h:1.05, color:"#3b3f47"},
  sofa:         {label:"Sofa",           w:2.0,  d:0.9,  h:0.85, color:"#6f7f8f"},
  armchair:     {label:"Armchair",       w:0.82, d:0.99, h:1.02, color:"#8a6f5a"},
  coffee_table: {label:"Coffee table",   w:1.2,  d:0.6,  h:0.39, color:"#9a7553"},
  tv_stand:     {label:"TV stand + TV",  w:1.6,  d:0.36, h:1.24,  color:"#2e2f33"},
  wardrobe:     {label:"Wardrobe",       w:1.2,  d:0.6,  h:2.0,  color:"#ece8e1"},
  bookshelf:    {label:"Cube shelf",     w:1.08, d:0.37, h:1.56,  color:"#a9825a"},
  bookcase:     {label:"Bookcase",       w:0.8,  d:0.3,  h:1.9,  color:"#b8926a"},
  dresser:      {label:"Dresser",        w:1.0,  d:0.45, h:0.8,  color:"#ece8e1"},
  dining_table: {label:"Dining table",   w:1.4,  d:0.8,  h:0.75, color:"#a9825a"},
  dining_chair: {label:"Dining chair",   w:0.43, d:0.58, h:0.97,  color:"#a9825a"},
  rug:          {label:"Rug",            w:2.0,  d:1.4,  h:0.02, color:"#b5a28c", resizable:true},
  plant:        {label:"Plant",          w:0.7,  d:0.66, h:0.84,  color:"#4f7a4a"},
  floor_lamp:   {label:"Floor lamp",     w:0.35, d:0.35, h:1.65, color:"#e8dcc0"},
  beanbag:      {label:"Beanbag",        w:0.8,  d:0.8,  h:0.6,  color:"#c46a4a"},
  wall_tv:      {label:"Wall TV",        w:1.24, d:0.08, h:0.72, color:"#2b2d31", wall:true},
  // kitchen
  kitchen_counter:{label:"Kitchen counter", w:1.2,  d:0.6,  h:0.9,  color:"#e9e5dd", resizable:true},
  sink_counter: {label:"Sink counter",     w:1.0,  d:0.6,  h:0.9,  color:"#e9e5dd", resizable:true},
  cooktop_counter:{label:"Cooktop counter", w:0.8, d:0.6,  h:0.9,  color:"#e9e5dd", resizable:true},
  fridge:       {label:"Fridge",           w:0.6,  d:0.68, h:1.8,  color:"#d9dcdf"},
  microwave_cart:{label:"Microwave on a cart", w:0.6, d:0.4, h:1.15, color:"#3b3f47"},
  kitchen_island:{label:"Kitchen island",  w:1.2,  d:0.7,  h:0.9,  color:"#e9e5dd", resizable:true},
  bar_stool:    {label:"Bar stool",        w:0.49, d:0.48, h:0.75, color:"#5a3c28"},
  steel_shelf:  {label:"Open steel shelf", w:0.59, d:0.5,  h:2.14, color:"#2b2d31"},
  drawer_shelf: {label:"Shelf with drawers", w:1.14, d:0.49, h:1.88, color:"#a9825a"},
  // bathroom
  toilet:       {label:"Toilet",           w:0.4,  d:0.7,  h:0.78, color:"#f4f4f2"},
  vanity:       {label:"Washbasin with vanity", w:0.6, d:0.46, h:0.82, color:"#f4f4f2"},
  shower:       {label:"Shower booth",     w:0.9,  d:0.9,  h:2.0,  color:"#cfd8dc"},
  bathtub:      {label:"Bathtub",          w:1.5,  d:0.75, h:0.56, color:"#f4f4f2"},
  washer:       {label:"Washing machine",  w:0.6,  d:0.6,  h:0.85, color:"#f2f2f0"},
  towel_rack:   {label:"Towel rack",       w:0.6,  d:0.1,  h:0.4,  color:"#d9cbb5", wall:true},
  mirror_cabinet:{label:"Mirror cabinet",  w:0.6,  d:0.15, h:0.7,  color:"#f3f3f1", wall:true}
};
// Room types: each one lists the pieces that belong in it first
const ROOM_KINDS = ["bedroom","living","kitchen","bathroom","dining","study","oneroom"];
const KIND_ITEMS = {
  bedroom: ["bed_double","bed_single","nightstand","wardrobe","dresser","desk","office_chair","bookcase","bookshelf","rug","plant","floor_lamp","wall_tv","beanbag"],
  living: ["sofa","armchair","coffee_table","tv_stand","wall_tv","rug","bookcase","bookshelf","drawer_shelf","plant","floor_lamp","beanbag"],
  kitchen: ["kitchen_counter","sink_counter","cooktop_counter","fridge","microwave_cart","kitchen_island","bar_stool","steel_shelf","dining_table","dining_chair","plant"],
  bathroom: ["toilet","vanity","shower","bathtub","washer","towel_rack","mirror_cabinet","steel_shelf","plant"],
  dining: ["dining_table","dining_chair","kitchen_island","bar_stool","drawer_shelf","steel_shelf","rug","plant","floor_lamp"],
  study: ["desk","office_chair","bookcase","bookshelf","drawer_shelf","steel_shelf","armchair","floor_lamp","plant","rug"],
  oneroom: ["bed_single","bed_double","desk","office_chair","wardrobe","kitchen_counter","sink_counter","cooktop_counter","fridge","microwave_cart","washer","dining_table","bar_stool","tv_stand","wall_tv","rug","plant"]
};
// a typical size for a new room of each type (width, length)
const KIND_SIZE = {kitchen:[2.4, 3.0], bathroom:[2.0, 2.4], dining:[3.0, 3.4], oneroom:[3.4, 5.0]};
const roomKind = () => ROOM_KINDS.includes(state.room.kind) ? state.room.kind : "bedroom";
// a bathroom gets a small high window on the side; a kitchen a window above the counter
function kindOpenings(kind, room){
  if(kind === "bathroom") return [{kind:"window", wall:"left", pos:room.l*0.6, w:0.6, h:0.5, sill:1.5}, {kind:"door", wall:"front", pos:0.5, w:0.8, swing:"right"}];
  if(kind === "kitchen") return [{kind:"window", wall:"back", pos:1.15, w:0.9, h:0.9, sill:1.15}, {kind:"door", wall:"front", pos:0.55, w:0.9, swing:"right"}];
  return null;
}
const ALIASES = {bed:"bed_double",double_bed:"bed_double",single_bed:"bed_single",chair:"office_chair",desk_chair:"office_chair",gaming_chair:"office_chair",
  tv:"tv_stand",television:"tv_stand",lamp:"floor_lamp",table:"dining_table",shelf:"bookshelf",bookcase:"bookshelf",closet:"wardrobe",couch:"sofa",
  side_table:"nightstand",bedside_table:"nightstand",carpet:"rug",bean_bag:"beanbag",wall_mounted_tv:"wall_tv",mounted_tv:"wall_tv",tv_wall:"wall_tv",wall_television:"wall_tv"};
const FLOORS = ["wood_light","wood_dark","concrete","carpet"];
const SWATCHES = ["#ece8e1","#c9b8a3","#a9825a","#6e4b33","#7d8fa3","#4f6d8a","#6f8f6a","#c46a4a","#d9a441","#3b3f47"];
/* Doors and windows: each sits on a wall at a distance "pos" (its centre) from that wall's start.
   Back and front walls run along x from the left wall; left and right walls run along z from the back wall. */
const WALLS4 = ["back","front","left","right"], DOOR_H = 2.05, MAX_WINDOWS = 4, MAX_DOORS = 2;
const wallLen = (wall, room) => (wall === "left" || wall === "right") ? room.l : room.w;
function defaultOpenings(room){
  return [{id:"o1", kind:"window", wall:"back", pos:room.w/2, w:Math.round(Math.min(1.6, room.w*0.45)*100)/100, h:Math.round(Math.min(1.3, room.h-1.1)*100)/100, sill:0.9},
          {id:"o2", kind:"door", wall:"front", pos:0.95, w:0.9, swing:"right"}];
}
function cleanOpenings(list, room){
  if(!Array.isArray(list) || !list.length) return defaultOpenings(room);
  const out = []; let n = 0, wins = 0, doors = 0;
  for(const raw of list){
    if(!raw || !["window","door"].includes(raw.kind) || !WALLS4.includes(raw.wall)) continue;
    const door = raw.kind === "door";
    if(door ? doors >= MAX_DOORS : wins >= MAX_WINDOWS) continue;
    const len = wallLen(raw.wall, room);
    const w = clamp(+raw.w || (door ? 0.9 : 1.2), door ? 0.7 : 0.4, Math.max(0.4, Math.min(door ? 1.2 : 3, len - 0.2)));
    const o = {id:"o" + (++n), kind:raw.kind, wall:raw.wall, w:Math.round(w*100)/100};
    o.pos = Math.round(clamp(Number.isFinite(+raw.pos) ? +raw.pos : len/2, w/2 + 0.05, len - w/2 - 0.05)*100)/100;
    if(door){ o.swing = raw.swing === "left" ? "left" : "right"; doors++; }
    else {
      o.h = Math.round(clamp(+raw.h || 1.2, 0.3, room.h - 0.4)*100)/100;
      o.sill = Math.round(clamp(Number.isFinite(+raw.sill) ? +raw.sill : 0.9, 0.1, room.h - o.h - 0.1)*100)/100;
      wins++;
    }
    out.push(o);
  }
  if(!doors) out.push(defaultOpenings(room)[1]);
  out.forEach((o, i) => o.id = "o" + (i + 1));
  return out;
}
const openings = () => state.room.openings || [];
// Spans and zones in room coordinates (metres)
function openingY(o){ return o.kind === "door" ? [0, Math.min(DOOR_H, state.room.h - 0.15)] : [o.sill, o.sill + o.h]; }
function openingZone(o, depth){
  const W = state.room.w, L = state.room.l, a = o.pos - o.w/2, b = o.pos + o.w/2;
  if(o.wall === "back") return zoneBox(a, b, 0, depth);
  if(o.wall === "front") return zoneBox(a, b, L - depth, L);
  if(o.wall === "left") return zoneBox(0, depth, a, b);
  return zoneBox(W - depth, W, a, b);
}
function openingInward(o, d){
  const W = state.room.w, L = state.room.l;
  return o.wall === "back" ? [o.pos, d] : o.wall === "front" ? [o.pos, L - d] : o.wall === "left" ? [d, o.pos] : [W - d, o.pos];
}
// Each floor type has its own shades; the first listed with "def" is used until one is chosen
const FLOOR_SHADES = {
  wood_light:[["natural","#c9a77c"],["honey","#d6a668"],["ash","#d9cbb3"],["whitewash","#e6ddcd"]],
  wood_dark:[["walnut","#6e4b33"],["espresso","#4a3325"],["chestnut","#80492c"],["smoked","#5d5249"]],
  concrete:[["light","#d3d2cd"],["mid","#bab9b4"],["dark","#7e7d79"]],
  carpet:[["oatmeal","#cdbfa8"],["warmgrey","#a69d92"],["charcoal","#4b4a4f"],["sage","#8fa08a"],["navy","#3d4b67"],["dustypink","#c9a3a0"]]
};
const FLOOR_DEFAULT = {wood_light:"#c9a77c", wood_dark:"#6e4b33", concrete:"#bab9b4", carpet:"#a69d92"};
const floorColorOf = room => isHex(room.floorColor) ? room.floorColor : FLOOR_DEFAULT[room.floor];
const SWATCH_NAMES = ["Linen white","Sand","Oak","Walnut","Slate blue","Denim","Sage","Terracotta","Mustard","Charcoal"];

/* ---------- Shop (sample products and prices for the demo, in won) ---------- */
const PRODUCTS = {
  bed_double:   {name:"Linden double bed with mattress", price:459000},
  bed_single:   {name:"Linden single bed with mattress", price:299000},
  nightstand:   {name:"Oak side table",               price:69000},
  desk:         {name:"Oak study desk, 120 cm",          price:189000},
  office_chair: {name:"Ergo mesh desk chair",            price:159000},
  sofa:         {name:"Haven 3-seat sofa",               price:790000},
  armchair:     {name:"Walnut lounge armchair",                  price:329000},
  coffee_table: {name:"Two-tone oak coffee table",            price:129000},
  tv_stand:     {name:"Slatted media console with 55-inch TV",   price:899000},
  wardrobe:     {name:"Tall two-door wardrobe",          price:349000},
  bookshelf:    {name:"Oak cube shelf with bins",             price:119000},
  bookcase:     {name:"Oak bookcase, 80 cm",             price:159000},
  dresser:      {name:"Three-drawer dresser",            price:239000},
  dining_table: {name:"Oak dining table, 140 cm",        price:349000},
  dining_chair: {name:"Upholstered dining chair",            price:79000},
  rug:          {name:"Woven wool rug",                  price:149000},
  plant:        {name:"Potted arrowhead plant",          price:49000},
  floor_lamp:   {name:"Linen floor lamp",                price:89000},
  beanbag:      {name:"Corduroy beanbag",                price:99000},
  wall_tv:      {name:"55-inch wall-mounted TV with bracket", price:690000},
  kitchen_counter:{name:"Kitchen counter with cabinets, 120 cm", price:390000},
  sink_counter: {name:"Sink counter with tap, 100 cm",  price:450000},
  cooktop_counter:{name:"Counter with 2-burner induction cooktop", price:420000},
  fridge:       {name:"Two-door fridge, 320 L",          price:690000},
  microwave_cart:{name:"Microwave with a steel kitchen cart", price:189000},
  kitchen_island:{name:"Kitchen island with storage, 120 cm", price:490000},
  bar_stool:    {name:"Round wooden bar stool",          price:89000},
  steel_shelf:  {name:"Steel frame open shelf",          price:79000},
  drawer_shelf: {name:"Open shelf with four drawers",    price:259000},
  toilet:       {name:"One-piece toilet",                price:290000},
  vanity:       {name:"Washbasin with vanity cabinet",   price:260000},
  shower:       {name:"Glass shower booth, 90 cm",       price:590000},
  bathtub:      {name:"Acrylic bathtub, 150 cm",         price:490000},
  washer:       {name:"9 kg front-loading washer",       price:549000},
  towel_rack:   {name:"Chrome towel rack",               price:29000},
  mirror_cabinet:{name:"Mirror cabinet",                 price:89000}
};
const FREE_DELIVERY = 500000, DELIVERY_FEE = 30000;

/* ---------- State ---------- */
let uid = 1;
let viewer = false; // looking at someone's shared room: nothing can be changed or saved
// the measuring ruler (top view); declared here because the drawing loop starts before the rest of the page is set up
let viewMode = "3d", rulerOn = false, rulerColors = null, rulerColorsAt = 0, rulerCv = null;
const state = {room:{w:3.6,l:4.2,h:2.5,wall:"#dfe5dc",floor:"wood_light"}, items:[], name:"", tips:[], budget:0};
let selectedId = null;
const history = [];

const $ = id => document.getElementById(id);
const clamp = (v,a,b) => Math.min(b, Math.max(a, v));
const round = (v,s=0.05) => Math.round(v/s)*s;
const isHex = c => typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c);

function footprint(it){
  const c = CATALOG[it.type];
  const w = (c.resizable || it.owned) && it.w ? it.w : c.w, d = (c.resizable || it.owned) && it.d ? it.d : c.d;
  const r = it.rot*Math.PI/180;
  return {w, d, hx:(Math.abs(w*Math.cos(r))+Math.abs(d*Math.sin(r)))/2, hz:(Math.abs(w*Math.sin(r))+Math.abs(d*Math.cos(r)))/2};
}
// Wall pieces hang flat on the nearest wall, facing into the room
const WALL_MOUNT_Y = 1.2;
function snapToWall(it){
  const W = state.room.w, L = state.room.l, d = CATALOG[it.type].d;
  const dist = [[it.z, 0], [L - it.z, 180], [it.x, 90], [W - it.x, 270]];
  const [, rot] = dist.reduce((a, b) => b[0] < a[0] ? b : a);
  it.rot = rot;
  if(rot === 0) it.z = d/2; else if(rot === 180) it.z = L - d/2;
  else if(rot === 90) it.x = d/2; else it.x = W - d/2;
}
function clampItem(it){
  if(CATALOG[it.type] && CATALOG[it.type].wall) snapToWall(it);
  const {hx,hz} = footprint(it), W = state.room.w, L = state.room.l;
  it.x = hx*2 >= W ? W/2 : clamp(it.x, hx, W-hx);
  it.z = hz*2 >= L ? L/2 : clamp(it.z, hz, L-hz);
}
function normItem(raw){
  if(!raw || typeof raw !== "object") return null;
  let type = String(raw.type||"").toLowerCase().trim().replace(/[\s-]+/g,"_");
  type = CATALOG[type] ? type : ALIASES[type];
  if(!type) return null;
  const c = CATALOG[type];
  const it = {id:"i"+(uid++), type,
    x: Number.isFinite(+raw.x) ? +raw.x : state.room.w/2,
    z: Number.isFinite(+raw.z) ? +raw.z : state.room.l/2,
    rot: Number.isFinite(+raw.rot) ? ((Math.round(+raw.rot)%360)+360)%360 : 0,
    color: isHex(raw.color) ? raw.color : c.color};
  if(c.resizable){
    if(Number.isFinite(+raw.w)) it.w = clamp(+raw.w, 0.6, 5);
    if(Number.isFinite(+raw.d)) it.d = clamp(+raw.d, 0.6, 5);
  }
  // furniture you already own: its own size and name, and it isn't in the cart
  if(raw.owned === true){
    it.owned = true;
    if(!c.resizable){
      if(Number.isFinite(+raw.w) && +raw.w > 0) it.w = clamp(+raw.w, 0.2, 5);
      if(Number.isFinite(+raw.d) && +raw.d > 0) it.d = clamp(+raw.d, 0.2, 5);
    }
    if(typeof raw.label === "string" && raw.label.trim()) it.label = raw.label.trim().slice(0, 40);
  }
  clampItem(it);
  return it;
}

function snapshot(){ return JSON.stringify({room:state.room, items:state.items, name:state.name, tips:state.tips, budget:state.budget, preset:state.preset || null, cut:state.cut || [], notesLang:state.notesLang || null, notesTr:state.notesTr || {}}); }
function pushHistory(){ history.push(snapshot()); if(history.length>40) history.shift(); $("undo").disabled = false; }
function restore(s){
  const o = JSON.parse(s);
  state.room.kind = "bedroom";
  Object.assign(state.room, o.room);
  if(!ROOM_KINDS.includes(state.room.kind)) state.room.kind = "bedroom"; state.room.openings = cleanOpenings(state.room.openings, state.room); state.items = o.items; state.name = o.name; state.tips = o.tips; state.budget = Math.max(0, +o.budget || 0); state.preset = o.preset || null; state.cut = Array.isArray(o.cut) ? o.cut : []; state.notesLang = o.notesLang || null; state.notesTr = (o.notesTr && typeof o.notesTr === "object") ? o.notesTr : {};
  state.items.forEach(it => { const n = +String(it.id).slice(1); if(n>=uid) uid = n+1; });
}
function save(){ if(viewer) return; try{ localStorage.setItem("roomize.v1", snapshot()); }catch(e){} if(typeof saveCloud === "function") saveCloud(); }

/* ---------- Settings (saved in this browser; copied to the profile when signed in) ---------- */
const SET_KEY = "roomize.settings";
const DEVICE_LANG = /^ko/i.test((navigator.languages && navigator.languages[0]) || navigator.language || "") ? "ko" : "en";
const SET_DEFAULTS = {mine:[], lang:DEVICE_LANG, theme:"system", grid:true, units:"m", quality:"high", budget:0, room:{w:3.6, l:4.2, h:2.5, wall:"#dfe5dc", floor:"wood_light", floorColor:null}};
const MAX_MINE = 40;
function cleanMine(list){
  if(!Array.isArray(list)) return [];
  const out = [];
  for(const m of list){
    if(!m || !CATALOG[m.type] || out.length >= MAX_MINE) continue;
    const c = CATALOG[m.type];
    out.push({id: typeof m.id === "string" ? m.id.slice(0, 40) : "m" + Math.random().toString(36).slice(2, 9), type: m.type,
      name: typeof m.name === "string" ? m.name.trim().slice(0, 40) : "", color: isHex(m.color) ? m.color : c.color,
      w: Number.isFinite(+m.w) && +m.w > 0 ? clamp(+m.w, 0.2, 5) : null, d: Number.isFinite(+m.d) && +m.d > 0 ? clamp(+m.d, 0.2, 5) : null});
  }
  return out;
}
function cleanSettings(src){
  const o = JSON.parse(JSON.stringify(SET_DEFAULTS));
  if(!src || typeof src !== "object") return o;
  if(["ko","en"].includes(src.lang)) o.lang = src.lang;
  if(["system","light","dark"].includes(src.theme)) o.theme = src.theme;
  if(typeof src.grid === "boolean") o.grid = src.grid;
  if(["m","cm"].includes(src.units)) o.units = src.units;
  if(["high","low"].includes(src.quality)) o.quality = src.quality;
  if(Number.isFinite(+src.budget)) o.budget = Math.max(0, Math.round(+src.budget));
  o.mine = cleanMine(src.mine);
  const r = src.room;
  if(r && typeof r === "object"){
    o.room.w = clamp(+r.w || 3.6, 1.2, 10); o.room.l = clamp(+r.l || 4.2, 1.2, 10); o.room.h = clamp(+r.h || 2.5, 2.1, 4);
    if(isHex(r.wall)) o.room.wall = r.wall;
    if(FLOORS.includes(r.floor)) o.room.floor = r.floor;
    if(isHex(r.floorColor)) o.room.floorColor = r.floorColor;
    if(Array.isArray(r.openings)) o.room.openings = r.openings.slice(0, MAX_WINDOWS + MAX_DOORS);
  }
  return o;
}
let settings = SET_DEFAULTS;
try{ settings = cleanSettings(JSON.parse(localStorage.getItem(SET_KEY) || "null")); }catch(e){ settings = cleanSettings(null); }
const cmMode = () => settings.units === "cm";
const posText = (x, z) => cmMode() ? `${Math.round(x*100)}, ${Math.round(z*100)} cm` : `${x.toFixed(2)}, ${z.toFixed(2)} m`;
const toShown = m => cmMode() ? Math.round(m*100) : Math.round(m*100)/100;
const fromShown = v => cmMode() ? v/100 : v;
/* ---------- Language (한국어 / English) ---------- */
const STR = {
en:{
 "brand.tag":"describe a room, then rearrange it","room.aria":"Your room","room.w":"width","room.l":"length","room.h":"height","room.walls":"Walls","room.floor":"Floor",
 "floor.wood_light":"Light wood","floor.wood_dark":"Dark wood","floor.concrete":"Concrete","floor.carpet":"Carpet",
 "room.floorColor":"Floor colour","floor.colourTitle":"{floor} colour","floor.custom":"Custom colour",
 "shade.natural":"Natural","shade.honey":"Honey","shade.ash":"Ash","shade.whitewash":"Whitewash","shade.walnut":"Walnut","shade.espresso":"Espresso","shade.chestnut":"Chestnut","shade.smoked":"Smoked",
 "shade.light":"Light grey","shade.mid":"Mid grey","shade.dark":"Dark grey","shade.oatmeal":"Oatmeal","shade.warmgrey":"Warm grey","shade.charcoal":"Charcoal","shade.sage":"Sage","shade.navy":"Navy","shade.dustypink":"Dusty pink",
 "btn.hide":"Hide panels","btn.hideT":"Hide panels (H)","btn.settings":"Settings","btn.v3d":"3D view","btn.vtop":"Top view","btn.viewAria":"View","btn.vwalk":"Walk in","walk.exit":"Exit","walk.map":"Map of the room",
 "walk.hintDesk":"WASD or arrow keys to walk · drag or click to look around · Shift to go faster · Esc to exit","walk.hintTouch":"Use the joystick to walk and drag to look around.","drawer.aria":"Furniture and notes",
 "items.title":"Furniture","items.addLabel":"Piece to add","btn.add":"Add","hint":"Drag a piece to move it. R rotates, Delete removes. Drag the floor to look around. H hides the panels.",
 "sel.rot":"Rotate 90°","sel.dup":"Duplicate","sel.del":"Remove","open.btn":"Doors & windows","open.title":"Doors and windows","open.window":"Window {n}","open.door":"Door {n}","open.wall":"Wall",
 "wall.back":"Back","wall.front":"Front","wall.left":"Left","wall.right":"Right","open.posX":"From left","open.posZ":"From back",
 "open.width":"Width","open.height":"Height","open.sill":"Sill","open.swing":"Hinge","swing.left":"Left","swing.right":"Right",
 "open.addWindow":"+ Window","open.addDoor":"+ Door","open.remove":"Remove","open.removeAria":"Remove {name}","open.lastDoor":"A room needs at least one door",
 "open.hint":"Tip: drag a door or window in the room to slide it along its wall.","st.openMoved":"{name} moved.",
 "set.openDef":"Doors and windows","set.openDefSub":"Default: {w} windows, {d} doors","set.openDefBtn":"Use this room's doors and windows",
 "fit.ok":"Room fits","fit.bad":"{n} problems","fit.bad.one":"1 problem","fit.title":"Fit check","fit.allGood":"Nothing overlaps, the door and window are clear, every piece has the space in front it needs to open and use it, and you can reach everything by a walkway at least 60 cm wide.",
 "fit.overlap":"{a} overlaps the {b}","fit.door":"{a} blocks the door","fit.window":"{a} blocks the window","fit.reach":"Can't reach the {a}: walkway under 60 cm","fit.clear":"{a} needs {cm} cm clear in front","fit.clearBy":"{a} needs {cm} cm clear in front; the {b} is in the way","fit.fix":"Fix with AI",
 "st.fitProblems":"The layout has {n} problems. Open the fit check in the room card to see them.","st.fitProblems.one":"The layout has 1 problem. Open the fit check in the room card to see it.",
 "sel.putback":"Put back","sel.putbackT":"Return this piece to where it was before your last move","st.putback":"{item} is back where it was.","cart.title":"Your cart","btn.close":"Close","cart.demo":"Demo order. No payment taken.","cart.thanks":"Thanks, your room is on its way!",
 "cart.subtotal":"Subtotal","cart.total":"Total","btn.fit":"Fit my budget","cart.checkout":"Check out","cart.back":"Back to cart","btn.show":"Show panels","btn.showT":"Show panels (H or Esc)","btn.stop":"Stop",
 "ask.label":"Describe your room","chip.1":"Cozy study bedroom","chip.2":"Gaming setup with a reading corner","chip.3":"Minimal Japanese bedroom","chip.4":"Small living room for movie nights",
 "budget.label":"budget","budget.none":"No limit","budget.aria":"Quick budgets","prompt.ph":"A cozy study bedroom with lots of plants, a big desk by the window, and warm lighting",
 "keep":"Change the current layout instead of starting over","btn.undo":"Undo","btn.go":"Design my room",
 "auth.tag":"describe a room, see it in 3D, furnish it on budget","auth.loginTitle":"Log in to Roomize","auth.loginSub":"Log in with your email to keep your rooms on any device.",
 "auth.checking":"Checking your Claude account…","auth.note":"Open Roomize while signed in to Claude to use your account.","auth.or":"or","auth.guest":"Continue as guest","auth.new":"New here?","auth.create":"Create an account",
 "auth.signupTitle":"Create your Roomize account","auth.signupSub":"Your rooms and settings are saved to your account, so they follow you to any device.","auth.dispName":"Display name","auth.dispPh":"What should Roomize call you?",
 "auth.dispHelp":"This is how Roomize greets you. Up to 40 characters.","auth.have":"Already have an account?","auth.login":"Log in",
 "auth.welcomeBack":"Welcome back, {name}","auth.profileSaved":"Your Roomize profile is saved to your Claude account.","auth.continueAs":"Continue as {name}","auth.you":"you",
 "auth.signupNoAcct":"Open Roomize while signed in to Claude to create a profile. You can still continue as a guest.","auth.saveContinue":"Save and continue","auth.createBtn":"Create account",
 "auth.needAcct":"Open Roomize while signed in to Claude to create a profile.","auth.notSaved":"Your profile couldn't be saved to your Claude account, so Roomize will forget it after this visit.",
 "val.empty":"Enter a display name.","val.long":"Keep your display name to 40 characters or fewer.","saving":"Saving…",
 "who.guest":"Guest","who.signout":"Sign out","who.login":"Log in",
 "set.saved":"saved","set.back":"Back to room","set.title":"Settings","set.profile":"Profile","set.saveName":"Save name","set.signOut":"Sign out","set.delete":"Delete account",
 "set.delText":"This permanently deletes your Roomize account, with its saved rooms and settings. It can't be undone.","set.cancel":"Cancel",
 "set.guestText":"You're using Roomize as a guest: 3 free AI designs, and your room is saved in this browser only.","set.loginBtn":"Log in or create an account",
 "set.look":"Appearance","set.theme":"Theme","set.themeSub":"Match your device, or always use light or dark.","set.system":"System","set.light":"Light","set.dark":"Dark",
 "set.grid":"Drafting grid","set.gridSub":"Show the grid paper behind the room.","set.lang":"Language","set.langSub":"Buttons, messages and the AI's designer notes.",
 "set.defaults":"Room defaults","set.defaultsSub":"Used for your first room and whenever you reset the room.","set.W":"Width","set.L":"Length","set.H":"Height","set.wall":"Wall colour","set.budget":"Budget (₩)",
 "set.units":"Measurements","set.unitsSub":"How sizes and positions are shown.","set.m":"Metres","set.cm":"Centimetres",
 "set.perf":"Performance and data","set.quality":"3D quality","set.qualitySub":"Low turns off shadows and real furniture models, for slower phones.","set.high":"High","set.low":"Low",
 "set.reset":"Reset room","set.resetSub":"Start again from the example room, using your room defaults.","set.resetText":"Your current furniture will be replaced. You can still press Undo in the room afterwards.",
 "set.clear":"Clear saved data","set.clearSub":"Removes the room and settings saved in this browser. Your profile is kept.","set.clearBtn":"Clear data",
 "set.clearText":"This can't be undone. Your room, undo history and settings in this browser will be erased.",
 "set.signedIn":"Signed in with your Claude account","set.notSaved":" · profile not saved yet","set.nameSaved":"Name saved.","set.nameFail":"Couldn't save your name to your account. Try again in a moment.",
 "set.deleting":"Deleting…","set.delFail":"Couldn't delete your profile. Try again in a moment.","set.resetDone":"Room reset to the example room.","set.cleared":"Saved data cleared.",
 "stats.area":"{a} m² · {p}% of the floor used","pieces":"{n} pieces","pieces.one":"1 piece","btn.furniture":"Furniture · {n}","list.empty":"No furniture yet. Describe a room or add a piece.",
 "meter.of":"{a} of {b}","meter.over":"{v} over","meter.left":"{v} left","btn.cart":"Cart · {v}",
 "cart.sub":"{n} pieces in this room · sample prices","cart.sub.one":"1 piece in this room · sample prices","cart.subEmpty":"sample prices","cart.emptyTitle":"Nothing here yet",
 "cart.emptyText":"Design a room or add a piece, and it shows up in your cart.","cart.removeOne":"Remove one","cart.remove":"Remove","cart.removeAria":"Remove {p} from the room",
 "cart.delivery":"Delivery","cart.deliveryFree":"Delivery (free over ₩500,000)","cart.free":"Free","cart.order":"Order RZ-{n} · demo only","cart.demoSub":"demo checkout",
 "sel.dims":"{w} × {d} × {h} cm · at {pos} · {rot}°","sel.color":"Color {c}","sel.custom":"Custom color",
 "busy.design":"Designing your room…","busy.placing":"Placing furniture… {n} pieces","busy.placing.one":"Placing furniture… 1 piece",
 "err.not_signed_in":"Your session ended. Log in again, or continue as a guest, to design with AI.","err.network":"Couldn't reach Roomize. Check your connection and try again.","err.server_error":"Something went wrong on our side. Try again in a moment.",
 "err.limitGuest":"You've used your 3 free AI designs. Log in or create an account to keep designing.","err.limitDaily":"You've reached today's AI design limit. It resets tomorrow.",
 "auth.offline":"Roomize can't reach its server right now. You can still continue as a guest.","auth.email":"Email","auth.password":"Password","auth.loginBtn":"Log in",
 "auth.pwHelp":"At least 8 characters.","auth.forgot":"Forgot password?","auth.forgotTitle":"Reset your password",
 "auth.forgotSub":"Enter your account's email and we'll send you a link to choose a new password.","auth.forgotBtn":"Send reset link",
 "auth.forgotDone":"If an account uses that email, a reset link is on its way. Open it on this device to choose a new password.","auth.remembered":"Remembered it?",
 "auth.badEmail":"Enter a valid email address.","auth.tooMany":"Too many reset emails were sent. Wait a few minutes, then try again.",
 "auth.linkExpired":"That reset link has expired or was already used. Send yourself a new one.","auth.resetTitle":"Choose a new password",
 "auth.resetSub":"For {email}. You'll be logged in once it's saved.","auth.newPassword":"New password","auth.confirmPassword":"Type it again",
 "auth.resetBtn":"Save new password","auth.pwMismatch":"The two passwords don't match.","auth.pwSame":"Pick a password that's different from your old one.",
 "st.pwChanged":"Your password is changed.","auth.badLogin":"That email and password don't match. Try again.","auth.unconfirmed":"Confirm your email first: open the link we sent you.",
 "auth.taken":"An account with this email already exists. Log in instead.","auth.weakPassword":"Use a valid email and a password of at least 8 characters.","auth.failed":"That didn't work. Try again in a moment.",
 "auth.fillBoth":"Enter your email and password.","auth.checkEmail":"Check your email. The link in it confirms your account and logs you in.",
 "set.viaEmail":"Logged in as {email}",
 "nav.home":"Home","nav.tools":"Tools","nav.design":"Design","nav.designTitle":"Design with AI","nav.furniture":"Furniture","nav.room":"Room","nav.fit":"Fit check","nav.cart":"Cart",
 "mine.title":"My furniture","mine.lead":"Add the furniture you own. Then put it into any room and see if it fits, like the new place you're moving into.",
 "mine.addPhoto":"Add with a photo","mine.addManual":"Add without a photo","mine.name":"Name (optional)","mine.size":"Size","mine.width":"width","mine.depth":"depth",
 "mine.sizeHelp":"Already filled in with a normal size. Measure yours with a tape for an exact fit.","mine.color":"Colour","mine.save":"Save",
 "mine.yours":"Your furniture","mine.empty":"Nothing here yet. Add your bed, desk, wardrobe and anything else you'll bring.",
 "mine.placeTitle":"Will it fit?","mine.placeLead":"Put all of it into a room. Roomize finds a spot for each piece and shows anything that doesn't fit.",
 "mine.placeHere":"Put it in my current room","mine.placeScan":"Scan a new room first","mine.placeHereShort":"Put my furniture in this room",
 "mine.count":"{n} pieces","mine.homeEmpty":"Add the furniture you own, then see if it fits a new room","mine.edit":"Edit",
 "mine.editTitle":"Edit {name}","mine.detailsSub":"Check the size and colour, then save.","mine.added":"Added {name}.","mine.updated":"Saved {name}.","mine.removed":"Removed {name}.",
 "mine.badPhoto":"That photo couldn't be opened. Try another one.","mine.aiLimit":"You've used today's AI photo checks. Pick what it is yourself.",
 "mine.badge":"yours","mine.putInScan":"Put my furniture in it ({n} pieces)",
 "mine.placedAll":"All {n} pieces of your furniture fit. Drag them around to try other layouts; Undo puts the room back.",
 "mine.placedScan":"Your room is ready with all {n} pieces of your furniture in it.",
 "mine.placedSome":"{n} of {total} pieces fit. No room for: {names}. See the fit check.",
 "scan.c2h":"Ceiling","scan.c2ht":"Aim at the top of a wall","scan.done":"Finish",
 "handoff.expired":"That QR code was already used or has expired. Log in, or make a new code on your computer.",
 "scan.qrWarn":"This code logs your phone into your account. Don't share it or post a photo of it.","scan.newCode":"New code",
 "scan.qrGuest":"On your phone, tap Continue as guest. Log in on your computer to skip that step.","scan.qrWithCode":"(with a one-time login)",
 "scan.card":"Scan a room","scan.cardSub":"Measure an empty room with your phone","scan.back":"Back","scan.title":"Scan your room",
 "scan.lead":"Measure an empty room, like the new place you're moving into. It takes about a minute.",
 "scan.c1":"Corners","scan.c1t":"Aim at the 4 corners of the floor","scan.c2":"Doors and windows","scan.c2t":"Aim at two corners of each",
 "scan.c3":"Furniture","scan.c3t":"Take a photo, then aim at its front feet",
 "scan.tip1":"Stand in the middle of the room","scan.tip2":"Hold your phone at chest height","scan.tip3":"Turn on the spot, don't walk around",
 "scan.height":"Your height","scan.heightHelp":"Used to measure distances","scan.heightCm":"Your height (cm)",
 "scan.phoneTitle":"Open this on your phone","scan.phoneText":"Scanning uses your phone's camera and motion sensors. Point your phone's camera at this code, log in, and the scan opens.",
 "scan.start":"Start scanning","scan.errMotion":"Roomize needs motion access to measure. Allow it and try again.",
 "scan.errCamera":"Roomize couldn't open the camera. Allow camera access in your browser and try again.",
 "scan.errNoSensor":"This device didn't send any motion readings. Open the scan on a phone.",
 "scan.quit":"Exit","scan.undo":"Undo","scan.mark":"Mark","scan.stepOf":"Step {n} of {total} · {name}",
 "scan.p_corners":"Corners","scan.p_height":"Ceiling","scan.p_doors":"Doors","scan.p_windows":"Windows","scan.p_furniture":"Furniture",
 "scan.cornerT":"Aim at floor corner {n} of 4","scan.cornerS":"Put the dot where two walls meet the floor, then tap the green button.",
 "scan.ceilT":"Aim at the top of a wall","scan.ceilS":"Put the dot where a wall meets the ceiling. This measures the height.",
 "scan.door":"Door","scan.window":"Window","scan.doorLow":"door","scan.windowLow":"window",
 "scan.openT1":"{kind}: bottom corner","scan.openS1":"Aim at a bottom corner of the {kind}, then tap.",
 "scan.openT2":"{kind}: top corner","scan.openS2":"Now aim at the top corner on the other side.",
 "scan.savedT":"{kind} saved","scan.anotherDoorQ":"Is there another door?","scan.anotherWindowQ":"Is there another window?",
 "scan.anotherDoor":"Another door","scan.anotherWindow":"Another window","scan.toWindows":"Next: windows","scan.toFurniture":"Next: furniture",
 "scan.skip":"Skip","scan.noDoor":"No door","scan.noWindows":"No windows","scan.noFurniture":"No furniture","scan.finish":"Finish",
 "scan.photoT":"Point at a piece of furniture","scan.photoS":"Fill the screen with it, then tap to take a photo.","scan.photoS2":"{n} added so far. Point at the next one and tap.",
 "scan.lookingT":"Looking at your photo…","scan.lookingS":"AI is working out what it is.","scan.looking":"Working it out…","scan.pickMyself":"I'll pick it myself",
 "scan.guessT":"Is this a {name}?","scan.guessS":"AI's best guess from your photo.","scan.yes":"Yes","scan.no":"No, pick",
 "scan.pickT":"What is it?","scan.pickS":"Pick the closest match.","scan.bed":"Bed",
 "scan.footT1":"{name}: front-left foot","scan.footT2":"{name}: front-right foot","scan.footS":"Aim where that corner of it touches the floor, then tap.",
 "scan.wallT1":"{name}: left edge","scan.wallT2":"{name}: right edge","scan.wallS":"Aim at that edge of it, then tap.",
 "scan.addedT":"{name} added","scan.addedS":"Pieces so far: {n}. Add the next one, or finish.","scan.nextPiece":"Next piece",
 "scan.popCorner":"Corner {n}","scan.popCorners":"Floor done","scan.popHeight":"Height done",
 "scan.away":"{d} {u} away","scan.aimFloor":"Aim lower, at the floor","scan.aimCeil":"Aim higher, at the top of a wall","scan.aimWall":"Aim at a wall",
 "scan.holdStill":"Hold still for a moment","scan.badCorners":"That didn't make a room. Start again and turn one way.",
 "scan.revTitle":"Here's your room","scan.revLead":"Check it looks right, give it a name, and you're done.","scan.again":"Scan again","scan.name":"Room name","scan.defaultName":"Scanned room",
 "scan.stSize":"floor","scan.stHigh":"high","scan.stDoors":"doors","scan.stWindows":"windows","scan.stPieces":"pieces",
 "scan.fixTitle":"Size looks wrong?","scan.real":"Real length of the top wall in the plan","scan.realHelp":"Measure one wall and type it here. Everything resizes to match.",
 "scan.guestNote":"As a guest you have one room, so the scan replaces it. Log in to keep both.","scan.create":"Create this room",
 "scan.made":"Your scanned room is ready. Add furniture, or put your own furniture in it.",
 "scan.tryNew":"Try these things in a new room size","scan.newPlace":"{name} (new place)","scan.newPlaceDone":"Copied to \u201c{name}\u201d. Type the new room's size.",
 "item.bookcase":"Bookcase","prod.bookcase":"Oak bookcase, 80 cm","item.kitchen_counter":"Kitchen counter","item.sink_counter":"Sink counter","item.cooktop_counter":"Cooktop counter","item.fridge":"Fridge","item.microwave_cart":"Microwave cart",
 "item.kitchen_island":"Kitchen island","item.bar_stool":"Bar stool","item.steel_shelf":"Steel shelf","item.drawer_shelf":"Shelf with drawers","item.toilet":"Toilet","item.vanity":"Washbasin",
 "item.shower":"Shower booth","item.bathtub":"Bathtub","item.washer":"Washing machine","item.towel_rack":"Towel rack","item.mirror_cabinet":"Mirror cabinet",
 "prod.kitchen_counter":"Kitchen counter with cabinets, 120 cm","prod.sink_counter":"Sink counter with tap, 100 cm","prod.cooktop_counter":"Counter with 2-burner induction cooktop",
 "prod.fridge":"Two-door fridge, 320 L","prod.microwave_cart":"Microwave with a steel kitchen cart","prod.kitchen_island":"Kitchen island with storage, 120 cm","prod.bar_stool":"Round wooden bar stool",
 "prod.steel_shelf":"Steel frame open shelf","prod.drawer_shelf":"Open shelf with four drawers","prod.toilet":"One-piece toilet","prod.vanity":"Washbasin with vanity cabinet",
 "prod.shower":"Glass shower booth, 90 cm","prod.bathtub":"Acrylic bathtub, 150 cm","prod.washer":"9 kg front-loading washer","prod.towel_rack":"Chrome towel rack","prod.mirror_cabinet":"Mirror cabinet",
 "kind.label":"Room type","kind.bedroom":"Bedroom","kind.living":"Living room","kind.kitchen":"Kitchen","kind.bathroom":"Bathroom","kind.dining":"Dining room","kind.study":"Study","kind.oneroom":"One-room (원룸)",
 "kind.changed":"This room is now a {kind}. Its furniture is listed first when you add a piece.","add.forRoom":"Suits this room ({kind})","add.other":"Everything else",
 "preset.kitchen.name":"Compact kitchen","preset.kitchen.1":"The fridge, sink and cooktop sit in one line, so cooking moves in a short path.","preset.kitchen.2":"The sink is between the fridge and the cooktop: wash, then cook.","preset.kitchen.3":"The table stands along the side wall, so the path from the door to the counter stays open.",
 "preset.bathroom.name":"Tidy bathroom","preset.bathroom.1":"The toilet and washbasin share the back wall, so the plumbing stays together.","preset.bathroom.2":"The shower sits in the far corner, clear of the door's swing.","preset.bathroom.3":"The washer sits beside the toilet, with room in front to open its door.",
 "preset.dining.name":"Warm dining room","preset.dining.1":"The table sits in the middle, so every chair can slide out.","preset.dining.2":"A rug under the table marks the dining area.","preset.dining.3":"Storage on the side wall keeps plates and glasses close.",
 "preset.oneroom.name":"Cosy one-room flat","preset.oneroom.1":"The kitchen runs along one wall near the door, so cooking smells stay away from the bed.","preset.oneroom.2":"The bed and desk share the quiet back half of the room.","preset.oneroom.3":"One small rug keeps the middle open for walking.",
 "chip.living.1":"Cosy living room for movie nights","chip.living.2":"Small living room with a reading nook","chip.living.3":"Bright Scandinavian living room","chip.living.4":"Living room that fits a big sofa",
 "chip.kitchen.1":"Small kitchen for cooking every day","chip.kitchen.2":"Kitchen with a little table for two","chip.kitchen.3":"Bright white minimal kitchen","chip.kitchen.4":"Kitchen with lots of storage",
 "chip.bathroom.1":"Tidy bathroom with a washer","chip.bathroom.2":"Bathroom with a bathtub","chip.bathroom.3":"Bright spa-like bathroom","chip.bathroom.4":"Small bathroom with a shower",
 "chip.dining.1":"Dining room for four","chip.dining.2":"Cosy dining corner","chip.dining.3":"Dining room with a bar counter","chip.dining.4":"Minimal wooden dining room",
 "chip.study.1":"Quiet study for exams","chip.study.2":"Home office with lots of shelves","chip.study.3":"Study with a reading chair","chip.study.4":"Minimal study with plants",
 "chip.oneroom.1":"One-room with a kitchen and a desk","chip.oneroom.2":"One-room that feels bigger","chip.oneroom.3":"Student one-room on a budget","chip.oneroom.4":"One-room with a separate sleeping area",
 "share.title":"Share","share.linkTitle":"Share a link","share.offText":"Anyone with the link can look at this room in 3D, walk through it and see the furniture list. They can't change anything.",
 "share.onText":"This room is shared. Anyone with the link can look at it. Stop sharing to turn the link off.","share.guest":"Log in to share a link to your room. You can still save a picture.",
 "share.make":"Create link","share.copy":"Copy","share.send":"Send…","share.stop":"Stop sharing","share.made":"Link created. Copy it and send it to anyone.","share.copied":"Link copied.",
 "share.stopped":"Sharing is off. The old link no longer works.","share.sendText":"Take a look at my room plan on Roomize","share.picTitle":"Save a picture",
 "share.picText":"A picture to send in a chat, with the room's size and total.","share.pic3d":"3D picture","share.picPlan":"Floor plan",
 "share.pieces":"{n} pieces","share.pieces.one":"1 piece","share.by":"Shared by {name}","share.byAnon":"A shared room","share.cta":"Plan your own room on Roomize",
 "share.gone":"That shared room isn't available. Its owner may have stopped sharing it.",
 "shop.find":"Find it","shop.searching":"Search for “{q}” at","shop.aria":"Search {store} for {q} (opens a new tab)",
 "ruler.title":"Measure","ruler.hintShort":"Tap a piece to measure it","ruler.hint":"Tap a piece to see its size and how far it is from the walls and the nearest piece.",
 "rooms.menu":"Home",
 "home.hi":"Welcome back, {name}","home.hiGuest":"Welcome to Roomize","home.lead":"Describe the room you want. Roomize lays it out in 3D at real size.",
 "home.ph":"e.g. A cozy study bedroom with plants and a big desk by the window","home.budget":"Budget","home.go":"Design my room","home.rooms":"Your rooms",
 "home.newEmpty":"New empty room","home.continue":"Keep editing","home.needPrompt":"Tell us about the room first.",
 "home.guest":"Guests get one room. Log in or create an account to keep several rooms and save them online.","rooms.title":"My rooms","rooms.count":"{n} of {max} rooms","rooms.new":"+ New room","rooms.first":"My room","rooms.newName":"New room",
 "rooms.copy":"{name} (copy)","rooms.current":"Current","rooms.open":"Open","rooms.rename":"Rename","rooms.duplicate":"Duplicate","rooms.delete":"Delete","rooms.save":"Save",
 "rooms.delText":"Delete \u201c{name}\u201d? This can't be undone.","rooms.meta":"{w} \u00d7 {l} {u} \u00b7 {n} pieces \u00b7 {price}","rooms.edited":"Edited {date}",
 "rooms.full":"You can keep up to {max} rooms. Delete one to make space.","rooms.guest":"My rooms keeps several rooms in your account. Log in or create an account to use it.",
 "rooms.loading":"Loading your rooms\u2026","rooms.failed":"Couldn't load or save your rooms. Check your connection and try again.","rooms.nameTaken":"You already have a room with that name.",
 "rooms.nameEmpty":"Give the room a name.","st.roomOpened":"Opened \u201c{name}\u201d.","st.roomNew":"Started \u201c{name}\u201d.",
 "err.not_granted":"Roomize needs your permission to use Claude. Using a built-in layout instead.","err.sampling_disabled":"Claude isn't available on this account. Using a built-in layout instead.",
 "err.rate_limited":"Too many designs in a short time. Wait a minute and try again.","err.session_expired":"Your session expired. Sign in again to design with AI.",
 "err.refused":"Claude couldn't design that. Try describing the room differently.","err.invalid_json":"The design came back incomplete. Press Design my room to try again.",
 "err.empty_completion":"The design came back empty. Try a shorter description.",
 "st.over":"This design is {v} over your budget. Press Fit my budget to trim it.","st.placed":"Placed {n} pieces. Drag anything to adjust it.","st.placedTotal":"Placed {n} pieces, {v} in total. Drag anything to adjust it.",
 "st.stopped":"Stopped. Your previous layout is unchanged.","st.failed":"Something went wrong reaching Claude. Press Design my room to try again.",
 "st.offline":"AI design works when Roomize is opened in the Claude app. Showing a built-in layout that matches your description.",
 "st.stillOver":"Still over budget. Remove a big piece or raise the budget.","st.trimmed":"Trimmed {n} pieces. You're now under budget.","st.trimmed.one":"Trimmed 1 piece. You're now under budget.",
 "st.resume":"Picked up where you left off.","st.example":"This is an example room. Describe yours and press Design my room.","st.welcome":"Welcome, {name}.",
 "st.describe":"Describe your room and press Design my room.","st.reset":"Room reset. Press Undo to bring back your previous layout.",
 "tip.cut":"To stay under {b}, {list} {verb} left out.","tip.was":"was","tip.were":"were","tip.and":" and ","tip.the":"the ","tip.swap":"double bed (swapped for a single)",
 "item.bed_double":"Double bed","item.bed_single":"Single bed","item.nightstand":"Nightstand","item.desk":"Desk","item.office_chair":"Desk chair","item.sofa":"Sofa","item.armchair":"Armchair",
 "item.coffee_table":"Coffee table","item.tv_stand":"TV stand + TV","item.wardrobe":"Wardrobe","item.bookshelf":"Cube shelf","item.dresser":"Dresser","item.dining_table":"Dining table",
 "item.dining_chair":"Dining chair","item.rug":"Rug","item.plant":"Plant","item.floor_lamp":"Floor lamp","item.beanbag":"Beanbag","item.wall_tv":"Wall TV",
 "prod.bed_double":"Linden double bed with mattress","prod.bed_single":"Linden single bed with mattress","prod.nightstand":"Oak side table","prod.desk":"Oak study desk, 120 cm",
 "prod.office_chair":"Ergo mesh desk chair","prod.sofa":"Haven 3-seat sofa","prod.armchair":"Walnut lounge armchair","prod.coffee_table":"Two-tone oak coffee table",
 "prod.tv_stand":"Slatted media console with 55-inch TV","prod.wardrobe":"Tall two-door wardrobe","prod.bookshelf":"Oak cube shelf with bins","prod.dresser":"Three-drawer dresser",
 "prod.dining_table":"Oak dining table, 140 cm","prod.dining_chair":"Upholstered dining chair","prod.rug":"Woven wool rug","prod.plant":"Potted arrowhead plant","prod.floor_lamp":"Linen floor lamp","prod.beanbag":"Corduroy beanbag","prod.wall_tv":"55-inch wall-mounted TV with bracket",
 "sw.0":"Linen white","sw.1":"Sand","sw.2":"Oak","sw.3":"Walnut","sw.4":"Slate blue","sw.5":"Denim","sw.6":"Sage","sw.7":"Terracotta","sw.8":"Mustard","sw.9":"Charcoal",
 "preset.study.name":"Cozy study bedroom","preset.study.1":"The bed sits on the left wall so the path from the door stays open.","preset.study.2":"The desk faces the window, so you work in daylight.","preset.study.3":"Tall storage lives on the right wall, away from the bed.",
 "preset.gaming.name":"Gaming room with a reading corner","preset.gaming.1":"The desk is on the side wall, so the window doesn't glare on your screen.","preset.gaming.2":"The beanbag and TV make a separate zone for console games and reading.","preset.gaming.3":"Dark walls keep screens easy on the eyes at night.",
 "preset.living.name":"Movie-night living room","preset.living.1":"The sofa faces the TV straight on, about 2.5 m away.","preset.living.2":"The armchair angles toward both the TV and the window.","preset.living.3":"A big rug ties the seating together into one zone.",
 "preset.minimal.name":"Minimal Japanese bedroom","preset.minimal.1":"Very few pieces leave lots of open floor, which makes the room feel calm.","preset.minimal.2":"Low natural wood and soft neutrals keep the palette quiet.","preset.minimal.3":"The bed is centered on the window wall for symmetry.",
 "ai.lang":"Write the \"name\" and \"tips\" in English."
},
ko:{
 "brand.tag":"방을 말하고, 마음대로 옮겨 보세요","room.aria":"내 방","room.w":"가로","room.l":"세로","room.h":"높이","room.walls":"벽","room.floor":"바닥",
 "floor.wood_light":"밝은 원목","floor.wood_dark":"어두운 원목","floor.concrete":"콘크리트","floor.carpet":"카펫",
 "room.floorColor":"바닥 색","floor.colourTitle":"{floor} 색상","floor.custom":"직접 고르기",
 "shade.natural":"내추럴","shade.honey":"허니","shade.ash":"애쉬","shade.whitewash":"화이트워시","shade.walnut":"월넛","shade.espresso":"에스프레소","shade.chestnut":"체스트넛","shade.smoked":"스모크",
 "shade.light":"밝은 회색","shade.mid":"중간 회색","shade.dark":"어두운 회색","shade.oatmeal":"오트밀","shade.warmgrey":"웜 그레이","shade.charcoal":"차콜","shade.sage":"세이지","shade.navy":"네이비","shade.dustypink":"더스티 핑크",
 "btn.hide":"패널 숨기기","btn.hideT":"패널 숨기기 (H)","btn.settings":"설정","btn.v3d":"3D 보기","btn.vtop":"위에서 보기","btn.viewAria":"보기 방식","btn.vwalk":"걸어 보기","walk.exit":"나가기","walk.map":"방 지도",
 "walk.hintDesk":"WASD 또는 방향키로 걷기 · 드래그나 클릭으로 둘러보기 · Shift로 빠르게 · Esc로 나가기","walk.hintTouch":"조이스틱으로 걷고, 화면을 끌어 둘러보세요.","drawer.aria":"가구와 노트",
 "items.title":"가구","items.addLabel":"추가할 가구","btn.add":"추가","hint":"가구를 끌어서 옮기세요. R은 회전, Delete는 삭제예요. 바닥을 끌면 시점이 돌아가고, H는 패널을 숨겨요.",
 "sel.rot":"90° 회전","sel.dup":"복제","sel.del":"삭제","open.btn":"문·창문","open.title":"문과 창문","open.window":"창문 {n}","open.door":"문 {n}","open.wall":"벽",
 "wall.back":"뒤쪽","wall.front":"앞쪽","wall.left":"왼쪽","wall.right":"오른쪽","open.posX":"왼쪽에서","open.posZ":"뒤쪽에서",
 "open.width":"너비","open.height":"높이","open.sill":"창턱 높이","open.swing":"경첩","swing.left":"왼쪽","swing.right":"오른쪽",
 "open.addWindow":"+ 창문","open.addDoor":"+ 문","open.remove":"삭제","open.removeAria":"{name} 삭제","open.lastDoor":"방에는 문이 하나 이상 있어야 해요",
 "open.hint":"팁: 방에서 문이나 창문을 끌면 벽을 따라 옮길 수 있어요.","st.openMoved":"{name}을(를) 옮겼어요.",
 "set.openDef":"문과 창문","set.openDefSub":"기본값: 창문 {w}개, 문 {d}개","set.openDefBtn":"지금 방의 문·창문을 기본값으로",
 "fit.ok":"배치 OK","fit.bad":"문제 {n}개","fit.title":"배치 검사","fit.allGood":"겹치는 가구가 없고, 문과 창문이 막히지 않았으며, 가구마다 열고 쓸 공간이 앞에 있고, 모든 가구까지 60cm 이상의 통로가 있어요.",
 "fit.overlap":"{a}, {b}이(가) 서로 겹쳐요","fit.door":"{a}이(가) 문을 막아요","fit.window":"{a}이(가) 창문을 가려요","fit.reach":"{a}까지 가는 통로가 60cm보다 좁아요","fit.clear":"{a} 앞에 {cm}cm가 비어 있어야 해요","fit.clearBy":"{a} 앞에 {cm}cm가 비어 있어야 하는데 {b}이(가) 막고 있어요","fit.fix":"AI로 고치기",
 "st.fitProblems":"배치에 문제가 {n}개 있어요. 방 정보 카드의 배치 검사를 눌러 확인해 보세요.",
 "sel.putback":"제자리로","sel.putbackT":"마지막으로 옮기기 전 자리로 돌려놓아요","st.putback":"{item}을(를) 원래 자리로 돌려놓았어요.","cart.title":"장바구니","btn.close":"닫기","cart.demo":"데모 주문입니다. 실제 결제는 되지 않아요.","cart.thanks":"주문 완료! 방이 곧 도착해요.",
 "cart.subtotal":"소계","cart.total":"합계","btn.fit":"예산에 맞추기","cart.checkout":"주문하기","cart.back":"장바구니로 돌아가기","btn.show":"패널 보이기","btn.showT":"패널 보이기 (H 또는 Esc)","btn.stop":"중지",
 "ask.label":"원하는 방 설명","chip.1":"아늑한 공부방 겸 침실","chip.2":"독서 공간이 있는 게이밍 방","chip.3":"미니멀한 일본식 침실","chip.4":"영화 보기 좋은 작은 거실",
 "budget.label":"예산","budget.none":"한도 없음","budget.aria":"빠른 예산 선택","prompt.ph":"창가에 큰 책상이 있고, 식물이 많고 조명이 따뜻한 아늑한 공부방",
 "keep":"처음부터 다시 말고 지금 배치를 수정","btn.undo":"되돌리기","btn.go":"내 방 디자인하기",
 "auth.tag":"방을 말하면 3D로 보고, 예산 안에서 채워요","auth.loginTitle":"Roomize 로그인","auth.loginSub":"이메일로 로그인하면 어느 기기에서든 내 방을 이어서 볼 수 있어요.",
 "auth.checking":"Claude 계정을 확인하는 중…","auth.note":"계정으로 이용하려면 Claude에 로그인한 상태로 Roomize를 열어 주세요.","auth.or":"또는","auth.guest":"게스트로 계속하기","auth.new":"처음이신가요?","auth.create":"계정 만들기",
 "auth.signupTitle":"Roomize 계정 만들기","auth.signupSub":"방과 설정이 계정에 저장되어 어느 기기에서든 이어져요.","auth.dispName":"표시 이름","auth.dispPh":"Roomize가 어떻게 불러 드릴까요?",
 "auth.dispHelp":"Roomize가 인사할 때 쓰는 이름이에요. 최대 40자예요.","auth.have":"이미 계정이 있나요?","auth.login":"로그인",
 "auth.welcomeBack":"{name}님, 다시 오셨네요","auth.profileSaved":"Roomize 프로필이 Claude 계정에 저장되어 있어요.","auth.continueAs":"{name}(으)로 계속하기","auth.you":"내 계정",
 "auth.signupNoAcct":"프로필을 만들려면 Claude에 로그인한 상태로 Roomize를 열어 주세요. 게스트로 계속할 수도 있어요.","auth.saveContinue":"저장하고 계속하기","auth.createBtn":"계정 만들기",
 "auth.needAcct":"프로필을 만들려면 Claude에 로그인한 상태로 Roomize를 열어 주세요.","auth.notSaved":"프로필을 Claude 계정에 저장하지 못해서, 이번 방문이 끝나면 잊혀요.",
 "val.empty":"표시 이름을 입력해 주세요.","val.long":"표시 이름은 40자 이내로 입력해 주세요.","saving":"저장하는 중…",
 "who.guest":"게스트","who.signout":"로그아웃","who.login":"로그인",
 "set.saved":"저장됨","set.back":"방으로 돌아가기","set.title":"설정","set.profile":"프로필","set.saveName":"이름 저장","set.signOut":"로그아웃","set.delete":"계정 삭제",
 "set.delText":"Roomize 계정과 저장된 방·설정이 영구 삭제돼요. 되돌릴 수 없어요.","set.cancel":"취소",
 "set.guestText":"게스트로 이용 중이에요. AI 디자인은 3회 무료이고, 방은 이 브라우저에만 저장돼요.","set.loginBtn":"로그인 또는 계정 만들기",
 "set.look":"화면","set.theme":"테마","set.themeSub":"기기 설정을 따르거나, 항상 밝게 또는 어둡게 표시해요.","set.system":"시스템","set.light":"라이트","set.dark":"다크",
 "set.grid":"모눈 배경","set.gridSub":"방 뒤에 모눈종이를 보여 줘요.","set.lang":"언어","set.langSub":"버튼, 메시지, AI 디자이너 노트에 적용돼요.",
 "set.defaults":"방 기본값","set.defaultsSub":"첫 방을 만들 때와 방을 초기화할 때 사용해요.","set.W":"가로","set.L":"세로","set.H":"높이","set.wall":"벽 색","set.budget":"예산 (₩)",
 "set.units":"단위","set.unitsSub":"크기와 위치를 표시하는 단위예요.","set.m":"미터","set.cm":"센티미터",
 "set.perf":"성능 및 데이터","set.quality":"3D 품질","set.qualitySub":"낮음은 그림자와 실제 가구 모델을 꺼요. 느린 휴대폰에 맞아요.","set.high":"높음","set.low":"낮음",
 "set.reset":"방 초기화","set.resetSub":"방 기본값으로 예시 방부터 다시 시작해요.","set.resetText":"지금 가구가 바뀌어요. 방에서 되돌리기를 누르면 복구할 수 있어요.",
 "set.clear":"저장된 데이터 지우기","set.clearSub":"이 브라우저에 저장된 방과 설정을 지워요. 프로필은 남아요.","set.clearBtn":"데이터 지우기",
 "set.clearText":"되돌릴 수 없어요. 이 브라우저의 방, 되돌리기 기록, 설정이 지워져요.",
 "set.signedIn":"Claude 계정으로 로그인됨","set.notSaved":" · 프로필 미저장","set.nameSaved":"이름을 저장했어요.","set.nameFail":"이름을 저장하지 못했어요. 잠시 후 다시 시도해 주세요.",
 "set.deleting":"삭제하는 중…","set.delFail":"프로필을 삭제하지 못했어요. 잠시 후 다시 시도해 주세요.","set.resetDone":"예시 방으로 초기화했어요.","set.cleared":"저장된 데이터를 지웠어요.",
 "stats.area":"{a} m² · 바닥의 {p}% 사용","pieces":"{n}개","btn.furniture":"가구 · {n}","list.empty":"아직 가구가 없어요. 방을 설명하거나 가구를 추가해 보세요.",
 "meter.of":"{b} 중 {a}","meter.over":"{v} 초과","meter.left":"{v} 남음","btn.cart":"장바구니 · {v}",
 "cart.sub":"이 방의 가구 {n}개 · 샘플 가격","cart.subEmpty":"샘플 가격","cart.emptyTitle":"아직 비어 있어요",
 "cart.emptyText":"방을 디자인하거나 가구를 추가하면 여기에 담겨요.","cart.removeOne":"하나 빼기","cart.remove":"빼기","cart.removeAria":"방에서 {p} 빼기",
 "cart.delivery":"배송비","cart.deliveryFree":"배송비 (₩500,000 이상 무료)","cart.free":"무료","cart.order":"주문번호 RZ-{n} · 데모","cart.demoSub":"데모 주문",
 "sel.dims":"{w} × {d} × {h} cm · 위치 {pos} · {rot}°","sel.color":"색상 {c}","sel.custom":"직접 고르기",
 "busy.design":"방을 디자인하는 중…","busy.placing":"가구 배치 중… {n}개",
 "err.not_signed_in":"로그인이 끝났어요. AI로 디자인하려면 다시 로그인하거나 게스트로 계속하세요.","err.network":"Roomize에 연결하지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.","err.server_error":"서버에 문제가 생겼어요. 잠시 후 다시 시도해 주세요.",
 "err.limitGuest":"무료 AI 디자인 3회를 모두 사용했어요. 계속하려면 로그인하거나 계정을 만들어 주세요.","err.limitDaily":"오늘의 AI 디자인 한도에 도달했어요. 내일 다시 사용할 수 있어요.",
 "auth.offline":"지금은 Roomize 서버에 연결할 수 없어요. 게스트로는 계속할 수 있어요.","auth.email":"이메일","auth.password":"비밀번호","auth.loginBtn":"로그인",
 "auth.pwHelp":"8자 이상 입력해 주세요.","auth.forgot":"비밀번호를 잊으셨나요?","auth.forgotTitle":"비밀번호 재설정",
 "auth.forgotSub":"계정 이메일을 입력하면 새 비밀번호를 정할 수 있는 링크를 보내 드려요.","auth.forgotBtn":"재설정 링크 보내기",
 "auth.forgotDone":"이 이메일로 가입된 계정이 있다면 재설정 링크를 보냈어요. 이 기기에서 링크를 열어 새 비밀번호를 정해 주세요.","auth.remembered":"비밀번호가 기억나셨나요?",
 "auth.badEmail":"올바른 이메일 주소를 입력해 주세요.","auth.tooMany":"재설정 메일을 너무 많이 보냈어요. 몇 분 뒤에 다시 시도해 주세요.",
 "auth.linkExpired":"재설정 링크가 만료되었거나 이미 사용되었어요. 새 링크를 받아 주세요.","auth.resetTitle":"새 비밀번호 정하기",
 "auth.resetSub":"{email} 계정이에요. 저장하면 바로 로그인돼요.","auth.newPassword":"새 비밀번호","auth.confirmPassword":"한 번 더 입력",
 "auth.resetBtn":"새 비밀번호 저장","auth.pwMismatch":"두 비밀번호가 서로 달라요.","auth.pwSame":"예전과 다른 비밀번호를 정해 주세요.",
 "st.pwChanged":"비밀번호를 바꿨어요.","auth.badLogin":"이메일 또는 비밀번호가 맞지 않아요. 다시 시도해 주세요.","auth.unconfirmed":"먼저 이메일 인증을 해 주세요. 보내 드린 메일의 링크를 눌러 주세요.",
 "auth.taken":"이미 가입된 이메일이에요. 로그인해 주세요.","auth.weakPassword":"올바른 이메일과 8자 이상의 비밀번호를 입력해 주세요.","auth.failed":"처리하지 못했어요. 잠시 후 다시 시도해 주세요.",
 "auth.fillBoth":"이메일과 비밀번호를 입력해 주세요.","auth.checkEmail":"메일함을 확인해 주세요. 메일의 링크를 누르면 계정이 인증되고 로그인돼요.",
 "set.viaEmail":"{email}(으)로 로그인됨",
 "nav.home":"홈","nav.tools":"도구","nav.design":"디자인","nav.designTitle":"AI로 디자인하기","nav.furniture":"가구","nav.room":"방 설정","nav.fit":"배치 검사","nav.cart":"장바구니",
 "mine.title":"내 가구","mine.lead":"가지고 있는 가구를 추가해 두세요. 이사 갈 새 방 같은 아무 방에 넣어 보고 들어가는지 확인할 수 있어요.",
 "mine.addPhoto":"사진으로 추가","mine.addManual":"사진 없이 추가","mine.name":"이름 (선택)","mine.size":"크기","mine.width":"가로","mine.depth":"세로",
 "mine.sizeHelp":"보통 크기로 채워 두었어요. 줄자로 재서 입력하면 더 정확해요.","mine.color":"색","mine.save":"저장",
 "mine.yours":"내 가구 목록","mine.empty":"아직 없어요. 침대, 책상, 옷장처럼 가져갈 가구를 추가해 보세요.",
 "mine.placeTitle":"다 들어갈까요?","mine.placeLead":"전부 방에 넣어 봐요. Roomize가 가구마다 자리를 찾고, 안 들어가는 가구를 알려 드려요.",
 "mine.placeHere":"지금 방에 넣어 보기","mine.placeScan":"새 방부터 스캔하기","mine.placeHereShort":"내 가구를 이 방에 넣기",
 "mine.count":"가구 {n}개","mine.homeEmpty":"가진 가구를 추가하고 새 방에 들어가는지 확인해 보세요","mine.edit":"수정",
 "mine.editTitle":"{name} 수정","mine.detailsSub":"크기와 색을 확인하고 저장하세요.","mine.added":"{name}을(를) 추가했어요.","mine.updated":"{name}을(를) 저장했어요.","mine.removed":"{name}을(를) 지웠어요.",
 "mine.badPhoto":"사진을 열 수 없어요. 다른 사진으로 해 주세요.","mine.aiLimit":"오늘 AI 사진 확인을 다 썼어요. 직접 골라 주세요.",
 "mine.badge":"내 것","mine.putInScan":"내 가구 넣기 ({n}개)",
 "mine.placedAll":"내 가구 {n}개가 모두 들어가요. 끌어서 다른 배치도 해 보세요. 되돌리기를 누르면 원래대로 돌아가요.",
 "mine.placedScan":"방이 준비됐어요. 내 가구 {n}개를 모두 넣었어요.",
 "mine.placedSome":"{total}개 중 {n}개가 들어가요. 자리가 없는 가구: {names}. 배치 검사를 확인하세요.",
 "scan.c2h":"천장","scan.c2ht":"벽 꼭대기를 겨눠요","scan.done":"완료",
 "handoff.expired":"이미 사용했거나 만료된 QR 코드예요. 로그인하거나 컴퓨터에서 새 코드를 만들어 주세요.",
 "scan.qrWarn":"이 코드로 휴대폰이 내 계정에 로그인돼요. 다른 사람에게 보여 주거나 사진을 올리지 마세요.","scan.newCode":"새 코드",
 "scan.qrGuest":"휴대폰에서 게스트로 계속하기를 누르세요. 컴퓨터에서 로그인하면 이 단계를 건너뛸 수 있어요.","scan.qrWithCode":"(1회용 로그인 포함)",
 "scan.card":"방 스캔하기","scan.cardSub":"휴대폰으로 빈 방을 재요","scan.back":"뒤로","scan.title":"방 스캔하기",
 "scan.lead":"이사 갈 새 방처럼 빈 방을 재요. 1분 정도 걸려요.",
 "scan.c1":"모서리","scan.c1t":"바닥의 네 모서리를 겨눠요","scan.c2":"문과 창문","scan.c2t":"각각 모서리 두 곳을 겨눠요",
 "scan.c3":"가구","scan.c3t":"사진을 찍고, 앞쪽 다리를 겨눠요",
 "scan.tip1":"방 한가운데에 서세요","scan.tip2":"휴대폰은 가슴 높이로 드세요","scan.tip3":"걷지 말고 제자리에서 도세요",
 "scan.height":"내 키","scan.heightHelp":"거리를 재는 데 써요","scan.heightCm":"내 키 (cm)",
 "scan.phoneTitle":"휴대폰에서 열어 주세요","scan.phoneText":"스캔에는 휴대폰의 카메라와 움직임 센서가 필요해요. 휴대폰 카메라로 이 코드를 비추고 로그인하면 스캔이 열려요.",
 "scan.start":"스캔 시작","scan.errMotion":"측정하려면 움직임 센서 권한이 필요해요. 허용한 뒤 다시 시도해 주세요.",
 "scan.errCamera":"카메라를 열 수 없어요. 브라우저에서 카메라 권한을 허용한 뒤 다시 시도해 주세요.",
 "scan.errNoSensor":"이 기기에서 움직임 센서 값이 오지 않아요. 휴대폰에서 스캔해 주세요.",
 "scan.quit":"나가기","scan.undo":"되돌리기","scan.mark":"표시","scan.stepOf":"{total}단계 중 {n}단계 · {name}",
 "scan.p_corners":"모서리","scan.p_height":"천장","scan.p_doors":"문","scan.p_windows":"창문","scan.p_furniture":"가구",
 "scan.cornerT":"바닥 모서리 {n}/4를 겨눠 주세요","scan.cornerS":"두 벽과 바닥이 만나는 곳에 점을 맞추고 초록 버튼을 누르세요.",
 "scan.ceilT":"벽 꼭대기를 겨눠 주세요","scan.ceilS":"벽과 천장이 만나는 곳에 점을 맞추세요. 천장 높이를 재요.",
 "scan.door":"문","scan.window":"창문","scan.doorLow":"문","scan.windowLow":"창문",
 "scan.openT1":"{kind}: 아래 모서리","scan.openS1":"{kind}의 아래쪽 모서리 하나를 겨누고 누르세요.",
 "scan.openT2":"{kind}: 위 모서리","scan.openS2":"이제 반대쪽 위 모서리를 겨누세요.",
 "scan.savedT":"{kind} 저장 완료","scan.anotherDoorQ":"문이 더 있나요?","scan.anotherWindowQ":"창문이 더 있나요?",
 "scan.anotherDoor":"문 하나 더","scan.anotherWindow":"창문 하나 더","scan.toWindows":"다음: 창문","scan.toFurniture":"다음: 가구",
 "scan.skip":"건너뛰기","scan.noDoor":"문 없음","scan.noWindows":"창문 없음","scan.noFurniture":"가구 없음","scan.finish":"완료",
 "scan.photoT":"가구 하나를 겨눠 주세요","scan.photoS":"화면에 가득 차게 맞추고 눌러서 사진을 찍으세요.","scan.photoS2":"지금까지 {n}개 추가했어요. 다음 가구를 겨누고 누르세요.",
 "scan.lookingT":"사진을 보고 있어요…","scan.lookingS":"AI가 무엇인지 알아보는 중이에요.","scan.looking":"알아보는 중…","scan.pickMyself":"직접 고를게요",
 "scan.guessT":"{name}인가요?","scan.guessS":"사진을 보고 AI가 추측했어요.","scan.yes":"네","scan.no":"아니요, 고를게요",
 "scan.pickT":"무엇인가요?","scan.pickS":"가장 비슷한 걸 골라 주세요.","scan.bed":"침대",
 "scan.footT1":"{name}: 앞쪽 왼쪽 다리","scan.footT2":"{name}: 앞쪽 오른쪽 다리","scan.footS":"그 모서리가 바닥에 닿는 곳을 겨누고 누르세요.",
 "scan.wallT1":"{name}: 왼쪽 끝","scan.wallT2":"{name}: 오른쪽 끝","scan.wallS":"그쪽 끝을 겨누고 누르세요.",
 "scan.addedT":"{name} 추가 완료","scan.addedS":"지금까지 {n}개예요. 다음 가구를 추가하거나 완료하세요.","scan.nextPiece":"다음 가구",
 "scan.popCorner":"모서리 {n}","scan.popCorners":"바닥 완료","scan.popHeight":"높이 완료",
 "scan.away":"{d} {u} 거리","scan.aimFloor":"조금 더 아래, 바닥을 겨눠 주세요","scan.aimCeil":"조금 더 위, 벽 꼭대기를 겨눠 주세요","scan.aimWall":"벽을 겨눠 주세요",
 "scan.holdStill":"잠깐 가만히 들고 있어 주세요","scan.badCorners":"방 모양이 나오지 않았어요. 한 방향으로 돌면서 다시 해 주세요.",
 "scan.revTitle":"스캔한 방이에요","scan.revLead":"잘 나왔는지 확인하고 이름을 붙이면 끝이에요.","scan.again":"다시 스캔","scan.name":"방 이름","scan.defaultName":"스캔한 방",
 "scan.stSize":"바닥","scan.stHigh":"높이","scan.stDoors":"문","scan.stWindows":"창문","scan.stPieces":"가구",
 "scan.fixTitle":"크기가 이상한가요?","scan.real":"평면도 위쪽 벽의 실제 길이","scan.realHelp":"벽 하나를 재서 입력하면 전체 크기가 그에 맞게 바뀌어요.",
 "scan.guestNote":"게스트는 방이 하나라서 스캔한 방으로 바뀌어요. 둘 다 남기려면 로그인하세요.","scan.create":"이 방 만들기",
 "scan.made":"스캔한 방이 준비됐어요. 가구를 추가하거나 내 가구를 넣어 보세요.",
 "scan.tryNew":"이 가구를 새 방 크기에 넣어 보기","scan.newPlace":"{name} (새 집)","scan.newPlaceDone":"\u201c{name}\u201d(으)로 복사했어요. 새 방의 크기를 입력하세요.",
 "item.bookcase":"책장","prod.bookcase":"오크 책장 80cm","item.kitchen_counter":"주방 하부장","item.sink_counter":"싱크대","item.cooktop_counter":"쿡탑 하부장","item.fridge":"냉장고","item.microwave_cart":"전자레인지 선반",
 "item.kitchen_island":"아일랜드 식탁","item.bar_stool":"바 스툴","item.steel_shelf":"철제 선반","item.drawer_shelf":"서랍 선반장","item.toilet":"변기","item.vanity":"세면대",
 "item.shower":"샤워 부스","item.bathtub":"욕조","item.washer":"세탁기","item.towel_rack":"수건걸이","item.mirror_cabinet":"거울 수납장",
 "prod.kitchen_counter":"수납 하부장 120cm","prod.sink_counter":"수전 포함 싱크대 100cm","prod.cooktop_counter":"2구 인덕션 하부장",
 "prod.fridge":"양문 냉장고 320L","prod.microwave_cart":"전자레인지와 스틸 주방 선반","prod.kitchen_island":"수납형 아일랜드 식탁 120cm","prod.bar_stool":"원목 원형 바 스툴",
 "prod.steel_shelf":"스틸 프레임 오픈 선반","prod.drawer_shelf":"4단 서랍 오픈 선반장","prod.toilet":"일체형 양변기","prod.vanity":"하부장 세면대",
 "prod.shower":"유리 샤워 부스 90cm","prod.bathtub":"아크릴 욕조 150cm","prod.washer":"9kg 드럼 세탁기","prod.towel_rack":"크롬 수건걸이","prod.mirror_cabinet":"거울 수납장",
 "kind.label":"방 종류","kind.bedroom":"침실","kind.living":"거실","kind.kitchen":"주방","kind.bathroom":"욕실","kind.dining":"다이닝룸","kind.study":"서재","kind.oneroom":"원룸",
 "kind.changed":"이제 이 방은 {kind}이에요. 가구를 추가할 때 어울리는 가구가 먼저 보여요.","add.forRoom":"{kind}에 어울리는 가구","add.other":"다른 가구",
 "preset.kitchen.name":"작은 주방","preset.kitchen.1":"냉장고, 싱크대, 쿡탑을 한 줄로 두어 요리 동선이 짧아요.","preset.kitchen.2":"싱크대를 냉장고와 쿡탑 사이에 두어 씻고 바로 요리할 수 있어요.","preset.kitchen.3":"식탁을 옆 벽에 붙여 문에서 조리대까지 길이 막히지 않아요.",
 "preset.bathroom.name":"깔끔한 욕실","preset.bathroom.1":"변기와 세면대를 같은 벽에 두어 배관이 한곳에 모여요.","preset.bathroom.2":"샤워 부스는 문이 열리는 자리를 피해 안쪽 구석에 두었어요.","preset.bathroom.3":"세탁기는 변기 옆에 두고 앞에 문을 열 공간을 남겼어요.",
 "preset.dining.name":"따뜻한 다이닝룸","preset.dining.1":"식탁을 가운데 두어 의자를 모두 뺄 수 있어요.","preset.dining.2":"식탁 아래 러그로 식사 공간을 구분했어요.","preset.dining.3":"옆 벽 수납장에 그릇과 컵을 가까이 둘 수 있어요.",
 "preset.oneroom.name":"아늑한 원룸","preset.oneroom.1":"주방을 문 쪽 벽에 모아 요리 냄새가 침대에서 멀어요.","preset.oneroom.2":"침대와 책상은 조용한 안쪽에 함께 두었어요.","preset.oneroom.3":"작은 러그 하나로 가운데 길을 넓게 비웠어요.",
 "chip.living.1":"영화 보기 좋은 아늑한 거실","chip.living.2":"독서 공간이 있는 작은 거실","chip.living.3":"밝은 북유럽풍 거실","chip.living.4":"큰 소파가 들어가는 거실",
 "chip.kitchen.1":"매일 요리하기 좋은 작은 주방","chip.kitchen.2":"2인용 식탁이 있는 주방","chip.kitchen.3":"밝은 화이트 미니멀 주방","chip.kitchen.4":"수납이 넉넉한 주방",
 "chip.bathroom.1":"세탁기가 있는 깔끔한 욕실","chip.bathroom.2":"욕조가 있는 욕실","chip.bathroom.3":"스파처럼 밝은 욕실","chip.bathroom.4":"샤워 부스가 있는 작은 욕실",
 "chip.dining.1":"4인용 다이닝룸","chip.dining.2":"아늑한 식사 공간","chip.dining.3":"바 카운터가 있는 다이닝룸","chip.dining.4":"원목 미니멀 다이닝룸",
 "chip.study.1":"시험공부 하기 좋은 조용한 서재","chip.study.2":"책장이 많은 홈 오피스","chip.study.3":"독서 의자가 있는 서재","chip.study.4":"식물이 있는 미니멀 서재",
 "chip.oneroom.1":"주방과 책상이 있는 원룸","chip.oneroom.2":"넓어 보이는 원룸","chip.oneroom.3":"예산이 적은 학생 원룸","chip.oneroom.4":"잠자는 공간이 분리된 원룸",
 "share.title":"공유","share.linkTitle":"링크 공유","share.offText":"링크가 있는 사람은 누구나 이 방을 3D로 보고, 걸어 다니고, 가구 목록을 볼 수 있어요. 바꿀 수는 없어요.",
 "share.onText":"이 방을 공유하고 있어요. 링크가 있으면 누구나 볼 수 있어요. 공유 중지를 누르면 링크가 꺼져요.","share.guest":"방 링크를 공유하려면 로그인하세요. 사진은 지금도 저장할 수 있어요.",
 "share.make":"링크 만들기","share.copy":"복사","share.send":"보내기…","share.stop":"공유 중지","share.made":"링크를 만들었어요. 복사해서 보내세요.","share.copied":"링크를 복사했어요.",
 "share.stopped":"공유를 껐어요. 예전 링크는 더 이상 열리지 않아요.","share.sendText":"Roomize로 만든 내 방 배치 좀 봐 줘","share.picTitle":"사진 저장",
 "share.picText":"방 크기와 합계가 들어간 사진을 채팅으로 보낼 수 있어요.","share.pic3d":"3D 사진","share.picPlan":"평면도",
 "share.pieces":"가구 {n}개","share.by":"{name}님이 공유한 방","share.byAnon":"공유된 방","share.cta":"Roomize로 내 방 꾸미기",
 "share.gone":"공유된 방을 열 수 없어요. 주인이 공유를 멈췄을 수 있어요.",
 "shop.find":"찾아보기","shop.searching":"“{q}” 검색:","shop.aria":"{store}에서 {q} 검색 (새 탭)",
 "ruler.title":"치수 보기","ruler.hintShort":"가구를 누르면 치수가 보여요","ruler.hint":"가구를 누르면 크기와 벽, 가장 가까운 가구까지의 거리가 보여요.",
 "rooms.menu":"홈",
 "home.hi":"{name}님, 다시 오셨네요","home.hiGuest":"Roomize에 오신 걸 환영해요","home.lead":"원하는 방을 글로 설명해 주세요. Roomize가 실제 크기의 3D로 꾸며 드려요.",
 "home.ph":"예: 식물이 많고 창가에 큰 책상이 있는 아늑한 공부방","home.budget":"예산","home.go":"내 방 디자인하기","home.rooms":"내 방",
 "home.newEmpty":"빈 방 만들기","home.continue":"이어서 편집하기","home.needPrompt":"먼저 원하는 방을 적어 주세요.",
 "home.guest":"게스트는 방 하나만 쓸 수 있어요. 로그인하거나 계정을 만들면 여러 방을 온라인에 저장할 수 있어요.","rooms.title":"내 방 목록","rooms.count":"방 {n}개 / 최대 {max}개","rooms.new":"+ 새 방","rooms.first":"내 방","rooms.newName":"새 방",
 "rooms.copy":"{name} (사본)","rooms.current":"현재 방","rooms.open":"열기","rooms.rename":"이름 바꾸기","rooms.duplicate":"복제","rooms.delete":"삭제","rooms.save":"저장",
 "rooms.delText":"\u2018{name}\u2019을(를) 삭제할까요? 되돌릴 수 없어요.","rooms.meta":"{w} \u00d7 {l} {u} \u00b7 가구 {n}개 \u00b7 {price}","rooms.edited":"{date} 수정",
 "rooms.full":"방은 최대 {max}개까지 저장할 수 있어요. 하나를 삭제하면 새로 만들 수 있어요.","rooms.guest":"계정에 여러 방을 저장하려면 로그인하거나 계정을 만들어 주세요.",
 "rooms.loading":"방 목록을 불러오는 중\u2026","rooms.failed":"방을 불러오거나 저장하지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.","rooms.nameTaken":"같은 이름의 방이 이미 있어요.",
 "rooms.nameEmpty":"방 이름을 입력해 주세요.","st.roomOpened":"\u2018{name}\u2019을(를) 열었어요.","st.roomNew":"\u2018{name}\u2019을(를) 시작했어요.",
 "err.not_granted":"Roomize가 Claude를 사용하려면 권한이 필요해요. 대신 기본 배치를 보여 드릴게요.","err.sampling_disabled":"이 계정에서는 Claude를 사용할 수 없어요. 대신 기본 배치를 보여 드릴게요.",
 "err.rate_limited":"짧은 시간에 너무 많이 요청했어요. 1분 뒤에 다시 시도해 주세요.","err.session_expired":"세션이 만료됐어요. AI로 디자인하려면 다시 로그인해 주세요.",
 "err.refused":"Claude가 이 요청을 디자인하지 못했어요. 방을 다르게 설명해 보세요.","err.invalid_json":"디자인이 불완전하게 왔어요. '내 방 디자인하기'를 다시 눌러 주세요.",
 "err.empty_completion":"디자인이 비어 있어요. 더 짧게 설명해 보세요.",
 "st.over":"이 디자인은 예산을 {v} 넘어요. '예산에 맞추기'를 눌러 줄여 보세요.","st.placed":"가구 {n}개를 배치했어요. 끌어서 조정해 보세요.","st.placedTotal":"가구 {n}개, 총 {v}를 배치했어요. 끌어서 조정해 보세요.",
 "st.stopped":"중지했어요. 이전 배치는 그대로예요.","st.failed":"Claude에 연결하지 못했어요. '내 방 디자인하기'를 다시 눌러 주세요.",
 "st.offline":"AI 디자인은 Claude 앱에서 Roomize를 열었을 때 작동해요. 설명에 맞는 기본 배치를 보여 드릴게요.",
 "st.stillOver":"아직 예산을 넘어요. 큰 가구를 빼거나 예산을 늘려 보세요.","st.trimmed":"가구 {n}개를 줄여 예산 안에 들어왔어요.",
 "st.resume":"이전에 하던 방을 불러왔어요.","st.example":"예시 방이에요. 원하는 방을 설명하고 '내 방 디자인하기'를 눌러 보세요.","st.welcome":"{name}님, 반가워요.",
 "st.describe":"원하는 방을 설명하고 '내 방 디자인하기'를 눌러 보세요.","st.reset":"방을 초기화했어요. 되돌리기를 누르면 이전 배치로 돌아가요.",
 "tip.cut":"{b} 예산에 맞추려고 {list}을(를) 뺐어요.","tip.and":", ","tip.swap":"더블 침대(싱글로 교체)",
 "item.bed_double":"더블 침대","item.bed_single":"싱글 침대","item.nightstand":"협탁","item.desk":"책상","item.office_chair":"책상 의자","item.sofa":"소파","item.armchair":"암체어",
 "item.coffee_table":"커피 테이블","item.tv_stand":"TV 장 + TV","item.wardrobe":"옷장","item.bookshelf":"큐브 수납장","item.dresser":"서랍장","item.dining_table":"식탁",
 "item.dining_chair":"식탁 의자","item.rug":"러그","item.plant":"식물","item.floor_lamp":"플로어 스탠드","item.beanbag":"빈백","item.wall_tv":"벽걸이 TV",
 "prod.bed_double":"린든 더블 침대 + 매트리스","prod.bed_single":"린든 싱글 침대 + 매트리스","prod.nightstand":"오크 협탁","prod.desk":"오크 공부 책상 120cm",
 "prod.office_chair":"에르고 메시 책상 의자","prod.sofa":"헤이븐 3인 소파","prod.armchair":"월넛 라운지 암체어","prod.coffee_table":"투톤 오크 커피 테이블",
 "prod.tv_stand":"슬랫 미디어 콘솔 + 55인치 TV","prod.wardrobe":"2도어 키 큰 옷장","prod.bookshelf":"오크 큐브 수납장 (수납함 포함)","prod.dresser":"3단 서랍장",
 "prod.dining_table":"오크 식탁 140cm","prod.dining_chair":"패브릭 식탁 의자","prod.rug":"울 직조 러그","prod.plant":"싱고니움 화분","prod.floor_lamp":"리넨 플로어 스탠드","prod.beanbag":"코듀로이 빈백","prod.wall_tv":"55인치 벽걸이 TV + 브래킷",
 "sw.0":"리넨 화이트","sw.1":"샌드","sw.2":"오크","sw.3":"월넛","sw.4":"슬레이트 블루","sw.5":"데님","sw.6":"세이지","sw.7":"테라코타","sw.8":"머스터드","sw.9":"차콜",
 "preset.study.name":"아늑한 공부방 겸 침실","preset.study.1":"침대를 왼쪽 벽에 붙여 문에서 들어오는 길을 비웠어요.","preset.study.2":"책상이 창문을 향해 있어 낮에는 자연광 아래서 공부할 수 있어요.","preset.study.3":"키 큰 수납장은 침대에서 먼 오른쪽 벽에 두었어요.",
 "preset.gaming.name":"독서 공간이 있는 게이밍 방","preset.gaming.1":"책상을 옆벽에 두어 창문 빛이 화면에 비치지 않아요.","preset.gaming.2":"빈백과 TV로 콘솔 게임과 독서를 위한 공간을 따로 만들었어요.","preset.gaming.3":"어두운 벽 색이 밤에 화면을 볼 때 눈을 편하게 해 줘요.",
 "preset.living.name":"영화 보는 거실","preset.living.1":"소파가 약 2.5m 떨어진 TV를 정면으로 바라봐요.","preset.living.2":"암체어는 TV와 창문을 모두 향하도록 비스듬히 두었어요.","preset.living.3":"큰 러그가 앉는 공간을 하나로 묶어 줘요.",
 "preset.minimal.name":"미니멀한 일본식 침실","preset.minimal.1":"가구를 최소로 두어 바닥이 넓고 차분한 느낌이에요.","preset.minimal.2":"낮은 원목과 부드러운 중간색으로 색을 절제했어요.","preset.minimal.3":"대칭을 위해 침대를 창문 쪽 벽 가운데에 두었어요.",
 "ai.lang":"Write the \"name\" and \"tips\" in natural Korean (한국어)."
}};
const lang = () => settings.lang;
function t(key, vars){
  let s = STR[lang()][key];
  if(s === undefined) s = STR.en[key];
  if(s === undefined) return key;
  if(vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] !== undefined ? vars[k] : m);
  return s;
}
const tn = (key, n, vars) => t(n === 1 && STR[lang()][key + ".one"] !== undefined ? key + ".one" : key, Object.assign({n}, vars || {}));
const itemName = type => t("item." + type);
const prodName = type => t("prod." + type);
function applyLangDom(){
  document.documentElement.lang = lang();
  for(const el of document.querySelectorAll("[data-i18n]")) el.textContent = t(el.dataset.i18n);
  for(const el of document.querySelectorAll("[data-i18n-ph]")) el.placeholder = t(el.dataset.i18nPh);
  for(const el of document.querySelectorAll("[data-i18n-aria]")) el.setAttribute("aria-label", t(el.dataset.i18nAria));
  for(const el of document.querySelectorAll("[data-i18n-title]")) el.title = t(el.dataset.i18nTitle);
  for(const b of document.querySelectorAll(".langsw [data-lang]")) b.setAttribute("aria-pressed", String(b.dataset.lang === lang()));
}


/* ---------- Built-in layouts (used offline and on first open) ---------- */
function preset(kind){
  const W = state.room.w, L = state.room.l;
  const P = {
    study:{name:"Cozy study bedroom", wall:"#dfe5dc", floor:"wood_light", items:[
      {type:"rug", x:W*0.58, z:L*0.52, rot:0, color:"#c9b29a", w:1.8, d:1.3},
      {type:"bed_double", x:1.05, z:1.45, rot:90, color:"#7d8fa3"},
      {type:"nightstand", x:0.2, z:0.35, rot:90, color:"#a9825a"},
      {type:"desk", x:W-0.75, z:0.3, rot:0, color:"#b8926a"},
      {type:"office_chair", x:W-0.75, z:0.9, rot:180, color:"#3b3f47"},
      {type:"plant", x:2.0, z:L-1.0, rot:0, color:"#4f7a4a"},
      {type:"bookshelf", x:W-0.19, z:L-1.95, rot:270, color:"#a9825a"},
      {type:"wardrobe", x:W-0.3, z:L-0.75, rot:270, color:"#ece8e1"},
      {type:"floor_lamp", x:0.25, z:2.6, rot:0, color:"#e8dcc0"},
      ],
      tips:["The bed sits on the left wall so the path from the door stays open.","The desk faces the window, so you work in daylight.","Tall storage lives on the right wall, away from the bed."]},
    gaming:{name:"Gaming room with a reading corner", wall:"#3a404d", floor:"wood_dark", items:[
      {type:"rug", x:1.2, z:2.3, rot:0, color:"#5a4a6b", w:1.6, d:1.4},
      {type:"bed_single", x:1.0, z:0.8, rot:90, color:"#2f3a4f"},
      {type:"desk", x:W-0.3, z:1.5, rot:270, color:"#2b2d31"},
      {type:"office_chair", x:W-0.95, z:1.5, rot:90, color:"#b3413a"},
      {type:"tv_stand", x:0.21, z:2.4, rot:90, color:"#2b2d31"},
      {type:"beanbag", x:1.55, z:2.4, rot:270, color:"#d9a441"},
      {type:"bookshelf", x:W-0.6, z:L-0.15, rot:180, color:"#2b2d31"},
      {type:"floor_lamp", x:W-0.25, z:L-1.45, rot:0, color:"#d9c9a3"},
      {type:"plant", x:W-0.3, z:0.3, rot:0, color:"#4f7a4a"}],
      tips:["The desk is on the side wall, so the window doesn't glare on your screen.","The beanbag and TV make a separate zone for console games and reading.","Dark walls keep screens easy on the eyes at night."]},
    living:{name:"Movie-night living room", wall:"#e6e0d6", floor:"wood_light", items:[
      {type:"rug", x:1.55, z:L/2, rot:90, color:"#b7a48c", w:2.2, d:1.8},
      {type:"sofa", x:0.45, z:L/2-0.1, rot:90, color:"#6f7f8f"},
      {type:"coffee_table", x:1.35, z:L/2-0.1, rot:90, color:"#9a7553"},
      {type:"tv_stand", x:W-0.21, z:L/2-0.1, rot:270, color:"#3b3f47"},
      {type:"armchair", x:1.7, z:0.6, rot:20, color:"#c46a4a"},
      {type:"floor_lamp", x:0.25, z:L/2-1.35, rot:0, color:"#e8dcc0"},
      {type:"bookshelf", x:W-0.19, z:0.6, rot:270, color:"#a9825a"},
      {type:"plant", x:W-0.3, z:L-0.35, rot:0, color:"#4f7a4a"}],
      tips:["The sofa faces the TV straight on, about 2.5 m away.","The armchair angles toward both the TV and the window.","A big rug ties the seating together into one zone."]},
    minimal:{name:"Minimal Japanese bedroom", wall:"#efece6", floor:"wood_light", items:[
      {type:"bed_double", x:W/2, z:1.05, rot:0, color:"#d9d2c5"},
      {type:"nightstand", x:W/2-1.08, z:0.25, rot:0, color:"#b8926a"},
      {type:"nightstand", x:W/2+1.08, z:0.25, rot:0, color:"#b8926a"},
      {type:"rug", x:W/2, z:2.7, rot:0, color:"#cbbfae", w:1.6, d:1.0},
      {type:"dresser", x:W-0.23, z:2.8, rot:270, color:"#ece8e1"},
      {type:"plant", x:W-0.35, z:L-0.4, rot:0, color:"#5c7d52"}],
      tips:["Very few pieces leave lots of open floor, which makes the room feel calm.","Low natural wood and soft neutrals keep the palette quiet.","The bed is centered on the window wall for symmetry."]}
  };
  Object.assign(P, {
    kitchen:{name:"Compact kitchen", wall:"#eef0ec", floor:"concrete", items:[
      {type:"fridge", x:0.32, z:0.36, rot:0, color:"#d9dcdf"},
      {type:"sink_counter", x:1.15, z:0.3, rot:0, color:"#e9e5dd", w:1.0, d:0.6},
      {type:"cooktop_counter", x:Math.max(2.0, W - 0.37), z:0.3, rot:0, color:"#e9e5dd", w:0.7, d:0.6},
      {type:"dining_table", x:W - 0.4, z:L - 0.8, rot:90, color:"#a9825a"},
      {type:"dining_chair", x:W - 1.09, z:L - 1.15, rot:90, color:"#a9825a"},
      {type:"dining_chair", x:W - 1.09, z:L - 0.45, rot:90, color:"#a9825a"}],
      tips:["The fridge, sink and cooktop sit in one line, so cooking moves in a short path.","The sink is between the fridge and the cooktop: wash, then cook.","The table stands along the side wall, so the path from the door to the counter stays open."]},
    bathroom:{name:"Tidy bathroom", wall:"#e8eef0", floor:"concrete", items:[
      {type:"washer", x:0.3, z:0.3, rot:0, color:"#f2f2f0"},
      {type:"toilet", x:0.95, z:0.35, rot:0, color:"#f4f4f2"},
      {type:"vanity", x:W - 0.33, z:0.23, rot:0, color:"#f4f4f2"},
      {type:"mirror_cabinet", x:W - 0.33, z:0.075, rot:0, color:"#f3f3f1"},
      {type:"shower", x:W - 0.45, z:L - 0.45, rot:180, color:"#cfd8dc"},
      {type:"towel_rack", x:0.05, z:1.0, rot:90, color:"#d9cbb5"}],
      tips:["The toilet and washbasin share the back wall, so the plumbing stays together.","The shower sits in the far corner, clear of the door's swing.","The washer sits beside the toilet, with room in front to open its door."]},
    dining:{name:"Warm dining room", wall:"#ece6dc", floor:"wood_light", items:[
      {type:"rug", x:W/2, z:L/2, rot:0, color:"#c9b29a", w:2.0, d:1.6},
      {type:"dining_table", x:W/2, z:L/2, rot:0, color:"#a9825a"},
      {type:"dining_chair", x:W/2 - 0.35, z:L/2 - 0.7, rot:0, color:"#6f7f8f"},
      {type:"dining_chair", x:W/2 + 0.35, z:L/2 - 0.7, rot:0, color:"#6f7f8f"},
      {type:"dining_chair", x:W/2 - 0.35, z:L/2 + 0.7, rot:180, color:"#6f7f8f"},
      {type:"dining_chair", x:W/2 + 0.35, z:L/2 + 0.7, rot:180, color:"#6f7f8f"},
      {type:"drawer_shelf", x:W - 0.25, z:L/2, rot:270, color:"#a9825a"},
      {type:"plant", x:0.35, z:0.35, rot:0, color:"#4f7a4a"},
      {type:"floor_lamp", x:0.25, z:L - 0.3, rot:0, color:"#e8dcc0"}],
      tips:["The table sits in the middle, so every chair can slide out.","A rug under the table marks the dining area.","Storage on the side wall keeps plates and glasses close."]},
    oneroom:{name:"Cosy one-room flat", wall:"#e6e8e1", floor:"wood_light", items:[
      {type:"bed_single", x:1.0, z:0.6, rot:90, color:"#7d8fa3"},
      {type:"desk", x:Math.max(2.65, W - 0.65), z:0.3, rot:0, color:"#b8926a"},
      {type:"office_chair", x:Math.max(2.65, W - 0.65), z:0.85, rot:180, color:"#3b3f47"},
      {type:"wardrobe", x:0.3, z:2.0, rot:90, color:"#ece8e1"},
      {type:"sink_counter", x:W - 0.3, z:L - 1.5, rot:270, color:"#e9e5dd", w:1.0, d:0.6},
      {type:"cooktop_counter", x:W - 0.3, z:L - 2.4, rot:270, color:"#e9e5dd", w:0.8, d:0.6},
      {type:"fridge", x:W - 0.34, z:L - 0.6, rot:270, color:"#d9dcdf"},
      {type:"rug", x:W/2 - 0.3, z:L/2, rot:0, color:"#c9b29a", w:1.4, d:1.0},
      {type:"plant", x:0.35, z:L - 1.6, rot:0, color:"#4f7a4a"}],
      tips:["The kitchen runs along one wall near the door, so cooking smells stay away from the bed.","The bed and desk share the quiet back half of the room.","One small rug keeps the middle open for walking."]}
  });
  const key = P[kind] ? kind : "study";
  return Object.assign({preset:key}, P[key]);
}
// a room type with its own starter layout wins; bedrooms still follow the words you typed
const KIND_PRESET = {kitchen:"kitchen", bathroom:"bathroom", dining:"dining", oneroom:"oneroom", living:"living", study:"study"};
function pickPreset(text){
  const q = text.toLowerCase();
  if(KIND_PRESET[roomKind()]) return KIND_PRESET[roomKind()];
  if(/kitchen|cook|주방|부엌|요리/.test(q)) return "kitchen";
  if(/bath|toilet|shower|욕실|화장실|샤워/.test(q)) return "bathroom";
  if(/dining|식당|다이닝|식탁/.test(q)) return "dining";
  if(/game|gaming|pc|stream|console|게임|게이밍|컴퓨터|콘솔/.test(q)) return "gaming";
  if(/living|sofa|couch|tv|movie|lounge|거실|소파|영화|티비/.test(q)) return "living";
  if(/minimal|japan|zen|calm|simple|clean|미니멀|일본|심플|깔끔|차분/.test(q)) return "minimal";
  return "study";
}
function applyDesign(d, keepRoomColors){
  state.name = String(d.name||"Your room").slice(0,60);
  if(!keepRoomColors){
    if(isHex(d.wall)) state.room.wall = d.wall;
    if(FLOORS.includes(d.floor)){ state.room.floor = d.floor; state.room.floorColor = isHex(d.floorColor) ? d.floorColor : null; }
  }
  state.tips = Array.isArray(d.tips) ? d.tips.filter(s=>typeof s==="string").slice(0,3) : [];
  state.preset = d.preset || null; state.cut = []; state.notesLang = null; state.notesTr = {};
  state.items = (Array.isArray(d.items)?d.items:[]).slice(0,30).map(normItem).filter(Boolean);
}

/* ---------- Three.js scene ---------- */
THREE.ColorManagement.legacyMode = false;
const stage = $("stage");
const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});
renderer.setClearColor(0x000000, 0);
renderer.setPixelRatio(settings.quality === "high" ? Math.min(window.devicePixelRatio||1, 2) : 1);
renderer.shadowMap.enabled = settings.quality === "high";
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
stage.prepend(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.05, 100);
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI*0.49;
controls.minDistance = 1.5;
controls.maxDistance = 20;

// Soft image-based light gives every surface believable reflections and bounce
function roomEnv(r){ const p = new THREE.PMREMGenerator(r); const t = p.fromScene(new THREE.RoomEnvironment(), 0.04).texture; p.dispose(); return t; }
scene.environment = roomEnv(renderer);
scene.add(new THREE.HemisphereLight(0xfff6ea, 0x6b5a48, 0.22));
const fill = new THREE.DirectionalLight(0xfff8f0, 0.3); fill.position.set(2, 5, 4); scene.add(fill);
// Daylight comes in through the window on the back wall
const sun = new THREE.DirectionalLight(0xffe6c4, 2.2);
sun.castShadow = true;
sun.shadow.mapSize.set(2048,2048);
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.03;
const sc = sun.shadow.camera; sc.left=-7; sc.right=7; sc.top=7; sc.bottom=-7; sc.near=0.5; sc.far=30;
scene.add(sun, sun.target);

const roomGroup = new THREE.Group(), itemsGroup = new THREE.Group();
scene.add(roomGroup, itemsGroup);
const walls = {};
let selBox = null;

function readTheme(){
  const cs = getComputedStyle(document.documentElement);
  // The stage background (drafting grid) shows through the transparent canvas
  if(selBox) selBox.material.color.set(cs.getPropertyValue("--olive").trim() || "#5d6a37");
}
readTheme();
try{ matchMedia("(prefers-color-scheme: dark)").addEventListener("change", readTheme); }catch(e){}
new MutationObserver(readTheme).observe(document.documentElement, {attributes:true, attributeFilter:["data-theme"]});

function rng(seed){ let s = 0; for(const ch of String(seed)) s = (s*31 + ch.charCodeAt(0))>>>0; return () => ((s = (s*1664525 + 1013904223)>>>0) / 4294967296); }

/* Shared surface textures: a fabric weave (bump) and a wood grain (tinted by each piece's colour) */
function canvasTex(size, draw, srgb){
  const cv = document.createElement("canvas"); cv.width = cv.height = size;
  draw(cv.getContext("2d"), size);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  if(srgb) t.encoding = THREE.sRGBEncoding;
  return t;
}
const WEAVE = canvasTex(128, (x, n) => {
  const r = rng("weave");
  x.fillStyle = "#808080"; x.fillRect(0,0,n,n);
  for(let i=0;i<n;i+=2){
    x.fillStyle = `rgba(255,255,255,${0.10+r()*0.08})`; x.fillRect(0,i,n,1);
    x.fillStyle = `rgba(0,0,0,${0.10+r()*0.08})`; x.fillRect(i,0,1,n);
  }
  for(let k=0;k<1500;k++){ const v = r() < .5 ? 0 : 255; x.fillStyle = `rgba(${v},${v},${v},.12)`; x.fillRect(r()*n, r()*n, 1, 1); }
});
WEAVE.repeat.set(8,8);
const GRAIN = canvasTex(512, (x, n) => {
  const r = rng("grain");
  x.fillStyle = "#ffffff"; x.fillRect(0,0,n,n);
  for(let i=0;i<220;i++){
    const y = r()*n, amp = 2+r()*6, f = 0.004+r()*0.01, ph = r()*6;
    x.strokeStyle = `rgba(80,50,20,${0.03+r()*0.07})`; x.lineWidth = 0.6+r()*1.6;
    x.beginPath();
    for(let px=0; px<=n; px+=8){ const yy = y + Math.sin(px*f+ph)*amp; px ? x.lineTo(px,yy) : x.moveTo(px,yy); }
    x.stroke();
  }
}, true);

function mat(c, o={}){
  const m = new THREE.MeshStandardMaterial({color:new THREE.Color(c), roughness:o.r ?? 0.8, metalness:o.m ?? 0,
    emissive:new THREE.Color(o.e || "#000000"), emissiveIntensity:o.ei ?? 1});
  if(o.fab){ m.bumpMap = WEAVE; m.bumpScale = 0.1; m.roughness = o.r ?? 0.95; m.userData.sharedMaps = true; }
  if(o.wood){ m.map = GRAIN; m.roughness = o.r ?? 0.6; m.userData.sharedMaps = true; }
  if(o.env !== undefined) m.envMapIntensity = o.env;
  return m;
}
const WOOD = {wood:true}, FAB = {fab:true};
const CORNERS = [[-1,-1],[1,-1],[-1,1],[1,1]];
function shade(hex, amt){
  const c = new THREE.Color(hex), hsl = {}; c.getHSL(hsl);
  c.setHSL(hsl.h, hsl.s, clamp(hsl.l+amt, 0, 1)); return c;
}
function B(g,w,h,d,c,x,y,z,o){
  const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), mat(c,o));
  m.position.set(x,y,z); m.castShadow = !(o && o.noCast); m.receiveShadow = true; g.add(m); return m;
}
// Rounded box: soft edges for upholstery, mattresses and table tops
function RB(g,w,h,d,c,x,y,z,o,r=0.03){
  const rr = Math.max(0.002, Math.min(r, w/2-0.001, h/2-0.001, d/2-0.001));
  const m = new THREE.Mesh(new THREE.RoundedBoxGeometry(w,h,d,3,rr), mat(c,o));
  m.position.set(x,y,z); m.castShadow = !(o && o.noCast); m.receiveShadow = true; g.add(m); return m;
}
function C(g,rt,rb,h,c,x,y,z,o){
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,24,1,!!(o&&o.open)), mat(c,o));
  m.position.set(x,y,z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
}
function S(g,r,c,x,y,z,sx=1,sy=1,sz=1,o){
  const m = new THREE.Mesh(new THREE.SphereGeometry(r,24,16), mat(c,o));
  m.position.set(x,y,z); m.scale.set(sx,sy,sz); m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
}
function taperedLegs(g,w,d,inset,h,c,top=0.024,bottom=0.016){
  for(const [sx,sz] of CORNERS) C(g,top,bottom,h,c,sx*(w/2-inset),h/2,sz*(d/2-inset),WOOD);
}
function bedsideLamp(g,y,z){
  C(g,0.06,0.075,0.2,"#e6dfd3",0,y+0.1,z,{r:0.35});
  C(g,0.09,0.13,0.17,"#f3e6c8",0,y+0.29,z,{e:"#ffcf8a",ei:0.5,open:true,fab:true});
}
function tvOnTop(g,y,d){
  const tw = 1.23, th = 0.71, z = -d/2 + 0.12;
  RB(g,0.34,0.012,0.18,"#26272b",0,y+0.006,z,{m:0.6,r:0.35},0.005);
  B(g,0.05,0.07,0.03,"#26272b",0,y+0.045,z-0.02,{m:0.6,r:0.35});
  RB(g,tw,th,0.032,"#111216",0,y+0.08+th/2,z-0.02,{m:0.3,r:0.28},0.006);
  B(g,tw-0.02,th-0.02,0.002,"#070a10",0,y+0.08+th/2,z-0.003,{e:"#1c2c44",ei:0.6,r:0.15,noCast:true});
}

/* Drawn furniture: used directly, and as the stand-in while a real model loads */
const DRAWN = {
  bed_double(g,w,d,c){ bed(g,w,d,c); },
  bed_single(g,w,d,c){ bed(g,w,d,c); },
  nightstand(g,w,d,c){
    RB(g,w,0.47,d,c,0,0.31,0,WOOD,0.012);
    B(g,w*0.86,0.008,0.004,shade(c,-0.3),0,0.36,d/2+0.002);
    taperedLegs(g,w,d,0.05,0.075,shade(c,-0.2),0.018,0.012);
    bedsideLamp(g,0.545,-0.06);
  },
  desk(g,w,d,c){
    RB(g,w,0.035,d,c,0,0.735,0,WOOD,0.008);
    for(const [sx,sz] of CORNERS) B(g,0.04,0.72,0.04,shade(c,-0.2),sx*(w/2-0.05),0.36,sz*(d/2-0.05),WOOD);
    C(g,0.09,0.1,0.012,"#2b2d31",0,0.758,-d/2+0.16,{m:0.5,r:0.4});
    B(g,0.035,0.2,0.025,"#2b2d31",0,0.86,-d/2+0.15,{m:0.5,r:0.4});
    RB(g,0.62,0.37,0.025,"#111216",0,1.13,-d/2+0.17,{m:0.2,r:0.3},0.006);
    B(g,0.59,0.34,0.002,"#070a10",0,1.13,-d/2+0.184,{e:"#30507a",ei:0.6,r:0.2,noCast:true});
    RB(g,0.44,0.018,0.14,"#d9dade",0,0.762,0.07,{r:0.5},0.006);
    RB(g,0.065,0.022,0.11,"#d9dade",0.3,0.763,0.09,{r:0.4},0.011);
  },
  office_chair(g,w,d,c){
    RB(g,0.5,0.09,0.48,c,0,0.49,0.02,FAB,0.04);
    const back = RB(g,0.46,0.6,0.07,c,0,0.87,-0.21,FAB,0.035); back.rotation.x = -0.08;
    C(g,0.024,0.03,0.4,"#3d3f44",0,0.25,0,{m:0.6,r:0.35});
    for(let i=0;i<5;i++){
      const a = i/5*Math.PI*2;
      const leg = B(g,0.3,0.03,0.045,"#3d3f44",Math.cos(a)*0.15,0.06,Math.sin(a)*0.15,{m:0.6,r:0.35}); leg.rotation.y = -a;
      S(g,0.028,"#1d1e21",Math.cos(a)*0.29,0.028,Math.sin(a)*0.29);
    }
    for(const sx of [-1,1]){
      RB(g,0.05,0.03,0.28,"#3d3f44",sx*0.27,0.68,0,{r:0.4},0.012);
      B(g,0.025,0.16,0.025,"#3d3f44",sx*0.27,0.6,-0.08,{m:0.5,r:0.4});
    }
  },
  sofa(g,w,d,c){ sofa(g,w,d,c, w>1.5?3:2); },
  armchair(g,w,d,c){ sofa(g,w,d,c,1); },
  coffee_table(g,w,d,c){
    RB(g,w,0.04,d,c,0,0.37,0,WOOD,0.012);
    RB(g,w*0.9,0.02,d*0.82,shade(c,-0.1),0,0.12,0,WOOD,0.006);
    taperedLegs(g,w,d,0.06,0.35,shade(c,-0.25),0.02,0.014);
  },
  tv_stand(g,w,d,c){
    RB(g,w,0.4,d,c,0,0.25,0,WOOD,0.012);
    B(g,0.006,0.34,0.004,shade(c,-0.3),0,0.25,d/2+0.002);
    taperedLegs(g,w,d,0.08,0.05,"#2a2a2d",0.012,0.01);
    tvOnTop(g,0.45,d);
  },
  wardrobe(g,w,d,c,h){
    RB(g,w,h-0.06,d,c,0,h/2+0.03,0,{r:0.55},0.012);
    B(g,0.005,h-0.16,0.005,shade(c,-0.2),0,h/2+0.03,d/2+0.002);
    B(g,w-0.04,0.06,d-0.06,shade(c,-0.18),0,0.03,0);
    for(const sx of [-1,1]) C(g,0.008,0.008,0.42,"#a4a6aa",sx*0.06,h*0.52,d/2+0.03,{m:0.85,r:0.25});
  },
  bookshelf(g,w,d,c,h){
    const dark = shade(c,-0.12);
    for(const sx of [-1,1]) RB(g,0.03,h,d,c,sx*(w/2-0.015),h/2,0,WOOD,0.006);
    B(g,w,h,0.012,dark,0,h/2,-d/2+0.006,WOOD);
    const levels = 5, gap = (h-0.03)/levels, r = rng(g.userData.id || "b");
    const pal = ["#8c3b3b","#2f4f6f","#d9a441","#3f6b4f","#e7e2d6","#5b4a6e","#b8644a"];
    for(let i=0;i<=levels;i++) B(g,w-0.06,0.025,d,c,0,0.015+i*gap,0,WOOD);
    for(let i=0;i<levels;i++){
      let x = -w/2+0.05;
      while(x < w/2-0.1){
        const bw = 0.025+r()*0.035, bh = Math.min(gap-0.06, 0.17+r()*0.12);
        if(r()<0.12){ x += 0.05; continue; }
        RB(g,bw,bh,d*0.75,pal[Math.floor(r()*pal.length)],x+bw/2,0.028+i*gap+bh/2,0.01,{r:0.7},0.004);
        x += bw+0.004;
      }
    }
  },
  bookcase(g,w,d,c,h){
    const dark = shade(c,-0.15), back = shade(c,-0.06), side = 0.022;
    for(const sx of [-1,1]) RB(g,side,h,d,c,sx*(w/2-side/2),h/2,0,WOOD,0.005);
    B(g,w,0.012,0.012,dark,0,h/2,-d/2+0.006,WOOD);
    B(g,w-side*2,h-0.08,0.008,back,0,h/2,-d/2+0.006,WOOD);
    RB(g,w+0.01,0.025,d+0.01,c,0,h-0.0125,0,WOOD,0.005);
    B(g,w-side*2,0.07,d-0.02,dark,0,0.035,0.0,WOOD);
    const levels = 5, inner = w - side*2, bottom = 0.07, gap = (h - bottom - 0.025)/levels, r = rng(g.userData.id || "bc");
    const pal = ["#7a2e2e","#2f4f6f","#c9973b","#3f6b4f","#e7e2d6","#5b4a6e","#a8573f","#1f2a36","#8a8f5c","#d7c7a5"];
    for(let i=1;i<levels;i++) B(g,inner,0.018,d-0.02,c,0,bottom+i*gap,0.0,WOOD);
    for(let i=0;i<levels;i++){
      const y0 = bottom + i*gap + (i ? 0.009 : 0), room = gap - 0.03;
      let x = -inner/2 + 0.012;
      while(x < inner/2 - 0.03){
        const pick = r();
        if(pick < 0.08){ x += 0.04 + r()*0.06; continue; }
        if(pick < 0.2 && x < inner/2 - 0.2){
          // a small stack lying flat
          let y = y0; const n = 2 + Math.floor(r()*3), sw = 0.16 + r()*0.05;
          for(let k=0;k<n;k++){ const t = 0.025 + r()*0.015; RB(g,sw - k*0.01,t,d*0.7,pal[Math.floor(r()*pal.length)],x+sw/2,y+t/2,0.01,{r:0.75},0.003); y += t; }
          x += sw + 0.01; continue;
        }
        const bw = 0.018 + r()*0.03, bh = Math.min(room, 0.16 + r()*0.13), col = pal[Math.floor(r()*pal.length)];
        const bk = RB(g,bw,bh,d*(0.62 + r()*0.18),col,x+bw/2,y0+bh/2,0.012,{r:0.72},0.003);
        // a band on the spine, like a title
        if(r() < 0.6) B(g,bw*0.82,0.014,0.002,shade(col,0.28),x+bw/2,y0+bh*0.72,0.012 + d*0.36,{r:0.6,noCast:true});
        if(r() < 0.07 && x < inner/2 - 0.12){ bk.rotation.z = -0.32; bk.position.x += bh*0.15; bk.position.y -= bh*0.03; x += bh*0.3; }
        x += bw + 0.003;
      }
    }
  },
  dresser(g,w,d,c){
    RB(g,w,0.72,d,c,0,0.45,0,WOOD,0.012);
    taperedLegs(g,w,d,0.06,0.09,shade(c,-0.3),0.02,0.013);
    for(let i=0;i<3;i++){
      const y = 0.21 + i*0.235;
      if(i) B(g,w*0.94,0.006,0.004,shade(c,-0.3),0,y-0.117,d/2+0.002);
      for(const sx of [-1,1]) S(g,0.018,"#b08d57",sx*w*0.22,y,d/2+0.014,1,1,1,{m:0.85,r:0.3});
    }
  },
  dining_table(g,w,d,c){
    RB(g,w,0.045,d,c,0,0.735,0,WOOD,0.012);
    taperedLegs(g,w,d,0.09,0.715,shade(c,-0.15),0.03,0.02);
  },
  dining_chair(g,w,d,c){
    RB(g,0.44,0.06,0.44,c,0,0.46,0.02,FAB,0.025);
    taperedLegs(g,0.4,0.42,0.02,0.44,shade(c,-0.25),0.018,0.012);
    const back = RB(g,0.42,0.4,0.05,c,0,0.73,-0.18,FAB,0.025); back.rotation.x = -0.1;
  },
  rug(g,w,d,c){
    const a = B(g,w,0.012,d,c,0,0.006,0,{noCast:true,fab:true,r:1}); a.material.bumpScale = 0.6;
    B(g,w-0.16,0.013,d-0.16,shade(c,0.07),0,0.007,0,{noCast:true,fab:true,r:1});
  },
  plant(g,w,d,c){
    C(g,0.17,0.13,0.34,"#d9d4cc",0,0.17,0,{r:0.6});
    const r = rng(g.userData.id || "p");
    for(let i=0;i<7;i++){
      const a = r()*Math.PI*2, rr = r()*0.12;
      S(g,0.13+r()*0.07,shade(c,(r()-0.5)*0.12),Math.cos(a)*rr,0.5+i*0.06,Math.sin(a)*rr,1,1.25,1);
    }
  },
  floor_lamp(g,w,d,c){
    C(g,0.15,0.15,0.025,"#3d3f44",0,0.0125,0,{m:0.6,r:0.35});
    C(g,0.012,0.012,1.42,"#55585e",0,0.72,0,{m:0.7,r:0.3});
    C(g,0.13,0.2,0.3,c,0,1.5,0,{e:"#ffcf8a",ei:0.6,open:true,fab:true});
    const pl = new THREE.PointLight(0xffd7a0, 0.8, 4.5, 2); pl.position.set(0,1.4,0); g.add(pl);
  },
  beanbag(g,w,d,c){
    S(g,0.4,c,0,0.27,0,1,0.68,1,FAB);
    S(g,0.27,shade(c,-0.04),0,0.47,-0.15,1.15,0.8,0.75,FAB);
  },
  wall_tv(g,w,d,c){
    // A slim panel on a low-profile bracket, mounted with its centre at WALL_MOUNT_Y
    const y = WALL_MOUNT_Y, back = -d/2;
    B(g,0.4,0.24,0.025,"#3d3f44",0,y,back+0.0125,{m:0.6,r:0.4});
    RB(g,w,0.71,0.032,c,0,y,back+0.045,{m:0.3,r:0.28},0.006);
    B(g,w-0.02,0.69,0.002,"#070a10",0,y,back+0.062,{e:"#1c2c44",ei:0.6,r:0.15,noCast:true});
  }
};
function bed(g,w,d,c){
  const frame = shade(c,-0.22);
  RB(g,w,0.26,d,frame,0,0.18,0,FAB,0.03);
  for(const [sx,sz] of CORNERS) C(g,0.022,0.018,0.05,"#5a4632",sx*(w/2-0.07),0.025,sz*(d/2-0.07),WOOD);
  RB(g,w+0.02,1.0,0.09,frame,0,0.5,-d/2+0.045,FAB,0.04);
  RB(g,w-0.06,0.2,d-0.14,"#f4f1ec",0,0.4,0.04,FAB,0.06);
  const dz = d*0.66, dc = d/2 - 0.03 - dz/2;
  RB(g,w-0.02,0.07,dz,c,0,0.52,dc,FAB,0.035);
  RB(g,w,0.05,0.24,shade(c,0.08),0,0.55,dc - dz/2 + 0.12,FAB,0.025);
  const n = w>1.2 ? 2 : 1, pw = (w-0.22)/n - 0.04;
  for(let i=0;i<n;i++){
    const p = RB(g,pw,0.13,0.4,"#fbfaf7",-w/2+0.11+pw/2+i*(pw+0.08),0.57,-d/2+0.32,FAB,0.06);
    p.rotation.x = -0.25;
  }
}
function sofa(g,w,d,c,n){
  const base = shade(c,-0.06);
  RB(g,w,0.3,d,base,0,0.25,0,FAB,0.04);
  RB(g,w,0.5,0.2,base,0,0.6,-d/2+0.1,FAB,0.06);
  for(const sx of [-1,1]) RB(g,0.18,0.6,d,base,sx*(w/2-0.09),0.4,0,FAB,0.07);
  const cw = (w-0.36)/n;
  for(let i=0;i<n;i++){
    const x = -w/2+0.18+cw/2+i*cw;
    RB(g,cw-0.015,0.14,d-0.28,c,x,0.46,0.07,FAB,0.05);
    const bk = RB(g,cw-0.02,0.4,0.16,c,x,0.72,-d/2+0.27,FAB,0.07); bk.rotation.x = -0.18;
  }
  for(const [sx,sz] of CORNERS) C(g,0.016,0.024,0.1,"#4a3a2a",sx*(w/2-0.08),0.05,sz*(d/2-0.08),WOOD);
}


/* Kitchen and bathroom pieces. Local coordinates: the front faces +z, the floor is y = 0. */
const CHROME = {m:0.9, r:0.22}, STEEL = {m:0.75, r:0.35}, CERAMIC = {r:0.25, env:0.9};
const WORKTOP = "#cfc8bd";
function counterBase(g, w, d, c, h){
  const front = d/2;
  B(g, w - 0.04, 0.1, d - 0.08, shade(c, -0.35), 0, 0.05, -0.03);
  B(g, w, h - 0.14, d - 0.03, c, 0, 0.1 + (h - 0.14)/2, -0.015, {r:0.55});
  RB(g, w + 0.01, 0.04, d + 0.02, WORKTOP, 0, h - 0.02, 0.005, {r:0.35}, 0.006);
  const n = Math.max(1, Math.round(w/0.45)), dw = w/n;
  for(let i = 1; i < n; i++) B(g, 0.004, h - 0.2, 0.004, shade(c, -0.3), -w/2 + i*dw, 0.1 + (h - 0.16)/2, front - 0.012);
  B(g, w - 0.01, 0.004, 0.004, shade(c, -0.3), 0, h - 0.19, front - 0.012);
  for(let i = 0; i < n; i++) B(g, Math.min(0.14, dw*0.4), 0.012, 0.02, "#a4a6aa", -w/2 + dw*(i + 0.5), h - 0.24, front - 0.004, CHROME);
}
function tap(g, x, y, z){
  C(g, 0.018, 0.022, 0.2, "#c9ccd0", x, y + 0.1, z, CHROME);
  const sp = C(g, 0.012, 0.012, 0.16, "#c9ccd0", x, y + 0.2, z + 0.07, CHROME); sp.rotation.x = Math.PI/2;
  B(g, 0.016, 0.05, 0.03, "#c9ccd0", x + 0.04, y + 0.17, z, CHROME);
}
const glassMat = () => { const m = new THREE.MeshStandardMaterial({color:0xdfeaf0, roughness:0.05, metalness:0, transparent:true, opacity:0.28, depthWrite:false}); m.envMapIntensity = 1.2; return m; };
function glassPanel(g, w, h, d, x, y, z){ const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), glassMat()); m.position.set(x, y, z); g.add(m); return m; }
Object.assign(DRAWN, {
  kitchen_counter(g,w,d,c,h){ counterBase(g,w,d,c,h); },
  kitchen_island(g,w,d,c,h){ counterBase(g,w,d,c,h); RB(g, w + 0.01, 0.04, d + 0.22, WORKTOP, 0, h - 0.02, -0.1, {r:0.35}, 0.006); },
  sink_counter(g,w,d,c,h){
    counterBase(g,w,d,c,h);
    const bw = Math.min(0.55, w - 0.3), bx = w > 0.9 ? -w*0.12 : 0;
    B(g, bw + 0.03, 0.006, 0.42, "#b9bec4", bx, h + 0.001, 0.03, CHROME);
    B(g, bw, 0.008, 0.38, "#6f757c", bx, h + 0.004, 0.03, {m:0.8, r:0.3});
    tap(g, bx, h, -d/2 + 0.12);
  },
  cooktop_counter(g,w,d,c,h){
    counterBase(g,w,d,c,h);
    const tw = Math.min(0.6, w - 0.12);
    RB(g, tw, 0.008, 0.5, "#141518", 0, h + 0.002, 0.02, {r:0.12, env:1}, 0.004);
    for(const sx of tw > 0.5 ? [-0.14, 0.14] : [0]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.006, 8, 40), mat("#5a5d63", {r:0.4})); ring.rotation.x = Math.PI/2; ring.position.set(sx, h + 0.008, 0.02); g.add(ring); }
    for(let i = 0; i < 3; i++) C(g, 0.008, 0.008, 0.003, "#e8e8e8", -0.05 + i*0.05, h + 0.007, 0.24, {e:"#ffffff", ei:0.2});
  },
  fridge(g,w,d,c,h){
    RB(g, w, h - 0.02, d, c, 0, h/2 + 0.01, 0, {m:0.35, r:0.35}, 0.02);
    const split = h*0.62;
    B(g, w - 0.01, 0.006, 0.004, shade(c, -0.25), 0, split, d/2 + 0.001);
    for(const [y0, y1] of [[0.12, split - 0.04], [split + 0.04, h - 0.1]]) C(g, 0.012, 0.012, y1 - y0, "#9ea3a8", w/2 - 0.06, (y0 + y1)/2, d/2 + 0.025, CHROME);
    B(g, w - 0.04, 0.06, d - 0.04, shade(c, -0.4), 0, 0.03, -0.01);
  },
  microwave_cart(g,w,d,c){
    for(const [sx, sz] of CORNERS) C(g, 0.012, 0.012, 0.84, c, sx*(w/2 - 0.02), 0.42, sz*(d/2 - 0.02), STEEL);
    for(const y of [0.18, 0.84]) B(g, w, 0.025, d, "#b8926a", 0, y, 0, WOOD);
    RB(g, 0.48, 0.28, 0.36, "#e8e8e6", -0.02, 0.85 + 0.14 + 0.01, 0, {r:0.4}, 0.015);
    B(g, 0.32, 0.2, 0.004, "#1b1d21", -0.07, 0.99, 0.181, {r:0.1});
    B(g, 0.09, 0.22, 0.004, "#cfd2d4", 0.16, 0.99, 0.181);
    for(let i = 0; i < 3; i++) C(g, 0.012, 0.012, 0.01, "#6f757c", 0.16, 1.05 - i*0.05, 0.186, CHROME).rotation.x = Math.PI/2;
  },
  bar_stool(g,w,d,c){
    C(g, w/2 - 0.04, w/2 - 0.05, 0.05, c, 0, 0.72, 0, WOOD);
    for(const [sx, sz] of CORNERS) C(g, 0.018, 0.022, 0.7, c, sx*(w/2 - 0.1), 0.35, sz*(d/2 - 0.1), WOOD);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(w/2 - 0.1, 0.012, 8, 32), mat(c, WOOD)); ring.rotation.x = Math.PI/2; ring.position.y = 0.25; g.add(ring);
  },
  steel_shelf(g,w,d,c,h){
    for(const [sx, sz] of CORNERS) B(g, 0.025, h, 0.025, c, sx*(w/2 - 0.012), h/2, sz*(d/2 - 0.012), STEEL);
    for(let i = 0; i < 5; i++) B(g, w - 0.03, 0.025, d - 0.03, "#b8926a", 0, 0.08 + i*(h - 0.16)/4, 0, WOOD);
  },
  drawer_shelf(g,w,d,c,h){
    for(const [sx, sz] of CORNERS) B(g, 0.025, h, 0.025, "#2b2d31", sx*(w/2 - 0.012), h/2, sz*(d/2 - 0.012), STEEL);
    B(g, w - 0.04, 0.88, d - 0.04, c, 0, 0.5, 0, WOOD);
    for(let i = 0; i < 4; i++) B(g, w - 0.08, 0.004, 0.004, shade(c, -0.3), 0, 0.12 + i*0.21, d/2 - 0.018);
    for(const y of [1.25, 1.75]) B(g, w - 0.04, 0.025, d - 0.04, c, 0, y, 0, WOOD);
  },
  toilet(g,w,d,c){
    RB(g, 0.3, 0.36, 0.42, c, 0, 0.18, 0.04, CERAMIC, 0.08);
    S(g, 0.2, c, 0, 0.36, 0.1, 1, 0.42, 1.35, CERAMIC);
    const seat = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.03, 10, 36), mat(c, CERAMIC)); seat.rotation.x = Math.PI/2; seat.scale.set(1, 1.3, 1); seat.position.set(0, 0.42, 0.1); g.add(seat);
    S(g, 0.12, "#dfe7ea", 0, 0.4, 0.1, 1, 0.08, 1.3, {r:0.1});
    RB(g, w - 0.02, 0.36, 0.18, c, 0, 0.6, -d/2 + 0.09, CERAMIC, 0.04);
    C(g, 0.025, 0.025, 0.01, "#c9ccd0", 0, 0.785, -d/2 + 0.09, CHROME);
  },
  vanity(g,w,d,c,h){
    B(g, w - 0.02, 0.62, d - 0.04, c, 0, 0.12 + 0.31, -0.02, {r:0.5});
    B(g, 0.004, 0.56, 0.004, shade(c, -0.25), 0, 0.43, d/2 - 0.04);
    for(const sx of [-1, 1]) B(g, 0.012, 0.1, 0.02, "#a4a6aa", sx*0.04, 0.64, d/2 - 0.03, CHROME);
    RB(g, w + 0.02, 0.08, d, "#fbfbf9", 0, h - 0.04, 0, CERAMIC, 0.02);
    S(g, Math.min(0.22, w*0.36), "#e4e8ea", 0, h - 0.005, 0.03, 1, 0.12, 0.75, {r:0.12});
    tap(g, 0, h, -d/2 + 0.07);
  },
  shower(g,w,d,c,h){
    B(g, w, 0.06, d, "#eef0f1", 0, 0.03, 0, CERAMIC);
    C(g, 0.03, 0.03, 0.005, "#9ea3a8", 0, 0.062, 0, CHROME);
    glassPanel(g, w - 0.02, h - 0.08, 0.008, 0, 0.06 + (h - 0.08)/2, d/2 - 0.01);
    glassPanel(g, 0.008, h - 0.08, d - 0.02, w/2 - 0.01, 0.06 + (h - 0.08)/2, 0);
    for(const [x, z] of [[-w/2 + 0.01, d/2 - 0.01], [w/2 - 0.01, d/2 - 0.01], [w/2 - 0.01, -d/2 + 0.01]]) B(g, 0.02, h - 0.06, 0.02, "#c9ccd0", x, 0.06 + (h - 0.06)/2, z, CHROME);
    B(g, w, 0.02, 0.02, "#c9ccd0", 0, h - 0.01, d/2 - 0.01, CHROME);
    C(g, 0.012, 0.012, 1.1, "#c9ccd0", -w/2 + 0.18, 1.35, -d/2 + 0.03, CHROME);
    C(g, 0.09, 0.07, 0.025, "#c9ccd0", -w/2 + 0.18, 1.92, -d/2 + 0.12, CHROME);
    B(g, 0.012, 0.012, 0.1, "#c9ccd0", -w/2 + 0.18, 1.92, -d/2 + 0.07, CHROME);
  },
  bathtub(g,w,d,c,h){
    RB(g, w, h, d, c, 0, h/2, 0, CERAMIC, 0.05);
    RB(g, w - 0.14, 0.03, d - 0.14, "#dbe5ea", 0, h - 0.02, 0, {r:0.08, env:1}, 0.05);
    tap(g, -w/2 + 0.08, h - 0.02, 0);
  },
  washer(g,w,d,c,h){
    RB(g, w, h, d, c, 0, h/2, 0, {r:0.35}, 0.02);
    B(g, w - 0.04, 0.1, 0.004, "#e3e5e6", 0, h - 0.08, d/2 + 0.001);
    B(g, 0.14, 0.05, 0.006, "#d0d3d5", -w/2 + 0.12, h - 0.08, d/2 + 0.003);
    C(g, 0.025, 0.025, 0.02, "#9ea3a8", w/2 - 0.12, h - 0.08, d/2 + 0.01, CHROME).rotation.x = Math.PI/2;
    const ring = C(g, 0.19, 0.19, 0.03, "#c9ccd0", 0, h*0.45, d/2 + 0.012, CHROME); ring.rotation.x = Math.PI/2;
    const glass = C(g, 0.15, 0.15, 0.034, "#2a3340", 0, h*0.45, d/2 + 0.014, {r:0.08, env:1.2}); glass.rotation.x = Math.PI/2;
  },
  towel_rack(g,w,d,c){
    const y = WALL_MOUNT_Y + 0.1, back = -d/2;
    for(const sx of [-1, 1]) B(g, 0.03, 0.05, 0.08, "#c9ccd0", sx*(w/2 - 0.03), y, back + 0.04, CHROME);
    const bar = C(g, 0.012, 0.012, w - 0.04, "#c9ccd0", 0, y, back + 0.075, CHROME); bar.rotation.z = Math.PI/2;
    RB(g, w*0.62, 0.42, 0.025, c, 0, y - 0.2, back + 0.075, FAB, 0.01);
  },
  mirror_cabinet(g,w,d,c,h){
    const y = WALL_MOUNT_Y + 0.35, back = -d/2;
    RB(g, w, h, d, c, 0, y, 0, {r:0.4}, 0.01);
    B(g, w - 0.03, h - 0.03, 0.004, "#dfe7ec", 0, y, d/2 + 0.001, {m:1, r:0.03, env:1.4});
  }
});

/* Real furniture models (Poly Haven, CC0), loaded from the files published with this page */
const MODELS = {
  armchair:     {dir:"modern_arm_chair_01",       yaw:0,   tint:"pillow"},
  coffee_table: {dir:"modern_coffee_table_01",    yaw:90,  tint:""},
  nightstand:   {dir:"side_table_01",             yaw:0,   tint:"", extra:(g,top) => bedsideLamp(g,top,-0.06)},
  dining_chair: {dir:"dining_chair_02",           yaw:0,   tint:""},
  bookshelf:    {dir:"wooden_display_shelves_01", yaw:-90, tint:""},
  plant:        {dir:"potted_plant_02",           yaw:0,   tint:"pot", greenIsNatural:true},
  tv_stand:     {dir:"modern_wooden_cabinet",     yaw:0,   tint:"", fitW:1.6, extra:(g,top) => tvOnTop(g,top,0.34)},
  bar_stool:    {dir:"bar_chair_round_01",        yaw:0,   tint:""},
  steel_shelf:  {dir:"steel_frame_shelves_02",    yaw:0,   tint:""},
  drawer_shelf: {dir:"drawer_cabinet",            yaw:0,   tint:""}
};
const gltfLoader = THREE.GLTFLoader ? new THREE.GLTFLoader() : null;
const modelCache = {};
function loadModel(type){
  const spec = MODELS[type];
  if(!spec || !gltfLoader) return Promise.resolve(false);
  if(modelCache[type]) return modelCache[type].promise;
  const entry = modelCache[type] = {status:"loading"};
  entry.promise = new Promise(res => {
    const fail = () => { entry.status = "failed"; res(false); };
    // The page may only fetch its own published files, so the model's packed geometry is
    // unpacked here and handed to the loader as one binary blob instead of a data: request
    fetch(`models/${spec.dir}/${spec.dir}.json`).then(r => { if(!r.ok) throw new Error(r.status); return r.json(); })
    .then(json => gltfLoader.parse(toGLB(json), `models/${spec.dir}/`, gltf => {
      const root = gltf.scene; root.rotation.y = spec.yaw*Math.PI/180;
      const inner = new THREE.Group(); inner.add(root); inner.updateMatrixWorld(true);
      let box = new THREE.Box3().setFromObject(inner);
      const s = spec.fitW ? spec.fitW / box.getSize(new THREE.Vector3()).x : 1;
      inner.scale.setScalar(s); inner.updateMatrixWorld(true);
      box = new THREE.Box3().setFromObject(inner);
      const ctr = box.getCenter(new THREE.Vector3());
      inner.position.set(-ctr.x, -box.min.y, -ctr.z);
      const tpl = new THREE.Group(); tpl.add(inner);
      tpl.userData.top = box.max.y - box.min.y;
      tpl.traverse(o => {
        if(!o.isMesh) return;
        o.castShadow = true; o.receiveShadow = true; o.userData.sharedGeo = true;
        for(const m of [].concat(o.material)){ m.userData.sharedMaps = true; m.envMapIntensity = 0.8; }
      });
      entry.tpl = tpl; entry.status = "ready"; res(true);
      onModelReady(type);
    }, fail)).catch(fail);
  });
  return entry.promise;
}
function toGLB(json){
  const bins = json.buffers.map(b => {
    const s = atob(b.uri.slice(b.uri.indexOf(",") + 1)), u = new Uint8Array(s.length);
    for(let i=0;i<s.length;i++) u[i] = s.charCodeAt(i);
    return u;
  });
  let total = 0;
  const offs = bins.map(b => { const o = total; total += (b.length + 3) & ~3; return o; });
  const bin = new Uint8Array(total); bins.forEach((b,i) => bin.set(b, offs[i]));
  for(const v of json.bufferViews){ v.byteOffset = (v.byteOffset || 0) + offs[v.buffer]; v.buffer = 0; }
  json.buffers = [{byteLength: total}];
  let js = new TextEncoder().encode(JSON.stringify(json));
  const jsLen = (js.length + 3) & ~3;
  const out = new Uint8Array(12 + 8 + jsLen + 8 + total), dv = new DataView(out.buffer);
  dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, out.length, true);
  dv.setUint32(12, jsLen, true); dv.setUint32(16, 0x4E4F534A, true);
  out.fill(0x20, 20, 20 + jsLen); out.set(js, 20);
  const bo = 20 + jsLen;
  dv.setUint32(bo, total, true); dv.setUint32(bo + 4, 0x004E4942, true);
  out.set(bin, bo + 8);
  return out.buffer;
}
function addModel(g, type, color){
  const spec = MODELS[type], m = modelCache[type].tpl.clone(true);
  let natural = !isHex(color) || color.toLowerCase() === CATALOG[type].color.toLowerCase();
  if(!natural && spec.greenIsNatural){ const hsl = {}; new THREE.Color(color).getHSL(hsl); natural = hsl.h > 0.2 && hsl.h < 0.45; }
  const tint = natural ? null : new THREE.Color("#ffffff").lerp(new THREE.Color(color), 0.6);
  m.traverse(o => {
    if(!o.isMesh) return;
    o.material = Array.isArray(o.material) ? o.material.map(x => x.clone()) : o.material.clone();
    if(tint) for(const x of [].concat(o.material)) if(x.name.includes(spec.tint)) x.color.multiply(tint);
  });
  g.add(m);
  if(spec.extra) spec.extra(g, modelCache[type].tpl.userData.top);
}
// Swap the stand-ins for the real model as soon as it arrives
function onModelReady(type){
  for(const key of [...thumbCache.keys()]) if(key.startsWith(type + "|")) thumbCache.delete(key);
  for(const it of state.items){
    if(it.type !== type) continue;
    const old = meshById.get(it.id); if(!old) continue;
    const g = buildItem(it); g.position.y = old.position.y;
    itemsGroup.remove(old); disposeTree(old); itemsGroup.add(g); meshById.set(it.id, g);
  }
  updateSelectionBox(); renderCart();
}
const BUILD = {};
for(const k of Object.keys(DRAWN)) BUILD[k] = (g,w,d,c,h) => {
  const e = modelCache[k];
  const hq = settings.quality === "high";
  if(hq && MODELS[k] && e && e.status === "ready"){ addModel(g,k,c); return; }
  if(hq && MODELS[k]) loadModel(k);
  DRAWN[k](g,w,d,c,h);
};

function disposeTree(o){
  o.traverse(m => {
    if(m.geometry && !m.userData.sharedGeo) m.geometry.dispose();
    if(m.material) for(const x of [].concat(m.material)){ if(!x.userData.sharedMaps && x.map) x.map.dispose(); x.dispose(); }
  });
}

function floorTexture(kind, hex){
  const cv = document.createElement("canvas"); cv.width = cv.height = 512;
  const x = cv.getContext("2d"), r = rng(kind);
  const col = isHex(hex) ? hex : FLOOR_DEFAULT[kind];
  const rgb = [1,3,5].map(i => parseInt(col.slice(i, i+2), 16));
  if(kind.startsWith("wood")){
    const base = rgb;
    const rows = 8, ph = 512/rows;
    for(let i=0;i<rows;i++){
      let px = -r()*300;
      while(px < 512){
        const pw = 220+r()*200, t = (r()-0.5)*26;
        x.fillStyle = `rgb(${base[0]+t},${base[1]+t},${base[2]+t*0.8})`;
        x.fillRect(px, i*ph, pw, ph);
        x.globalAlpha = 0.08;
        for(let k=0;k<6;k++){ x.fillStyle = r()<0.5 ? "#000" : "#fff"; x.fillRect(px, i*ph + r()*ph, pw, 1); }
        x.globalAlpha = 1;
        x.fillStyle = "rgba(0,0,0,.28)"; x.fillRect(px, i*ph, 1.5, ph);
        px += pw;
      }
      x.fillStyle = "rgba(0,0,0,.3)"; x.fillRect(0, i*ph, 512, 1.5);
    }
  } else {
    x.fillStyle = col; x.fillRect(0,0,512,512);
    const n = kind==="concrete" ? 9000 : 26000;
    for(let i=0;i<n;i++){ const v = r() < 0.5 ? 0 : 255; x.fillStyle = `rgba(${v},${v},${v},${kind==="concrete"?0.05:0.07})`; x.fillRect(r()*512, r()*512, kind==="concrete"?3:1.5, kind==="concrete"?3:1.5); }
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8; t.encoding = THREE.sRGBEncoding;
  return t;
}
function skyTexture(){
  const cv = document.createElement("canvas"); cv.width = 256; cv.height = 256;
  const x = cv.getContext("2d");
  const gr = x.createLinearGradient(0,0,0,256); gr.addColorStop(0,"#8fb9e3"); gr.addColorStop(0.7,"#dbeaf5"); gr.addColorStop(1,"#f1efe6");
  x.fillStyle = gr; x.fillRect(0,0,256,256);
  const r = rng("trees"); x.fillStyle = "#7f9a6e";
  for(let i=0;i<40;i++){ const cx = r()*256, rad = 14+r()*22; x.beginPath(); x.arc(cx, 236 - r()*14, rad, 0, Math.PI*2); x.fill(); }
  x.fillStyle = "#6b855c"; x.fillRect(0,236,256,20);
  const t = new THREE.CanvasTexture(cv); t.encoding = THREE.sRGBEncoding; return t;
}

const SKY_TEX = skyTexture();
let ceiling = null, ceilLight = null, walk = null;
const openingMeshes = [];
let floorTex = null;
function buildRoom(){
  disposeTree(roomGroup); roomGroup.clear();
  const {w:W, l:L, h:H, wall, floor} = state.room;
  // the floor texture is reused while the floor stays the same, so sliding a window stays smooth
  const fkey = floor + "|" + floorColorOf(state.room);
  if(!floorTex || floorTex.key !== fkey){ if(floorTex) floorTex.tex.dispose(); floorTex = {key:fkey, tex:floorTexture(floor, state.room.floorColor)}; }
  const tex = floorTex.tex;
  const tile = floor.startsWith("wood") ? 1.8 : 2.5;
  tex.repeat.set(W/tile, L/tile);
  const flMat = new THREE.MeshStandardMaterial({map:tex, roughness:floor==="carpet"?1:0.62, envMapIntensity:0.5}); flMat.userData.sharedMaps = true;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, L), flMat);
  fl.rotation.x = -Math.PI/2; fl.receiveShadow = true; roomGroup.add(fl);

  const T = 0.1, trim = "#f4f2ee", TRIM = {noCast:true, r:0.5};
  const mkGroup = name => { const g = new THREE.Group(); g.name = name; roomGroup.add(g); walls[name] = g; return g; };
  const slab = (g, w, h, d, x, y, z, cast) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), mat(wall, {r:0.95, env:0.35}));
    m.position.set(x,y,z); m.receiveShadow = true; m.castShadow = !!cast; g.add(m); return m;
  };

  // Walls are built in pieces around every door and window, so each opening is a real hole
  const fnt = {back:[0, 1], front:[0, -1], left:[1, 0], right:[-1, 0]};
  const rotOf = {back:0, front:Math.PI, left:Math.PI/2, right:-Math.PI/2};
  const centre = (wall, u) => wall === "back" ? [u - W/2, -L/2 - T/2] : wall === "front" ? [u - W/2, L/2 + T/2] : wall === "left" ? [-W/2 - T/2, u - L/2] : [W/2 + T/2, u - L/2];
  const along = wall => wall === "back" || wall === "front";
  const piece = (g, wall, u0, u1, y0, y1, cast) => {
    if(u1 - u0 < 0.005 || y1 - y0 < 0.005) return;
    const [x, z] = centre(wall, (u0 + u1)/2);
    along(wall) ? slab(g, u1 - u0, y1 - y0, T, x, (y0 + y1)/2, z, cast) : slab(g, T, y1 - y0, u1 - u0, x, (y0 + y1)/2, z, cast);
  };
  const skirt = (g, wall, u0, u1) => {
    if(u1 - u0 < 0.02) return;
    const uc = (u0 + u1)/2, len = u1 - u0;
    if(wall === "back") B(g, len, 0.09, 0.018, trim, uc - W/2, 0.045, -L/2 + 0.009, TRIM);
    else if(wall === "front") B(g, len, 0.09, 0.018, trim, uc - W/2, 0.045, L/2 - 0.009, TRIM);
    else if(wall === "left") B(g, 0.018, 0.09, len, trim, -W/2 + 0.009, 0.045, uc - L/2, TRIM);
    else B(g, 0.018, 0.09, len, trim, W/2 - 0.009, 0.045, uc - L/2, TRIM);
  };
  openingMeshes.length = 0;
  for(const wall of WALLS4){
    const g = mkGroup(wall), len = wallLen(wall, state.room), ext = along(wall) ? T : 0, cast = wall === "back";
    const holes = openings().filter(o => o.wall === wall).map(o => ({o, a:o.pos - o.w/2, b:o.pos + o.w/2, y:openingY(o)})).sort((p, q) => p.a - q.a);
    let cur = -ext;
    for(const h of holes){
      if(h.a > cur) piece(g, wall, cur, h.a, 0, H, cast);
      piece(g, wall, Math.max(h.a, cur), h.b, 0, h.y[0], cast);
      piece(g, wall, Math.max(h.a, cur), h.b, h.y[1], H, cast);
      cur = Math.max(cur, h.b);
    }
    if(len + ext > cur) piece(g, wall, cur, len + ext, 0, H, cast);
    // skirting runs along the wall but stops at doors
    let s0 = 0;
    for(const h of holes.filter(h => h.o.kind === "door")){ skirt(g, wall, s0, h.a); s0 = h.b; }
    skirt(g, wall, s0, len);
    // the frames, glass, door leaf and the view outside, built facing into the room (local +z)
    for(const {o} of holes){
      const og = new THREE.Group(), [cx, cz] = centre(wall, o.pos);
      og.position.set(cx, 0, cz); og.rotation.y = rotOf[wall]; og.userData.openingId = o.id;
      const inner = T/2;
      if(o.kind === "window"){
        const ww = o.w, wh = o.h, sill = o.sill, wtop = sill + wh;
        for(const sx of [-1,1]) B(og, 0.05, wh, 0.06, trim, sx*(ww/2 - 0.025), sill + wh/2, 0, TRIM);
        for(const y of [sill + 0.025, wtop - 0.025]) B(og, ww, 0.05, 0.06, trim, 0, y, 0, TRIM);
        if(ww > 0.8) B(og, 0.04, wh - 0.1, 0.05, trim, 0, sill + wh/2, 0, TRIM);
        const glass = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(0.1, ww - 0.1), Math.max(0.1, wh - 0.1)),
          new THREE.MeshStandardMaterial({color:"#e3f0f8", transparent:true, opacity:0.14, roughness:0.05, metalness:0, envMapIntensity:1.4}));
        glass.position.set(0, sill + wh/2, 0); og.add(glass);
        for(const sx of [-1,1]) B(og, 0.07, wh + 0.07, 0.02, trim, sx*(ww/2 + 0.035), sill + wh/2 + 0.035, inner + 0.01, TRIM);
        B(og, ww + 0.14, 0.07, 0.02, trim, 0, wtop + 0.035, inner + 0.01, TRIM);
        B(og, ww + 0.18, 0.035, 0.16, trim, 0, sill - 0.0175, inner + 0.05, TRIM);
        // the view outside sits just behind the opening, so it never shows over the top of the wall
        const skyMat = new THREE.MeshBasicMaterial({map:SKY_TEX, toneMapped:false}); skyMat.userData.sharedMaps = true;
        const sky = new THREE.Mesh(new THREE.PlaneGeometry(ww + 0.3, wh + 0.3), skyMat);
        sky.position.set(0, sill + wh/2, -inner - 0.12); og.add(sky);
      } else {
        const dw = o.w, dh = openingY(o)[1], k = dh/DOOR_H, door = "#b08a62", hinge = o.swing === "left" ? -1 : 1;
        const lz = inner + 0.022;
        RB(og, dw, dh, 0.04, door, 0, dh/2, lz, {wood:true, noCast:true, r:0.55}, 0.004);
        for(const col of [-1,1]) for(const [y, h] of [[0.52, 0.66], [1.45, 0.86]])
          RB(og, dw*0.36, h*k, 0.012, shade(door, 0.04), col*dw*0.22, y*k, lz + 0.024, {wood:true, noCast:true, r:0.55}, 0.004);
        B(og, dw + 0.14, 0.07, 0.025, trim, 0, dh + 0.035, inner + 0.012, TRIM);
        for(const sx of [-1,1]) B(og, 0.07, dh + 0.07, 0.025, trim, sx*(dw/2 + 0.035), (dh + 0.07)/2, inner + 0.012, TRIM);
        const kx = -hinge*(dw/2 - 0.09);
        C(og, 0.025, 0.025, 0.012, "#c9b07a", kx, 1.0, lz + 0.026, {m:0.9, r:0.3}).rotation.x = Math.PI/2;
        S(og, 0.026, "#c9b07a", kx, 1.0, lz + 0.055, 1, 1, 1, {m:0.9, r:0.3});
        // the swing, drawn on the floor so you can see the space the door needs
        const arc = new THREE.Mesh(new THREE.RingGeometry(dw - 0.012, dw, 40, 1, hinge > 0 ? Math.PI : -Math.PI/2, Math.PI/2),
          new THREE.MeshBasicMaterial({color:0x8a7a66, transparent:true, opacity:0.45, depthWrite:false, side:THREE.DoubleSide}));
        arc.rotation.x = -Math.PI/2; arc.position.set(hinge*dw/2, 0.004, inner); og.add(arc);
      }
      g.add(og); openingMeshes.push(og);
    }
  }

  // A ceiling with a soft light, shown only while walking through the room
  const ceilMat = mat("#f7f5f1", {r:0.95, env:0.3});
  ceiling = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.2, L + 0.2), ceilMat);
  ceiling.rotation.x = Math.PI/2; ceiling.position.set(0, H, 0); ceiling.visible = !!walk; roomGroup.add(ceiling);
  const lampDisc = new THREE.Mesh(new THREE.CircleGeometry(0.18, 32), mat("#fff8ea", {e:"#fff3d6", ei:1.2}));
  lampDisc.position.set(0, 0, 0.005); ceiling.add(lampDisc);
  ceilLight = new THREE.PointLight(0xfff1dc, 0.6, 7, 2); ceilLight.position.set(0, H - 0.25, 0); ceilLight.visible = !!walk; roomGroup.add(ceilLight);

  sun.position.set(W*0.15, 3.6, -L/2 - 3.2);
  sun.target.position.set(0, 0, -L/2 + 1.3);
  scheduleFit();
}

function buildItem(it){
  const c = CATALOG[it.type], g = new THREE.Group();
  g.userData.id = it.id;
  const {w,d} = footprint(it);
  if(it.owned && !c.resizable && (w !== c.w || d !== c.d)){
    const inner = new THREE.Group(); inner.userData.id = it.id;
    BUILD[it.type](inner, c.w, c.d, it.color, c.h);
    inner.scale.set(w/c.w, 1, d/c.d); g.add(inner);
  } else BUILD[it.type](g, w, d, it.color, c.h);
  g.position.set(it.x - state.room.w/2, 0, it.z - state.room.l/2);
  g.rotation.y = it.rot*Math.PI/180;
  return g;
}
const meshById = new Map();
function syncItems(){
  disposeTree(itemsGroup); itemsGroup.clear(); meshById.clear();
  for(const it of state.items){ const g = buildItem(it); itemsGroup.add(g); meshById.set(it.id, g); }
  updateSelectionBox(); scheduleFit();
}
function placeMesh(it){
  const g = meshById.get(it.id); if(!g) return;
  g.position.set(it.x - state.room.w/2, 0, it.z - state.room.l/2);
  g.rotation.y = it.rot*Math.PI/180;
  scheduleFit();
}
/* ---------- Fit check: overlaps, blocked door and window, 60 cm walkways ---------- */
// Footprints are rotated rectangles in room coordinates (metres)
function obbOf(it){ const f = footprint(it), a = it.rot*Math.PI/180, c = Math.cos(a), s = Math.sin(a); return {x:it.x, z:it.z, hx:f.w/2, hz:f.d/2, ux:[c,-s], uz:[s,c]}; }
const zoneBox = (x0, x1, z0, z1) => ({x:(x0+x1)/2, z:(z0+z1)/2, hx:(x1-x0)/2, hz:(z1-z0)/2, ux:[1,0], uz:[0,1]});
const dot2 = (a, b) => a[0]*b[0] + a[1]*b[1];
function obbHit(A, B, eps = 0.01){
  const d = [B.x - A.x, B.z - A.z];
  for(const ax of [A.ux, A.uz, B.ux, B.uz]){
    const ra = A.hx*Math.abs(dot2(A.ux, ax)) + A.hz*Math.abs(dot2(A.uz, ax));
    const rb = B.hx*Math.abs(dot2(B.ux, ax)) + B.hz*Math.abs(dot2(B.uz, ax));
    if(Math.abs(dot2(d, ax)) >= ra + rb - eps) return false;
  }
  return true;
}
function obbDist(O, px, pz){
  const d = [px - O.x, pz - O.z];
  return Math.hypot(Math.max(Math.abs(dot2(d, O.ux)) - O.hx, 0), Math.max(Math.abs(dot2(d, O.uz)) - O.hz, 0));
}
const obbPoint = (O, lx, lz) => [O.x + lx*O.ux[0] + lz*O.uz[0], O.z + lx*O.ux[1] + lz*O.uz[1]];
// Clear floor each piece needs in front of it to be used: open its doors or drawers, or stand and work at it
const CLEAR_FRONT = {
  wardrobe: f => Math.max(0.6, f.w/2), dresser: 0.75, drawer_shelf: 0.75, bookshelf: 0.5, bookcase: 0.5, steel_shelf: 0.5, desk: 0.7,
  fridge: 0.9, kitchen_counter: 0.9, sink_counter: 0.9, cooktop_counter: 0.9, kitchen_island: 0.9, washer: 0.7, microwave_cart: 0.6,
  toilet: 0.6, vanity: 0.6, shower: 0.6, bathtub: 0.6
};
const KITCHEN_RUN = new Set(["kitchen_counter","sink_counter","cooktop_counter","fridge"]);
const clearDepth = it => { const v = CLEAR_FRONT[it.type]; return typeof v === "function" ? v(footprint(it)) : (v || 0); };
function clearZoneOf(it){
  const d = clearDepth(it); if(!d) return null;
  const O = obbOf(it), [x, z] = obbPoint(O, 0, O.hz + d/2);
  return {x, z, hx: Math.max(0.05, O.hx - 0.03), hz: d/2 - 0.01, ux: O.ux, uz: O.uz};
}
// what may stand in a piece's clear space: its own chair, rugs, things on the wall, and the next counter round a kitchen corner
function clearAllowed(owner, other){
  if(other.type === "rug" || CATALOG[other.type].wall) return true;
  if(owner.type === "desk" && other.type === "office_chair") return true;
  if(owner.type === "kitchen_island" && other.type === "bar_stool") return true;
  if(KITCHEN_RUN.has(owner.type) && KITCHEN_RUN.has(other.type) && ((owner.rot - other.rot) % 180 + 180) % 180 === 90) return true;
  return false;
}
const zoneInside = (Z, W, L) => [[-1,-1],[1,-1],[-1,1],[1,1]].every(([a, b]) => { const [px, pz] = obbPoint(Z, a*Z.hx, b*Z.hz); return px > -0.02 && pz > -0.02 && px < W + 0.02 && pz < L + 0.02; });
// Pieces you walk up to, and from which side; chairs and rugs never block a path
const REACH_FRONT = new Set(["desk","beanbag","wardrobe","dresser","bookshelf","bookcase","kitchen_counter","sink_counter","cooktop_counter","fridge","microwave_cart","steel_shelf","drawer_shelf","toilet","vanity","shower","bathtub","washer"]);
const NOT_IN_THE_WAY = new Set(["rug","office_chair","dining_chair","bar_stool"]);
function overlapAllowed(a, b){
  if(a.type === "rug" || b.type === "rug") return true;
  const wa = CATALOG[a.type].wall, wb = CATALOG[b.type].wall;
  if(wa || wb) return CATALOG[(wa ? b : a).type].h < WALL_MOUNT_Y - 0.36;
  const pair = [a.type, b.type].sort().join("|");
  return pair === "desk|office_chair" || pair === "dining_chair|dining_table" || pair === "bar_stool|kitchen_island" || pair === "bar_stool|dining_table";
}
function runFitCheck(){
  const W = state.room.w, L = state.room.l, items = state.items, probs = [];
  const O = new Map(items.map(it => [it.id, obbOf(it)]));
  for(let i = 0; i < items.length; i++) for(let j = i + 1; j < items.length; j++){
    const a = items[i], b = items[j];
    if(!overlapAllowed(a, b) && obbHit(O.get(a.id), O.get(b.id))) probs.push({kind:"overlap", ids:[a.id, b.id]});
  }
  const doors = openings().filter(o => o.kind === "door"), windows = openings().filter(o => o.kind === "window");
  for(const d of doors){
    const zone = openingZone(d, d.w);
    for(const it of items){
      if(it.type === "rug" || CATALOG[it.type].wall) continue;
      if(obbHit(O.get(it.id), zone)) probs.push({kind:"door", ids:[it.id], door:d.id});
    }
  }
  for(const win of windows){
    const zone = openingZone(win, 0.6);
    for(const it of items){
      const c = CATALOG[it.type];
      // only tall pieces (1.2 m or more) count as blocking a window
      if(c.wall || c.h < 1.2 || it.type === "floor_lamp") continue;
      if(obbHit(O.get(it.id), zone)) probs.push({kind:"window", ids:[it.id], win:win.id});
    }
  }
  // Clear space in front of each piece (a wall or another piece in it means you can't open or use it)
  for(const it of items){
    const Z = clearZoneOf(it); if(!Z) continue;
    const blocker = items.find(o => o !== it && !clearAllowed(it, o) && obbHit(Z, O.get(o.id)));
    if(blocker) probs.push({kind:"clear", ids:[it.id, blocker.id], cm: Math.round(clearDepth(it)*100)});
    else if(!zoneInside(Z, W, L)) probs.push({kind:"clear", ids:[it.id], cm: Math.round(clearDepth(it)*100)});
  }
  // Walkways: a 60 cm wide person (30 cm either side) walks a 10 cm grid from just inside the door
  const cell = 0.1, R = 0.3, nx = Math.max(1, Math.round(W/cell)), nz = Math.max(1, Math.round(L/cell));
  const obstacles = items.filter(it => !NOT_IN_THE_WAY.has(it.type) && !CATALOG[it.type].wall).map(it => O.get(it.id));
  const free = new Uint8Array(nx*nz), seen = new Uint8Array(nx*nz), queue = [];
  for(let i = 0; i < nx; i++) for(let k = 0; k < nz; k++){
    const px = (i + .5)*cell, pz = (k + .5)*cell;
    if(px < R || pz < R || px > W - R || pz > L - R) continue;
    if(obstacles.every(o => obbDist(o, px, pz) >= R)) free[i*nz + k] = 1;
  }
  // walking starts just inside every door
  for(const d of doors){
    let found = false;
    for(let dz = 0.35; dz <= d.w + 0.01 && !found; dz += cell) for(const off of [0, -0.1, 0.1, -0.2, 0.2]){
      const [px0, pz0] = openingInward(d, dz), sideways = d.wall === "back" || d.wall === "front";
      const px = px0 + (sideways ? off : 0), pz = pz0 + (sideways ? 0 : off);
      const i = Math.floor(px/cell), k = Math.floor(pz/cell), n = i*nz + k;
      if(i >= 0 && i < nx && k >= 0 && k < nz && free[n]){ if(!seen[n]){ seen[n] = 1; queue.push(n); } found = true; break; }
    }
  }
  for(let h = 0; h < queue.length; h++){
    const c = queue[h], i = Math.floor(c/nz), k = c % nz;
    for(const [di, dk] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const a = i + di, b = k + dk, n = a*nz + b;
      if(a >= 0 && b >= 0 && a < nx && b < nz && free[n] && !seen[n]){ seen[n] = 1; queue.push(n); }
    }
  }
  // you can step about 25 cm off the walkway to reach something
  const reached = (px, pz) => {
    if(px < 0 || pz < 0 || px > W || pz > L) return false;
    const i0 = Math.floor(px/cell), k0 = Math.floor(pz/cell);
    for(let a = i0 - 2; a <= i0 + 2; a++) for(let b = k0 - 2; b <= k0 + 2; b++) if(a >= 0 && b >= 0 && a < nx && b < nz && seen[a*nz + b]) return true;
    return false;
  };
  // spots along an edge: the middle and near both ends
  const along = (len, at, axis) => [-1, 0, 1].map(k => axis === "x" ? [k*Math.max(0, len - 0.15), at] : [at, k*Math.max(0, len - 0.15)]);
  if(queue.length) for(const it of items){
    const o = O.get(it.id), off = 0.35;
    let spots = null;
    if(it.type.startsWith("bed")) spots = [...along(o.hz*0.6, o.hx + off, "z"), ...along(o.hz*0.6, -(o.hx + off), "z"), ...along(o.hx, o.hz + off, "x")];
    else if(it.type === "sofa" || it.type === "armchair") spots = [...along(o.hx, o.hz + off, "x"), [o.hx + off, 0], [-(o.hx + off), 0]];
    else if(it.type === "dining_table") spots = [[0, o.hz + off], [0, -(o.hz + off)], [o.hx + off, 0], [-(o.hx + off), 0]];
    else if(REACH_FRONT.has(it.type)) spots = along(o.hx, o.hz + off, "x");
    if(spots && !spots.some(([lx, lz]) => reached(...obbPoint(o, lx, lz)))) probs.push({kind:"reach", ids:[it.id]});
  }
  return probs;
}

let fitProblems = [], fitQueued = false, aiReady = false;
const fitGroup = new THREE.Group(); scene.add(fitGroup);
function scheduleFit(){
  if(fitQueued) return;
  fitQueued = true;
  setTimeout(() => { fitQueued = false; fitProblems = runFitCheck(); renderFit(); }, 16);
}
const itemById = id => state.items.find(i => i.id === id);
const nameOfId = (id, lower) => { const it = itemById(id); if(!it) return ""; const n = itemName(it.type); return lower && lang() === "en" ? n.toLowerCase() : n; };
function fitText(p){
  if(p.kind === "overlap") return t("fit.overlap", {a: nameOfId(p.ids[0]), b: nameOfId(p.ids[1], true)});
  if(p.kind === "clear") return p.ids[1] ? t("fit.clearBy", {a: nameOfId(p.ids[0]), b: nameOfId(p.ids[1], true), cm: p.cm}) : t("fit.clear", {a: nameOfId(p.ids[0]), cm: p.cm});
  return t("fit." + p.kind, {a: nameOfId(p.ids[0], p.kind === "reach")});
}
function renderFit(){
  disposeTree(fitGroup); fitGroup.clear();
  const bad = new Set(fitProblems.flatMap(p => p.ids));
  for(const id of bad){
    const g = meshById.get(id); if(!g) continue;
    const h = new THREE.BoxHelper(g, 0xd0563a); h.material.depthTest = false; h.renderOrder = 9; fitGroup.add(h);
  }
  for(const id of new Set(fitProblems.filter(p => p.kind === "door").map(p => p.door))){
    const d = openings().find(o => o.id === id); if(!d) continue;
    const z = openingZone(d, d.w);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(z.hx*2, z.hz*2), new THREE.MeshBasicMaterial({color:0xd0563a, transparent:true, opacity:0.3, depthWrite:false}));
    m.rotation.x = -Math.PI/2; m.position.set(z.x - state.room.w/2, 0.015, z.z - state.room.l/2); fitGroup.add(m);
  }
  const n = fitProblems.length, badge = $("fitbadge"), dot = $("fitdot");
  dot.hidden = !n; dot.textContent = n;
  $("fitlabel").classList.toggle("bad", n > 0);
  badge.classList.toggle("bad", n > 0);
  $("fitlabel").textContent = n ? tn("fit.bad", n) : t("fit.ok");
  if(panel === "fit") renderFitPop();
}
function renderFitPop(){
  const pop = $("fitpop"); pop.textContent = "";
  const h = document.createElement("p"); h.className = "fptitle"; h.textContent = t("fit.title"); pop.append(h);
  if(!fitProblems.length){
    const ok = document.createElement("p"); ok.className = "fitok"; ok.textContent = t("fit.allGood"); pop.append(ok);
    return;
  }
  const ul = document.createElement("ul"); ul.className = "fitlist";
  for(const p of fitProblems){
    const li = document.createElement("li"), b = document.createElement("button");
    b.type = "button"; b.textContent = fitText(p);
    b.onclick = () => { select(p.ids[0]); };
    li.append(b); ul.append(li);
  }
  pop.append(ul);
  if(aiReady && !aiOff){
    const fix = document.createElement("button"); fix.type = "button"; fix.className = "btn go small"; fix.id = "fitfix";
    fix.textContent = t("fit.fix"); fix.onclick = fixWithAI; pop.append(fix);
  }
}
function fixWithAI(){
  const W = state.room.w, L = state.room.l;
  const at = id => { const it = itemById(id); return it ? `${it.type} at (${it.x.toFixed(2)}, ${it.z.toFixed(2)})` : id; };
  const lines = fitProblems.map(p => p.kind === "overlap" ? `${at(p.ids[0])} overlaps ${at(p.ids[1])}`
    : p.kind === "door" ? `${at(p.ids[0])} is inside a door's swing area (${zoneText(openings().find(o => o.id === p.door))})`
    : p.kind === "window" ? `${at(p.ids[0])} is tall furniture standing in front of the window`
    : p.kind === "clear" ? `${at(p.ids[0])} needs ${p.cm} cm of clear floor in front of it${p.ids[1] ? ", but " + at(p.ids[1]) + " is in that space" : ", but a wall is in that space"}`
    : `${at(p.ids[0])} cannot be reached from the door by a walkway at least 60 cm wide`);
  setFitPop(false);
  design({keep:true, ask:`Fix only these layout problems and keep every other piece exactly where it is, except that a chair always moves with the desk, table or island it belongs to:\n- ${lines.join("\n- ")}\nThe room is ${W} m by ${L} m.`});
}
function setFitPop(open){
  if(open) setPanel("fit"); else if(panel === "fit") setPanel(null);
}
function updateSelectionBox(){
  if(selBox){ scene.remove(selBox); selBox.geometry.dispose(); selBox.material.dispose(); selBox = null; }
  const g = selectedId && meshById.get(selectedId);
  if(!g) return;
  selBox = new THREE.BoxHelper(g, 0x5d6a37);
  selBox.material.depthTest = false; selBox.renderOrder = 10;
  scene.add(selBox); readTheme();
}

/* ---------- Camera ---------- */
function view3d(){
  const W = state.room.w, L = state.room.l, m = Math.max(W, L);
  camera.position.set(W*0.55 + m*0.55, m*1.15, L*0.5 + m*0.95);
  controls.target.set(0, 0.5, 0); controls.update();
}
function viewTop(){
  const m = Math.max(state.room.w, state.room.l);
  camera.position.set(0, m*2.1, 0.01);
  controls.target.set(0, 0, 0); controls.update();
}
function resize(){
  const r = stage.getBoundingClientRect();
  renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
  camera.aspect = Math.max(1, r.width) / Math.max(1, r.height); camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(stage);

let introStep = null;
function loop(){
  if(introStep) introStep(performance.now());
  if(walk) stepWalk(); else controls.update();
  const p = camera.position, W = state.room.w, L = state.room.l;
  if(walls.back){
    walls.back.visible = p.z > -L/2;
    walls.front.visible = p.z < L/2;
    walls.left.visible = p.x > -W/2;
    walls.right.visible = p.x < W/2;
  }
  renderer.render(scene, camera);
  drawRuler();
  requestAnimationFrame(loop);
}

/* ---------- First-person walk ---------- */
const EYE = 1.6, BODY = 0.22;
function walkBlocked(x, z){
  const W = state.room.w, L = state.room.l;
  if(x < BODY || z < BODY || x > W - BODY || z > L - BODY) return true;
  for(const it of state.items){
    if(it.type === "rug" || CATALOG[it.type].wall) continue;
    if(obbDist(obbOf(it), x, z) < BODY) return true;
  }
  return false;
}
function enterWalk(){
  if(walk) return;
  const door = openings().find(o => o.kind === "door");
  let [x, z] = door ? openingInward(door, 0.6) : [state.room.w/2, state.room.l - 0.6];
  // start somewhere free near the door
  for(let d = 0.6; d < 2.5 && walkBlocked(x, z); d += 0.1) [x, z] = door ? openingInward(door, d) : [x, z - 0.1];
  // face into the room from the door (yaw 0 looks toward the back wall)
  const yaw = {back:Math.PI, front:0, left:-Math.PI/2, right:Math.PI/2}[door ? door.wall : "front"];
  walk = {x, z, yaw, pitch:-0.08, keys:new Set(), joy:[0,0], look:null, last:performance.now(), saved:{pos:camera.position.clone(), target:controls.target.clone()}};
  controls.enabled = false; select(null); setCart(false);
  camera.fov = 70; camera.near = 0.05; camera.updateProjectionMatrix();
  if(ceiling) ceiling.visible = true; if(ceilLight) ceilLight.visible = true;
  fitGroup.visible = false;
  app.classList.add("walking");
  const hud = $("walkhud"); hud.hidden = false;
  const touch = matchMedia("(pointer: coarse)").matches;
  hud.classList.toggle("touch", touch);
  $("walkhint").textContent = t(touch ? "walk.hintTouch" : "walk.hintDesk");
  setupWalkMap();
  markView("walk");
}
function exitWalk(){
  if(!walk) return;
  const saved = walk.saved; walk = null;
  if(document.pointerLockElement) try{ document.exitPointerLock(); }catch(e){}
  camera.fov = 45; camera.updateProjectionMatrix();
  camera.position.copy(saved.pos); controls.target.copy(saved.target); camera.up.set(0,1,0); camera.lookAt(controls.target);
  controls.enabled = true; controls.update();
  if(ceiling) ceiling.visible = false; if(ceilLight) ceilLight.visible = false;
  fitGroup.visible = true;
  app.classList.remove("walking"); $("walkhud").hidden = true;
  markView("3d");
}
function stepWalk(){
  const now = performance.now(), dt = Math.min(0.05, (now - walk.last)/1000); walk.last = now;
  const k = walk.keys, fast = k.has("shift");
  let f = (k.has("w") || k.has("arrowup") ? 1 : 0) - (k.has("s") || k.has("arrowdown") ? 1 : 0) - walk.joy[1];
  let r = (k.has("d") || k.has("arrowright") ? 1 : 0) - (k.has("a") || k.has("arrowleft") ? 1 : 0) + walk.joy[0];
  const mag = Math.hypot(f, r);
  if(mag > 1){ f /= mag; r /= mag; }
  if(mag > 0.05){
    const sp = (fast ? 2.6 : 1.4)*dt, sy = Math.sin(walk.yaw), cy = Math.cos(walk.yaw);
    const dx = (-sy*f + cy*r)*sp, dz = (-cy*f - sy*r)*sp;
    // slide along walls and furniture instead of stopping dead
    if(!walkBlocked(walk.x + dx, walk.z + dz)){ walk.x += dx; walk.z += dz; }
    else if(!walkBlocked(walk.x + dx, walk.z)) walk.x += dx;
    else if(!walkBlocked(walk.x, walk.z + dz)) walk.z += dz;
  }
  camera.position.set(walk.x - state.room.w/2, EYE, walk.z - state.room.l/2);
  camera.rotation.set(walk.pitch, walk.yaw, 0, "YXZ");
  drawWalkMap();
}
// The mini map: the room is drawn once into a sharp off-screen layer, then only you move on top of it
let walkMapBase = null;
function setupWalkMap(){
  const cv = $("walkmap"), css = cv.clientWidth || 180, dpr = Math.min(3, window.devicePixelRatio || 1);
  cv.width = cv.height = Math.round(css*dpr);
  walkMapBase = buildWalkMapBase(cv.width);
}
function walkMapFrame(S){
  const W = state.room.w, L = state.room.l, pad = S*0.09, sc = (S - pad*2)/Math.max(W, L);
  return {sc, ox: (S - W*sc)/2, oz: (S - L*sc)/2};
}
// along-wall and into-the-room directions, and the centre of an opening, in room coordinates
function openingAxes(o){
  const W = state.room.w, L = state.room.l;
  if(o.wall === "back") return {a:[1, 0], n:[0, 1], c:[o.pos, 0]};
  if(o.wall === "front") return {a:[-1, 0], n:[0, -1], c:[o.pos, L]};
  if(o.wall === "left") return {a:[0, -1], n:[1, 0], c:[0, o.pos]};
  return {a:[0, 1], n:[-1, 0], c:[W, o.pos]};
}
function buildWalkMapBase(S){
  const cv = document.createElement("canvas"); cv.width = cv.height = S;
  const x = cv.getContext("2d"), W = state.room.w, L = state.room.l, {sc, ox, oz} = walkMapFrame(S), u = S/180;
  const cs = getComputedStyle(document.documentElement), col = n => cs.getPropertyValue(n).trim();
  const ink = col("--ink"), muted = col("--muted"), terra = col("--terra");
  const P = (px, pz) => [ox + px*sc, oz + pz*sc];
  const rr = (w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(-w/2, -h/2, w, h, r) : x.rect(-w/2, -h/2, w, h); };
  // floor in the room's own colour, with a faint 50 cm grid
  x.fillStyle = floorColorOf(state.room); x.fillRect(ox, oz, W*sc, L*sc);
  x.strokeStyle = "rgba(0,0,0,.08)"; x.lineWidth = Math.max(1, u*0.6);
  for(let g = 0.5; g < W; g += 0.5){ x.beginPath(); x.moveTo(...P(g, 0)); x.lineTo(...P(g, L)); x.stroke(); }
  for(let g = 0.5; g < L; g += 0.5){ x.beginPath(); x.moveTo(...P(0, g)); x.lineTo(...P(W, g)); x.stroke(); }
  // rugs first, then furniture in its real colours
  const pieces = [...state.items].sort((p, q) => (q.type === "rug") - (p.type === "rug"));
  for(const it of pieces){
    const c = CATALOG[it.type], O = obbOf(it), [cx, cz] = P(O.x, O.z);
    if(c.wall) continue;
    x.save(); x.translate(cx, cz); x.rotate(-it.rot*Math.PI/180);
    const w = O.hx*2*sc, h = O.hz*2*sc;
    if(it.type === "rug"){ x.globalAlpha = 0.55; x.fillStyle = it.color; rr(w, h, 3*u); x.fill(); x.globalAlpha = 1; }
    else {
      x.shadowColor = "rgba(0,0,0,.25)"; x.shadowBlur = 3*u; x.shadowOffsetY = u;
      x.fillStyle = it.color; rr(w, h, 2.5*u); x.fill();
      x.shadowColor = "transparent"; x.lineWidth = Math.max(1, u); x.strokeStyle = "#" + shade(it.color, -0.35).getHexString(); x.stroke();
      // the front edge, so you can tell which way a piece faces
      x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = Math.max(1, 1.4*u); x.beginPath(); x.moveTo(-w/2 + 2*u, h/2 - 1.6*u); x.lineTo(w/2 - 2*u, h/2 - 1.6*u); x.stroke();
    }
    x.restore();
  }
  // walls, with gaps for doors and windows
  const wallW = 5*u, segs = {back:[], front:[], left:[], right:[]};
  for(const o of openings()) segs[o.wall].push([o.pos - o.w/2, o.pos + o.w/2]);
  const wallEnds = {back:[[0,0],[W,0]], front:[[0,L],[W,L]], left:[[0,0],[0,L]], right:[[W,0],[W,L]]};
  x.strokeStyle = ink; x.lineWidth = wallW; x.lineCap = "square";
  for(const wall of WALLS4){
    const [s, e] = wallEnds[wall], len = wallLen(wall, state.room), at = t => [s[0] + (e[0]-s[0])*t/len, s[1] + (e[1]-s[1])*t/len];
    let cur = 0;
    for(const [a, b] of segs[wall].sort((p, q) => p[0] - q[0])){ if(a > cur){ x.beginPath(); x.moveTo(...P(...at(cur))); x.lineTo(...P(...at(a))); x.stroke(); } cur = Math.max(cur, b); }
    if(cur < len){ x.beginPath(); x.moveTo(...P(...at(cur))); x.lineTo(...P(...at(len))); x.stroke(); }
  }
  x.lineCap = "butt";
  for(const o of openings()){
    const {a, n, c} = openingAxes(o), e1 = [c[0] - a[0]*o.w/2, c[1] - a[1]*o.w/2], e2 = [c[0] + a[0]*o.w/2, c[1] + a[1]*o.w/2];
    if(o.kind === "window"){
      // glass: two thin lines inside the wall
      x.strokeStyle = "#6fa8dc"; x.lineWidth = Math.max(1, 1.4*u);
      for(const off of [-0.035, 0.035]){ x.beginPath(); x.moveTo(...P(e1[0] + n[0]*off, e1[1] + n[1]*off)); x.lineTo(...P(e2[0] + n[0]*off, e2[1] + n[1]*off)); x.stroke(); }
      continue;
    }
    // door: the leaf standing open and the arc it sweeps
    const hinge = o.swing === "left" ? -1 : 1, H = [c[0] + a[0]*hinge*o.w/2, c[1] + a[1]*hinge*o.w/2];
    const v1 = [-a[0]*hinge, -a[1]*hinge], v2 = n, a1 = Math.atan2(v1[1], v1[0]), a2 = Math.atan2(v2[1], v2[0]);
    const ccw = v1[0]*v2[1] - v1[1]*v2[0] < 0, [hx, hz] = P(...H);
    x.strokeStyle = muted; x.lineWidth = Math.max(1, u); x.setLineDash([3*u, 3*u]);
    x.beginPath(); x.arc(hx, hz, o.w*sc, a1, a2, ccw); x.stroke(); x.setLineDash([]);
    x.strokeStyle = terra; x.lineWidth = 2.4*u; x.beginPath(); x.moveTo(hx, hz); x.lineTo(...P(H[0] + n[0]*o.w, H[1] + n[1]*o.w)); x.stroke();
  }
  // wall-mounted pieces sit on the wall line
  for(const it of state.items){
    if(!CATALOG[it.type].wall) continue;
    const O = obbOf(it), [cx, cz] = P(O.x, O.z);
    x.save(); x.translate(cx, cz); x.rotate(-it.rot*Math.PI/180); x.fillStyle = it.color; rr(O.hx*2*sc, 3*u, u); x.fill(); x.restore();
  }
  return cv;
}
function drawWalkMap(){
  const cv = $("walkmap"), x = cv.getContext("2d"), S = cv.width;
  if(!walkMapBase || walkMapBase.width !== S) setupWalkMap();
  const {sc, ox, oz} = walkMapFrame(S), u = S/180, olive = getComputedStyle(document.documentElement).getPropertyValue("--olive").trim();
  x.clearRect(0, 0, S, S); x.drawImage(walkMapBase, 0, 0);
  const px = ox + walk.x*sc, pz = oz + walk.z*sc, a = -walk.yaw - Math.PI/2, r = 2.2*sc;
  // what you can see: a soft cone that fades out
  const g = x.createRadialGradient(px, pz, 0, px, pz, r);
  g.addColorStop(0, olive + "88"); g.addColorStop(1, olive + "00");
  x.fillStyle = g; x.beginPath(); x.moveTo(px, pz); x.arc(px, pz, r, a - 0.55, a + 0.55); x.closePath(); x.fill();
  x.fillStyle = "#fff"; x.beginPath(); x.arc(px, pz, 7*u, 0, Math.PI*2); x.fill();
  x.fillStyle = olive; x.beginPath(); x.arc(px, pz, 5*u, 0, Math.PI*2); x.fill();
  x.fillStyle = "#fff"; x.beginPath(); x.moveTo(px + Math.cos(a)*4*u, pz + Math.sin(a)*4*u); x.lineTo(px + Math.cos(a + 2.5)*2.6*u, pz + Math.sin(a + 2.5)*2.6*u); x.lineTo(px + Math.cos(a - 2.5)*2.6*u, pz + Math.sin(a - 2.5)*2.6*u); x.closePath(); x.fill();
}
// looking around: pointer lock where the browser allows it, otherwise drag
function walkLook(dx, dy, k){ walk.yaw -= dx*k; walk.pitch = clamp(walk.pitch - dy*k, -1.3, 1.3); }
document.addEventListener("mousemove", e => { if(walk && document.pointerLockElement === renderer.domElement) walkLook(e.movementX, e.movementY, 0.0022); });
$("walkexit").onclick = exitWalk;
$("vwalk").addEventListener("click", enterWalk);
const joy = $("joy"), knob = $("joyknob");
function joyMove(e){
  const r = joy.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2, max = r.width/2 - 24;
  let dx = e.clientX - cx, dy = e.clientY - cy; const m = Math.hypot(dx, dy);
  if(m > max){ dx *= max/m; dy *= max/m; }
  knob.style.transform = `translate(${dx}px, ${dy}px)`;
  if(walk) walk.joy = [dx/max, dy/max];
}
joy.addEventListener("pointerdown", e => { joy.setPointerCapture(e.pointerId); joyMove(e); });
joy.addEventListener("pointermove", e => { if(joy.hasPointerCapture(e.pointerId)) joyMove(e); });
for(const ev of ["pointerup","pointercancel"]) joy.addEventListener(ev, () => { knob.style.transform = ""; if(walk) walk.joy = [0,0]; });

/* ---------- Picking and dragging ---------- */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0,1,0), 0), hitP = new THREE.Vector3();
let drag = null, down = null;
function setNdc(e){
  const r = renderer.domElement.getBoundingClientRect();
  ndc.set(((e.clientX-r.left)/r.width)*2-1, -((e.clientY-r.top)/r.height)*2+1);
  ray.setFromCamera(ndc, camera);
}
function pickItem(){
  const hits = ray.intersectObjects(itemsGroup.children, true);
  // Prefer anything over rugs so rugs don't block furniture on top of them
  let best = null;
  for(const h of hits){
    let o = h.object; while(o && !o.userData.id) o = o.parent;
    if(!o) continue;
    const it = state.items.find(i => i.id === o.userData.id);
    if(!best) best = it;
    if(it && it.type !== "rug"){ best = it; break; }
  }
  return best;
}
function pickOpening(){
  const hit = ray.intersectObjects(openingMeshes.filter(g => g.parent && g.parent.visible), true)[0];
  if(!hit) return null;
  let o = hit.object; while(o && !o.userData.openingId) o = o.parent;
  const op = o && openings().find(x => x.id === o.userData.openingId);
  return op ? {op, dist:hit.distance} : null;
}
stage.addEventListener("pointerdown", e => {
  if(e.target !== renderer.domElement || e.button !== 0) return;
  if(viewer && !walk) return;
  if(walk){
    walk.look = {x:e.clientX, y:e.clientY, id:e.pointerId, moved:false};
    renderer.domElement.setPointerCapture?.(e.pointerId);
    return;
  }
  down = {x:e.clientX, y:e.clientY};
  setNdc(e);
  const oh = pickOpening();
  if(oh){
    const itemHit = ray.intersectObjects(itemsGroup.children, true).find(h => { let g = h.object; while(g && !g.userData.id) g = g.parent; const i = g && itemById(g.userData.id); return i && i.type !== "rug"; });
    if(!itemHit || oh.dist < itemHit.distance){
      controls.enabled = false; pushHistory();
      drag = {op:oh.op, moved:false, queued:false};
      renderer.domElement.setPointerCapture?.(e.pointerId);
      return;
    }
  }
  const it = pickItem();
  if(it){
    select(it.id);
    if(ray.ray.intersectPlane(plane, hitP)){
      controls.enabled = false;
      drag = {it, ox: it.x - (hitP.x + state.room.w/2), oz: it.z - (hitP.z + state.room.l/2), moved:false, pid:e.pointerId, start:{x:it.x, z:it.z, rot:it.rot}};
      pushHistory();
      renderer.domElement.setPointerCapture?.(e.pointerId);
    }
  }
}, {capture:true});
stage.addEventListener("pointermove", e => {
  if(walk && walk.look && e.pointerId === walk.look.id){
    walkLook(e.clientX - walk.look.x, e.clientY - walk.look.y, 0.004);
    if(Math.hypot(e.clientX - walk.look.x, e.clientY - walk.look.y) > 2) walk.look.moved = true;
    walk.look.x = e.clientX; walk.look.y = e.clientY; return;
  }
  if(!drag) return;
  setNdc(e);
  if(!ray.ray.intersectPlane(plane, hitP)) return;
  if(drag.op){
    const o = drag.op, len = wallLen(o.wall, state.room);
    const u = (o.wall === "back" || o.wall === "front") ? hitP.x + state.room.w/2 : hitP.z + state.room.l/2;
    o.pos = Math.round(clamp(round(u), o.w/2 + 0.05, len - o.w/2 - 0.05)*100)/100; drag.moved = true;
    if(!drag.queued){ drag.queued = true; requestAnimationFrame(() => { if(drag) drag.queued = false; buildRoom(); }); }
    return;
  }
  drag.it.x = round(hitP.x + state.room.w/2 + drag.ox);
  drag.it.z = round(hitP.z + state.room.l/2 + drag.oz);
  clampItem(drag.it); drag.moved = true;
  placeMesh(drag.it); if(selBox) selBox.update();
});
function endDrag(e){
  if(walk){
    // a click without dragging captures the mouse for game-style looking (desktop only, where allowed)
    if(walk.look && !walk.look.moved && !matchMedia("(pointer: coarse)").matches){ try{ const r = renderer.domElement.requestPointerLock(); if(r && r.catch) r.catch(() => {}); }catch(_){} }
    walk.look = null; return;
  }
  if(drag && drag.op){
    if(!drag.moved){ history.pop(); $("undo").disabled = history.length === 0; }
    else { buildRoom(); save(); if(panel === "room") renderOpenPop(); setStatus(t("st.openMoved", {name: openingName(drag.op)})); }
    drag = null; controls.enabled = true; down = null;
    return;
  }
  if(drag){
    if(!drag.moved){ history.pop(); $("undo").disabled = history.length === 0; }
    else { drag.it.prev = drag.start; renderList(); renderSel(); renderStats(); save(); }
    drag = null; controls.enabled = true;
  } else if(down && e && e.target === renderer.domElement && Math.hypot(e.clientX-down.x, e.clientY-down.y) < 5){
    select(null);
  }
  down = null;
}
stage.addEventListener("pointerup", endDrag);
stage.addEventListener("pointercancel", () => { if(drag){ drag = null; controls.enabled = true; } down = null; });

/* ---------- Editing ---------- */
function select(id){
  selectedId = id; updateSelectionBox(); renderSel(); renderList();
  if(rulerOn) drawRuler();
  if(id && panel !== "furniture" && !walk) setPanel("furniture");
}
function selected(){ return state.items.find(i => i.id === selectedId); }
function rotateSel(step=90){
  const it = selected(); if(!it) return;
  pushHistory(); it.prev = {x:it.x, z:it.z, rot:it.rot}; it.rot = (it.rot + step) % 360; clampItem(it); placeMesh(it); updateSelectionBox(); renderSel(); renderList(); renderStats(); save();
}
function deleteSel(){
  const it = selected(); if(!it) return;
  pushHistory(); state.items = state.items.filter(i => i !== it); selectedId = null; syncItems(); renderAll(); save();
}
function dupSel(){
  const it = selected(); if(!it) return;
  pushHistory();
  const n = Object.assign({}, it, {id:"i"+(uid++), x:it.x+0.3, z:it.z+0.3}); delete n.prev; clampItem(n);
  state.items.push(n); selectedId = n.id; syncItems(); renderAll(); save();
}
function addItem(type){
  pushHistory();
  const n = normItem({type, x:state.room.w/2, z:state.room.l/2, rot:0});
  state.items.push(n); selectedId = n.id; syncItems(); renderAll(); save();
}

/* ---------- Panels ---------- */
const fmt = v => v.toFixed(2);
function renderStats(){
  const {w:W, l:L} = state.room, area = W*L;
  const used = state.items.filter(i => i.type !== "rug" && !CATALOG[i.type].wall).reduce((s,i) => { const f = footprint(i); return s + f.w*f.d; }, 0);
  $("area").textContent = area.toFixed(1) + " m²";
  $("tapechip").textContent = t("stats.area", {a: area.toFixed(1), p: Math.round(used/area*100)});
  $("count").textContent = tn("pieces", state.items.length);
  $("furncount").textContent = state.items.length;
}
function renderList(){
  const ul = $("items"); ul.textContent = "";
  if(!state.items.length){ const li = document.createElement("li"); li.className = "empty"; li.textContent = t("list.empty"); ul.append(li); renderCart(); return; }
  for(const it of state.items){
    const li = document.createElement("li"), b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-current", it.id === selectedId ? "true" : "false");
    const dot = document.createElement("span"); dot.className = "dot"; dot.style.background = it.color;
    const nm = document.createElement("span"); nm.className = "nm"; nm.textContent = it.label || itemName(it.type);
    if(it.owned){ const y = document.createElement("i"); y.className = "mine"; y.textContent = t("mine.badge"); nm.append(" ", y); }
    const mm = document.createElement("span"); mm.className = "mm"; mm.textContent = `${posText(it.x, it.z)} · ${it.rot}°`;
    b.append(dot, nm, mm); b.onclick = () => select(it.id);
    li.append(b); ul.append(li);
  }
  renderCart();
}
/* ---------- Cart ---------- */
const won = n => "₩" + Math.round(n).toLocaleString("ko-KR");
function colorName(hex){
  const c = new THREE.Color(hex); let best = 0, bd = Infinity;
  SWATCHES.forEach((s,i) => { const o = new THREE.Color(s), d = (c.r-o.r)**2 + (c.g-o.g)**2 + (c.b-o.b)**2; if(d < bd){ bd = d; best = i; } });
  return t("sw." + best);
}
function unitPrice(type, w, d){
  const c = CATALOG[type], p = PRODUCTS[type].price;
  return c.resizable ? Math.max(49000, Math.round(p*(w*d)/(c.w*c.d)/1000)*1000) : p;
}
function cartGroups(){
  const m = new Map();
  for(const it of state.items){
    if(it.owned) continue;
    const c = CATALOG[it.type], f = footprint(it);
    const key = it.type + "|" + it.color.toLowerCase() + (c.resizable ? "|" + f.w.toFixed(2) + "x" + f.d.toFixed(2) : "");
    let g = m.get(key);
    if(!g){ g = {key, type:it.type, color:it.color, w:f.w, d:f.d, qty:0, ids:[], unit:unitPrice(it.type, f.w, f.d)}; m.set(key, g); }
    g.qty++; g.ids.push(it.id);
  }
  return [...m.values()];
}
function cartTotals(groups){
  const sub = groups.reduce((s,g) => s + g.unit*g.qty, 0);
  const ship = sub === 0 || sub >= FREE_DELIVERY ? 0 : DELIVERY_FEE;
  return {sub, ship, total: sub + ship};
}

/* ---------- Budget ---------- */
const subtotal = () => cartTotals(cartGroups()).sub;
function renderBudget(){
  const b = state.budget, sub = subtotal(), over = b > 0 && sub > b;
  for(const id of ["meter","cmeter"]){
    const m = $(id); m.hidden = !b; if(!b) continue;
    m.classList.toggle("over", over);
    m.querySelector(".mt").textContent = t("meter.of", {a: won(sub), b: won(b)});
    m.querySelector(".ml").textContent = over ? t("meter.over", {v: won(sub-b)}) : t("meter.left", {v: won(b-sub)});
    m.querySelector(".mf").style.width = Math.min(100, sub/b*100) + "%";
  }
  $("fitbtn").hidden = $("fitbtn2").hidden = !over;
  for(const c of $("budgetpicks").querySelectorAll(".chip")) c.setAttribute("aria-pressed", String(+c.dataset.v === b));
}
function setBudget(v){
  state.budget = Math.max(0, Math.round(+v || 0));
  $("budget").value = state.budget || "";
  renderCart(); save();
}
// Used when Claude isn't available: drop extras first, then downsize the bed, then larger pieces
const TRIM_STEPS = ["plant","beanbag","floor_lamp","rug","nightstand","armchair","SWAP_BED","wall_tv","tv_stand","dresser","bookshelf","dining_chair","coffee_table","wardrobe"];
function trimToBudget(){
  const b = state.budget, gone = [];
  if(!b) return gone;
  for(const step of TRIM_STEPS){
    if(subtotal() <= b) break;
    if(step === "SWAP_BED"){
      for(const it of state.items){ if(subtotal() <= b) break; if(it.type === "bed_double"){ it.type = "bed_single"; clampItem(it); gone.push("SWAP_BED"); } }
      continue;
    }
    let idx;
    while(subtotal() > b && (idx = state.items.map(i => i.type).lastIndexOf(step)) !== -1){
      state.items.splice(idx, 1); gone.push(step);
    }
  }
  return gone;
}
function budgetTip(gone){
  const names = [...new Set(gone)].map(k => k === "SWAP_BED" ? t("tip.swap") : (lang() === "en" ? itemName(k).toLowerCase() : itemName(k)));
  const list = names.length > 1 ? (lang() === "en" ? names.slice(0,-1).join(", ") + t("tip.and") + names.at(-1) : names.join(t("tip.and"))) : names[0];
  return t("tip.cut", {b: won(state.budget), list: (lang() === "en" ? t("tip.the") : "") + list, verb: names.length > 1 ? t("tip.were") : t("tip.was")});
}

// Product pictures are rendered from each piece's own 3D model, in its chosen colour
let thumbR = null, thumbScene = null, thumbCam = null;
const thumbCache = new Map();
function thumbFor(g){
  const ck = g.key + (modelCache[g.type] && modelCache[g.type].status === "ready" ? "|model" : "");
  if(thumbCache.has(ck)) return thumbCache.get(ck);
  if(!thumbR){
    thumbR = new THREE.WebGLRenderer({antialias:true, alpha:true, preserveDrawingBuffer:true});
    thumbR.setPixelRatio(1); thumbR.setSize(192, 192, false); thumbR.setClearColor(0x000000, 0);
    thumbR.outputEncoding = THREE.sRGBEncoding; thumbR.toneMapping = THREE.ACESFilmicToneMapping;
    thumbScene = new THREE.Scene();
    thumbScene.environment = roomEnv(thumbR);
    thumbScene.add(new THREE.HemisphereLight(0xffffff, 0x8a7a66, 0.35));
    const key = new THREE.DirectionalLight(0xfff1dc, 1.2); key.position.set(2, 4, 3); thumbScene.add(key);
    thumbCam = new THREE.PerspectiveCamera(30, 1, 0.01, 50);
  }
  const grp = new THREE.Group(); grp.userData.id = "thumb-" + g.type;
  BUILD[g.type](grp, g.w, g.d, g.color, CATALOG[g.type].h);
  thumbScene.add(grp);
  const box = new THREE.Box3().setFromObject(grp), size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3());
  const radius = Math.max(0.15, size.length()/2), dist = radius / Math.sin(THREE.MathUtils.degToRad(15)) * 1.02;
  thumbCam.position.copy(center).add(new THREE.Vector3(0.85, 0.7, 1.35).normalize().multiplyScalar(dist));
  thumbCam.lookAt(center);
  thumbR.render(thumbScene, thumbCam);
  const url = thumbR.domElement.toDataURL("image/png");
  thumbScene.remove(grp); disposeTree(grp);
  thumbCache.set(ck, url);
  return url;
}

const cartEl = $("cart");
let cartOpen = false, ordered = false;
function renderCart(){
  const groups = cartGroups(), tot = cartTotals(groups), n = state.items.length;
  $("cartrailsum").textContent = won(tot.sub);
  renderBudget();
  if(!cartOpen || ordered) return;
  $("cartsub").textContent = n ? tn("cart.sub", n) : t("cart.subEmpty");
  const ul = $("cartlist"); ul.textContent = "";
  if(!groups.length){
    const li = document.createElement("li"); li.className = "cartempty";
    const st = document.createElement("strong"); st.textContent = t("cart.emptyTitle"); li.append(st, document.createTextNode(t("cart.emptyText")));
    li.style.display = "block"; ul.append(li);
  }
  for(const g of groups){
    const li = document.createElement("li");
    const img = document.createElement("img"); img.className = "thumb"; img.alt = ""; img.width = 68; img.height = 68;
    try{ img.src = thumbFor(g); }catch(e){}
    const info = document.createElement("div"); info.className = "pinfo";
    const nm = document.createElement("span"); nm.className = "pname"; nm.textContent = prodName(g.type);
    const meta = document.createElement("span"); meta.className = "pmeta";
    const dot = document.createElement("span"); dot.className = "dot"; dot.style.background = g.color;
    const cm = `${Math.round(g.w*100)} × ${Math.round(g.d*100)} cm`;
    meta.append(dot, document.createTextNode(`${colorName(g.color)} · ${cm}`));
    info.append(nm, meta);
    const act = document.createElement("div"); act.className = "pact";
    const tag = document.createElement("span"); tag.className = "tag"; tag.textContent = won(g.unit*g.qty);
    act.append(tag);
    if(g.qty > 1){ const q = document.createElement("span"); q.className = "qty"; q.textContent = `${g.qty} × ${won(g.unit)}`; act.append(q); }
    const rm = document.createElement("button"); rm.type = "button"; rm.className = "linkbtn"; rm.textContent = g.qty > 1 ? t("cart.removeOne") : t("cart.remove");
    rm.setAttribute("aria-label", t("cart.removeAria", {p: prodName(g.type)}));
    rm.onclick = () => removeFromRoom(g.ids[g.ids.length-1]);
    const find = document.createElement("button"); find.type = "button"; find.className = "linkbtn findbtn"; find.textContent = t("shop.find");
    const row = shopRow(g);
    find.setAttribute("aria-expanded", "false");
    find.onclick = () => { row.hidden = !row.hidden; find.setAttribute("aria-expanded", String(!row.hidden)); };
    act.append(rm, find);
    li.append(img, info, act, row); ul.append(li);
  }
  $("csub").textContent = won(tot.sub);
  $("cshiplabel").textContent = tot.sub >= FREE_DELIVERY ? t("cart.deliveryFree") : t("cart.delivery");
  $("cship").textContent = tot.ship ? won(tot.ship) : (tot.sub ? t("cart.free") : won(0));
  $("ctotal").textContent = won(tot.total);
  $("checkout").disabled = !groups.length;
}
/* ---------- Find it in real stores ---------- */
// Each cart item can search Korean stores for something similar: the words shoppers type, a colour, and a size where it matters
const SHOP_WORDS = {bed_double:"더블 침대 프레임", bed_single:"싱글 침대 프레임", nightstand:"협탁", desk:"책상", office_chair:"사무용 의자", sofa:"3인용 소파",
  armchair:"1인 라운지 체어", coffee_table:"소파 테이블", tv_stand:"TV 거실장", wardrobe:"옷장", bookshelf:"큐브 선반", bookcase:"책장", dresser:"서랍장",
  dining_table:"식탁", dining_chair:"식탁 의자", rug:"러그", plant:"반려식물 화분", floor_lamp:"장스탠드", beanbag:"빈백", wall_tv:"벽걸이 TV",
  kitchen_counter:"주방 하부장", sink_counter:"싱크대 하부장", cooktop_counter:"2구 인덕션", fridge:"2도어 냉장고", microwave_cart:"전자레인지 수납장",
  kitchen_island:"아일랜드 식탁", bar_stool:"바 스툴", steel_shelf:"철제 선반", drawer_shelf:"서랍 선반장", toilet:"양변기", vanity:"세면대 하부장",
  shower:"샤워부스", bathtub:"욕조", washer:"드럼 세탁기 9kg", towel_rack:"수건걸이", mirror_cabinet:"욕실 거울 수납장"};
const SHOP_COLOR = ["화이트","베이지","오크","월넛","블루그레이","네이비","세이지 그린","테라코타","머스터드","차콜"];
const NO_COLOR = new Set(["plant","fridge","washer","toilet","vanity","shower","bathtub","cooktop_counter","microwave_cart","wall_tv","towel_rack","mirror_cabinet"]);
const SIZED = new Set(["desk","dining_table","wardrobe","bookcase","bookshelf","kitchen_counter","sink_counter","kitchen_island","drawer_shelf","steel_shelf","shower","bathtub"]);
function colorIndex(hex){
  const c = new THREE.Color(hex); let best = 0, bd = Infinity;
  SWATCHES.forEach((s, i) => { const o = new THREE.Color(s), d = (c.r-o.r)**2 + (c.g-o.g)**2 + (c.b-o.b)**2; if(d < bd){ bd = d; best = i; } });
  return best;
}
function shopQuery(g){
  const parts = [];
  if(!NO_COLOR.has(g.type)) parts.push(SHOP_COLOR[colorIndex(g.color)]);
  parts.push(SHOP_WORDS[g.type] || itemName(g.type));
  if(g.type === "rug") parts.push(`${Math.round(g.w*100)}x${Math.round(g.d*100)}`);
  else if(SIZED.has(g.type)) parts.push(`${Math.round(g.w*100)}cm`);
  return parts.join(" ");
}
const SHOPS = [
  ["ohou", "오늘의집", q => "https://ohou.se/search/index?query=" + encodeURIComponent(q)],
  ["ikea", "IKEA", q => "https://www.ikea.com/kr/ko/search/?q=" + encodeURIComponent(q)],
  ["coupang", "쿠팡", q => "https://www.coupang.com/np/search?q=" + encodeURIComponent(q)]
];
function shopRow(g){
  const row = document.createElement("div"); row.className = "shoprow"; row.hidden = true;
  const q = shopQuery(g), lbl = document.createElement("span"); lbl.className = "shopq"; lbl.textContent = t("shop.searching", {q});
  row.append(lbl);
  for(const [id, name, url] of SHOPS){
    const a = document.createElement("a"); a.className = "btn small shopbtn"; a.href = url(q); a.target = "_blank"; a.rel = "noopener"; a.textContent = name;
    a.setAttribute("aria-label", t("shop.aria", {store: name, q}));
    row.append(a);
  }
  return row;
}
function removeFromRoom(id){
  pushHistory();
  state.items = state.items.filter(i => i.id !== id);
  if(selectedId === id) selectedId = null;
  syncItems(); renderAll(); save();
}
function setCart(open){
  if(open) setPanel("cart");
  else if(panel === "cart") setPanel(null);
}
function showCartView(){
  ordered = false; $("cartview").hidden = false; $("orderview").hidden = true;
  $("checkout").hidden = false; $("backtocart").hidden = true;
  renderCart();
}
function checkout(){
  const groups = cartGroups(); if(!groups.length) return;
  ordered = true;
  $("orderno").textContent = t("cart.order", {n: String(Date.now()).slice(-6)});
  const ol = $("orderlist"); ol.textContent = "";
  for(const g of groups){
    const li = document.createElement("li");
    const a = document.createElement("span"); a.textContent = `${prodName(g.type)}${g.qty>1?" × "+g.qty:""}`;
    const b = document.createElement("span"); b.textContent = won(g.unit*g.qty);
    li.append(a, b); ol.append(li);
  }
  $("cartview").hidden = true; $("orderview").hidden = false;
  $("checkout").hidden = true; $("backtocart").hidden = false;
  $("cartsub").textContent = t("cart.demoSub");
}

$("checkout").onclick = checkout;
$("backtocart").onclick = showCartView;

function renderSel(){
  const it = selected(), p = $("selpanel");
  p.hidden = !it; if(!it) return;
  $("rot").hidden = !!CATALOG[it.type].wall;
  const pv = it.prev;
  $("putback").hidden = !(pv && (Math.abs(pv.x - it.x) > 0.001 || Math.abs(pv.z - it.z) > 0.001 || pv.rot !== it.rot));
  const c = CATALOG[it.type], f = footprint(it);
  $("selname").textContent = it.label || itemName(it.type);
  $("seldims").textContent = t("sel.dims", {w: Math.round(f.w*100), d: Math.round(f.d*100), h: Math.round(c.h*100), pos: posText(it.x, it.z), rot: it.rot});
  const sw = $("swatches"); sw.textContent = "";
  for(const col of SWATCHES){
    const b = document.createElement("button"); b.type = "button"; b.className = "sw"; b.style.background = col;
    b.setAttribute("aria-label", t("sel.color", {c: col})); b.setAttribute("aria-pressed", String(col.toLowerCase() === it.color.toLowerCase()));
    b.onclick = () => recolor(col); sw.append(b);
  }
  const ci = document.createElement("input"); ci.type = "color"; ci.id = "selcolor"; ci.value = it.color; ci.setAttribute("aria-label", t("sel.custom"));
  ci.onchange = () => recolor(ci.value); sw.append(ci);
}
function recolor(col){
  const it = selected(); if(!it) return;
  pushHistory(); it.color = col; syncItems(); renderSel(); renderList(); save();
}
function renderNotes(){
  let name = state.name || "", tips = state.tips || [];
  if(state.preset){
    const k = state.preset; name = t(`preset.${k}.name`);
    tips = [1,2,3].map(i => t(`preset.${k}.${i}`));
    if(state.cut && state.cut.length) tips = tips.slice(0,2).concat(budgetTip(state.cut));
  } else if((name || tips.length) && notesSourceLang() !== lang()){
    // Claude's notes were written in the other language: show a saved translation, or ask for one
    const tr = state.notesTr && state.notesTr[lang()];
    if(tr && tr.src === notesKey()){ name = tr.name; tips = tr.tips; }
    else translateNotes();
  }
  $("dname").textContent = name;
  const ul = $("tips"); ul.textContent = "";
  for(const tip of tips){ const li = document.createElement("li"); li.textContent = tip; ul.append(li); }
}
function renderRoomInputs(){
  $("rw").value = toShown(state.room.w); $("rl").value = toShown(state.room.l); $("rh").value = toShown(state.room.h);
  $("wallc").value = state.room.wall; $("floort").value = state.room.floor;
  $("floorcbtn").style.background = floorColorOf(state.room);
  $("budget").value = state.budget || "";
}
function renderAll(){ renderStats(); renderList(); renderSel(); renderNotes(); renderRoomInputs(); }

/* ---------- Room inputs ---------- */
function onRoomChange(){
  const rd = (id, def, lo, hi) => { const v = +$(id).value; return Math.round(clamp(v > 0 ? fromShown(v) : def, lo, hi)*100)/100; };
  const w = rd("rw", 3.6, 1.2, 10), l = rd("rl", 4.2, 1.2, 10), h = rd("rh", 2.5, 2.1, 4);
  if(w === state.room.w && l === state.room.l && h === state.room.h) { renderRoomInputs(); return; }
  pushHistory();
  Object.assign(state.room, {w, l, h});
  state.room.openings = cleanOpenings(state.room.openings, state.room);
  state.items.forEach(clampItem);
  buildRoom(); syncItems(); renderAll(); view3d(); save();
}
["rw","rl","rh"].forEach(id => $(id).addEventListener("change", onRoomChange));
$("wallc").addEventListener("change", () => { pushHistory(); state.room.wall = $("wallc").value; buildRoom(); save(); });
$("floort").addEventListener("change", () => { pushHistory(); state.room.floor = $("floort").value; state.room.floorColor = null; buildRoom(); renderRoomInputs(); if(!$("floorpop").hidden) renderFloorPop(); save(); });

// Floor colour picker: shades that suit the chosen floor, plus a custom colour
const floorPop = $("floorpop"), floorBtn = $("floorcbtn");
function setFloorColor(hex){
  if(hex.toLowerCase() === floorColorOf(state.room).toLowerCase()) return;
  pushHistory(); state.room.floorColor = hex; buildRoom(); renderRoomInputs(); renderFloorPop(); save();
}
function renderFloorPop(){
  const cur = floorColorOf(state.room).toLowerCase();
  floorPop.textContent = "";
  const h = document.createElement("p"); h.className = "fptitle"; h.textContent = t("floor.colourTitle", {floor: t("floor." + state.room.floor)});
  const grid = document.createElement("div"); grid.className = "fpgrid";
  for(const [key, hex] of FLOOR_SHADES[state.room.floor]){
    const b = document.createElement("button"); b.type = "button"; b.className = "fpsw";
    b.setAttribute("aria-pressed", String(hex === cur));
    const sw = document.createElement("i"); sw.style.background = hex;
    const nm = document.createElement("span"); nm.textContent = t("shade." + key);
    b.append(sw, nm); b.onclick = () => setFloorColor(hex); grid.append(b);
  }
  const row = document.createElement("label"); row.className = "fpcustom"; row.htmlFor = "floorcustom";
  const lab = document.createElement("span"); lab.textContent = t("floor.custom");
  const inp = document.createElement("input"); inp.type = "color"; inp.id = "floorcustom"; inp.value = cur;
  inp.onchange = () => setFloorColor(inp.value);
  row.append(lab, inp);
  floorPop.append(h, grid, row);
}
function setFloorPop(open){
  floorPop.hidden = !open; floorBtn.setAttribute("aria-expanded", String(open));
  if(open){ renderFloorPop(); floorPop.querySelector("button").focus(); }
}
floorBtn.onclick = () => setFloorPop(floorPop.hidden);


// Doors and windows panel
const openPop = $("openpop");
function openingName(o){
  const same = openings().filter(x => x.kind === o.kind);
  return t(o.kind === "door" ? "open.door" : "open.window", {n: same.indexOf(o) + 1});
}
function changeOpenings(fn, rerender){
  pushHistory(); fn();
  state.room.openings = cleanOpenings(state.room.openings, state.room);
  buildRoom(); save();
  if(rerender) renderOpenPop();
}
function freeSpot(kind, w){
  for(const wall of ["back","left","right","front"]){
    const len = wallLen(wall, state.room), taken = openings().filter(o => o.wall === wall);
    for(let pos = w/2 + 0.2; pos <= len - w/2 - 0.2; pos += 0.1){
      if(taken.every(o => Math.abs(o.pos - pos) >= (o.w + w)/2 + 0.2)) return {wall, pos};
    }
  }
  return {wall:"back", pos:state.room.w/2};
}
function numField(lbl, val, onSet, lo, hi){
  const l = document.createElement("label"), sp = document.createElement("span"), inp = document.createElement("input");
  sp.textContent = lbl + " (" + (cmMode() ? "cm" : "m") + ")";
  inp.type = "number"; inp.value = toShown(val); inp.step = cmMode() ? 5 : 0.05; inp.min = toShown(lo); inp.max = toShown(hi);
  inp.onchange = () => { const v = +inp.value; if(v > 0) changeOpenings(() => onSet(fromShown(v)), true); else inp.value = toShown(val); };
  l.append(sp, inp); return l;
}
function selField(lbl, val, opts, onSet){
  const l = document.createElement("label"), sp = document.createElement("span"), sel = document.createElement("select");
  sp.textContent = lbl;
  for(const [v, txt] of opts){ const op = document.createElement("option"); op.value = v; op.textContent = txt; sel.append(op); }
  sel.value = val; sel.onchange = () => changeOpenings(() => onSet(sel.value), true);
  l.append(sp, sel); return l;
}
function renderOpenPop(){
  openPop.textContent = "";
  const h = document.createElement("p"); h.className = "fptitle"; h.textContent = t("open.title"); openPop.append(h);
  const H = state.room.h, list = openings(), doorCount = list.filter(o => o.kind === "door").length;
  for(const o of list){
    const row = document.createElement("div"); row.className = "openrow";
    const head = document.createElement("div"); head.className = "orhead";
    const nm = document.createElement("strong"); nm.textContent = openingName(o);
    const rm = document.createElement("button"); rm.type = "button"; rm.className = "linkbtn"; rm.textContent = t("open.remove");
    rm.setAttribute("aria-label", t("open.removeAria", {name: openingName(o)}));
    rm.disabled = o.kind === "door" && doorCount <= 1;
    if(rm.disabled) rm.title = t("open.lastDoor");
    rm.onclick = () => changeOpenings(() => { state.room.openings = openings().filter(x => x !== o); }, true);
    head.append(nm, rm);
    const grid = document.createElement("div"); grid.className = "orgrid";
    const len = wallLen(o.wall, state.room);
    grid.append(
      selField(t("open.wall"), o.wall, WALLS4.map(w => [w, t("wall." + w)]), v => { o.wall = v; o.pos = wallLen(v, state.room)/2; }),
      numField(t(o.wall === "back" || o.wall === "front" ? "open.posX" : "open.posZ"), o.pos, v => { o.pos = v; }, 0, len),
      numField(t("open.width"), o.w, v => { o.w = v; }, o.kind === "door" ? 0.7 : 0.4, Math.min(o.kind === "door" ? 1.2 : 3, len - 0.2)));
    if(o.kind === "window") grid.append(numField(t("open.height"), o.h, v => { o.h = v; }, 0.3, H - 0.4), numField(t("open.sill"), o.sill, v => { o.sill = v; }, 0.1, H - 0.4));
    else grid.append(selField(t("open.swing"), o.swing, [["left", t("swing.left")], ["right", t("swing.right")]], v => { o.swing = v; }));
    row.append(head, grid); openPop.append(row);
  }
  const add = document.createElement("div"); add.className = "openadd";
  const wins = list.length - doorCount;
  const aw = document.createElement("button"); aw.type = "button"; aw.className = "btn small"; aw.textContent = t("open.addWindow"); aw.disabled = wins >= MAX_WINDOWS;
  aw.onclick = () => changeOpenings(() => { const sp = freeSpot("window", 1.0); state.room.openings.push({kind:"window", wall:sp.wall, pos:sp.pos, w:1.0, h:Math.min(1.2, state.room.h - 1.1), sill:0.9}); }, true);
  const ad = document.createElement("button"); ad.type = "button"; ad.className = "btn small"; ad.textContent = t("open.addDoor"); ad.disabled = doorCount >= MAX_DOORS;
  ad.onclick = () => changeOpenings(() => { const sp = freeSpot("door", 0.9); state.room.openings.push({kind:"door", wall:sp.wall, pos:sp.pos, w:0.9, swing:"right"}); }, true);
  add.append(aw, ad);
  const hint = document.createElement("p"); hint.className = "openhint"; hint.textContent = t("open.hint");
  openPop.append(add, hint);
}
function setOpenPop(open){ if(open) setPanel("room"); }

document.addEventListener("pointerdown", e => { if(!floorPop.hidden && !e.target.closest(".floorcol")) setFloorPop(false); });
floorPop.addEventListener("keydown", e => { if(e.key === "Escape"){ e.stopPropagation(); setFloorPop(false); floorBtn.focus(); } });

/* ---------- AI design ---------- */
// AI requests go to Roomize's own server (/api/ai), which holds the API key and enforces limits.
// The reply streams back as text; the server ends it with [[ROOMIZE_ERROR:code]] if something went wrong.
async function aiCall(task, prompt, opts = {}){
  const payload = {task, prompt};
  if(opts.image) payload.image = opts.image;
  const token = await accessToken();
  if(!token) throw {code:"not_signed_in"};
  let r;
  try{
    r = await fetch("/api/ai", {method:"POST", headers:{"Content-Type":"application/json", Authorization:"Bearer " + token}, body:JSON.stringify(payload), signal:opts.signal});
  }catch(e){ throw {code: opts.signal && opts.signal.aborted ? "cancelled" : "network"}; }
  if(!r.ok){ const j = await r.json().catch(() => ({})); throw {code:j.error || "server_error", guest:!!j.guest}; }
  const reader = r.body.getReader(), dec = new TextDecoder();
  let text = "";
  try{
    for(;;){
      const {done, value} = await reader.read();
      if(done) break;
      text += dec.decode(value, {stream:true});
      if(opts.onText) opts.onText({text});
    }
  }catch(e){ throw {code: opts.signal && opts.signal.aborted ? "cancelled" : "network"}; }
  const m = text.match(/\[\[ROOMIZE_ERROR:(\w+)\]\]/);
  if(m) throw {code:m[1]};
  return text;
}
const aiClient = {
  async json(prompt, opts = {}){
    const text = await aiCall(opts.modelTier === "quick" ? "translate" : "design", prompt, opts);
    const a = text.indexOf("{"), b = text.lastIndexOf("}");
    if(a < 0 || b < a) throw {code:"invalid_json"};
    try{ return JSON.parse(text.slice(a, b + 1)); }catch(e){ throw {code:"invalid_json"}; }
  }
};
const samplePromise = Promise.resolve(aiClient);
samplePromise.then(sp => { aiReady = !!sp; if(panel === "fit") renderFitPop(); });
let ctl = null;

// Notes written by Claude follow the chosen language: translated once per language, then saved with the room
const notesKey = () => JSON.stringify([state.name || "", state.tips || []]);
const notesSourceLang = () => state.notesLang || (/[\uac00-\ud7a3]/.test((state.name || "") + (state.tips || []).join(" ")) ? "ko" : "en");
const notesPending = new Set();
async function translateNotes(){
  const target = lang(), key = notesKey(), job = target + key;
  if(notesPending.has(job) || aiOff) return;
  notesPending.add(job);
  try{
    const sample = await samplePromise;
    if(!sample) return;
    const prompt = `Translate this room name and these interior design tips into ${target === "ko" ? "natural, friendly Korean (해요체)" : "natural English"}. Keep every number, measurement and ₩ amount exactly as written. Reply with only JSON in this shape: {"name":"...","tips":["...","..."]}\n\n${JSON.stringify({name: state.name || "", tips: state.tips || []})}`;
    const out = await sample.json(prompt, {modelTier: "quick"});
    const tips = Array.isArray(out && out.tips) ? out.tips.filter(x => typeof x === "string").slice(0, 3) : null;
    if(!out || typeof out.name !== "string" || !tips) return;
    if(notesKey() !== key) return;
    state.notesTr = state.notesTr || {};
    state.notesTr[target] = {src: key, name: out.name.slice(0, 60), tips};
    save();
    if(lang() === target) renderNotes();
  }catch(e){
    // Leave the notes as written; translation is a convenience
  }finally{
    notesPending.delete(job);
  }
}

// Doors and windows in the words the AI gets
const WALL_WORDS = {back:o => `back wall (z = 0), from x = ${(o.pos - o.w/2).toFixed(2)} to ${(o.pos + o.w/2).toFixed(2)}`,
  front:o => `front wall (z = ${state.room.l}), from x = ${(o.pos - o.w/2).toFixed(2)} to ${(o.pos + o.w/2).toFixed(2)}`,
  left:o => `left wall (x = 0), from z = ${(o.pos - o.w/2).toFixed(2)} to ${(o.pos + o.w/2).toFixed(2)}`,
  right:o => `right wall (x = ${state.room.w}), from z = ${(o.pos - o.w/2).toFixed(2)} to ${(o.pos + o.w/2).toFixed(2)}`};
function zoneText(o){
  if(!o) return "";
  const z = openingZone(o, o.w), f = v => v.toFixed(2);
  return `x ${f(z.x - z.hx)} to ${f(z.x + z.hx)}, z ${f(z.z - z.hz)} to ${f(z.z + z.hz)}`;
}
function describeOpening(o){
  return o.kind === "window"
    ? `- A window on the ${WALL_WORDS[o.wall](o)}, sill ${o.sill} m high, top ${(o.sill + o.h).toFixed(2)} m.`
    : `- A door on the ${WALL_WORDS[o.wall](o)}. It swings inward, so keep ${zoneText(o)} completely empty.`;
}
const KIND_WORDS = {bedroom:"a bedroom", living:"a living room", kitchen:"a kitchen", bathroom:"a bathroom", dining:"a dining room", study:"a study or home office", oneroom:"a Korean one-room flat (원룸): bed, desk and a small kitchen in one room"};
const KIND_RULES = {
  kitchen:"- Put counters, the sink counter, the cooktop counter and the fridge along the walls in a sensible cooking order (fridge, sink, cooktop). Counters may stand side by side with no gap.\n- Leave at least 0.9 m in front of counters and the fridge.",
  bathroom:"- Put the toilet, washbasin and bath or shower against walls. Leave 0.6 m clear in front of the toilet and the washbasin.\n- mirror_cabinet and towel_rack hang on a wall; the mirror cabinet goes above the washbasin.\n- Bathrooms are small: use only what fits.",
  oneroom:"- Keep the kitchen pieces together along one wall, near the door if possible. Keep the bed away from the cooktop.",
  dining:"- Put the dining table where every chair can slide out (0.7 m behind each chair)."
};
function catalogText(){
  const first = KIND_ITEMS[roomKind()];
  return [...first, ...Object.keys(CATALOG).filter(k => !first.includes(k))].map(k => [k, CATALOG[k]]).map(([k,c]) => `- ${k}: ${c.label}, ${c.w} x ${c.d} m, ${won(PRODUCTS[k].price)}${c.resizable?` (you may set w and d; then its price is ${won(PRODUCTS[k].price)} x (w x d) / (${c.w} x ${c.d}), rounded to the nearest ₩1,000 and at least ₩49,000)`:""}`).join("\n");
}
function buildPrompt(ask, keep){
  const {w:W, l:L, h:H} = state.room;
  let p = `You are an interior designer placing furniture in a 3D room planner. Lay out the room the user describes.

ROOM
- This room is ${KIND_WORDS[roomKind()]}. Design it as one, using the pieces that suit it (listed first in the catalog).
- Width (x axis) ${W} m, length (z axis) ${L} m, ceiling ${H} m.
- Coordinates are meters. x runs from 0 (left wall) to ${W} (right wall). z runs from 0 (back wall) to ${L} (front wall).
${openings().map(describeOpening).join("\n")}

FURNITURE CATALOG (type: name, width x depth, price in Korean won). Use only these types. The first ones suit this room type.
${catalogText()}

PLACEMENT RULES
- x and z are the CENTER of each item.
- rot is degrees around the vertical axis. rot 0 = the item's front faces +z (toward the front wall). rot 180 = faces the back wall. rot 90 = faces +x (right wall). rot 270 = faces -x (left wall).
- An item with its back against a wall: back wall -> rot 0, front wall -> rot 180, left wall -> rot 90, right wall -> rot 270. Beds put their headboard against a wall the same way.
- At rot 0 or 180 the width runs along x; at 90 or 270 the width runs along z. Put a wall-backed item's center half its depth from that wall.
- Every item must be fully inside the room. No overlaps, except rugs (which go under furniture) and chairs tucked at a desk or table facing it.
- wall_tv hangs flat on a wall at TV height (its back against the wall, like any wall-backed item). It may sit above low furniture such as a dresser or tv_stand, so it does not count as an overlap. It suits small rooms with no space for a TV stand. Do not use wall_tv and tv_stand together.
- Leave walkways of at least 0.6 m. Don't block the window with tall furniture (wardrobe, bookshelf).
- Keep clear floor in front of each piece so it can be used: wardrobe half its width (at least 0.6 m), dresser and drawer shelf 0.75 m, bookshelf, bookcase and steel shelf 0.5 m, desk 0.7 m (its chair may stand there), fridge and every kitchen counter 0.9 m, washer 0.7 m, toilet, washbasin, shower and bathtub 0.6 m. Nothing else may stand in that space, and it must not run into a wall.
- A coffee table goes about 0.45 m in front of a sofa.
- Use 5 to 14 items that fit the request and the room size (fewer in a small bathroom). Choose colors that form one coherent palette for the style asked for.
${KIND_RULES[roomKind()] ? KIND_RULES[roomKind()] + "\n" : ""}`;
  if(state.budget){
    p += `
BUDGET
- The total price of all items must be at most ${won(state.budget)}. Add up the prices before you answer, working out the price of any piece you resize with its formula, and aim to stay at least 3% under the budget.
- Prefer fewer or cheaper pieces over going over budget. A single bed instead of a double, or skipping extras, is fine.
- One of the tips must say briefly how the budget was spent.
`;
  }
  if(keep){
    const cur = state.items.map(i => { const o = {type:i.type, x:+fmt(i.x), z:+fmt(i.z), rot:i.rot, color:i.color}; if(i.w) o.w = i.w; if(i.d) o.d = i.d; return o; });
    p += `
CURRENT LAYOUT (wall ${state.room.wall}, floor ${state.room.floor} in ${floorColorOf(state.room)}):
${JSON.stringify(cur)}
Change this layout according to the user's request. Keep items the request doesn't mention where they are, unless they must move to make room.
A chair belongs to the desk, table or island it is tucked at. If you move or turn that desk, table or island, move and turn its chairs with it so they stay in the same place in front of it.
`;
  }
  p += `
USER REQUEST: "${ask.replace(/"/g,"'")}"

${t("ai.lang")}

Reply with only JSON in exactly this shape:
{"name":"short room name","wall":"#hex soft wall paint","floor":"wood_light|wood_dark|concrete|carpet","floorColor":"#hex colour of the floor (a carpet colour, a concrete grey or a wood stain)","items":[{"type":"desk","x":2.85,"z":0.3,"rot":0,"color":"#b8926a"}],"tips":["one short sentence on a design choice","another","another"]}`;
  return p;
}

// Chairs and the desk, table or island they sit at. If an AI change moves the desk but leaves its chair
// where it was, the chair is carried along so it keeps the same spot in front of it.
const CHAIR_HOSTS = {office_chair:["desk"], dining_chair:["dining_table","kitchen_island","desk"], bar_stool:["kitchen_island","dining_table"]};
function chairLinks(items){
  const links = [];
  for(const ch of items){
    const hosts = CHAIR_HOSTS[ch.type]; if(!hosts) continue;
    let best = null;
    for(const h of items){
      if(!hosts.includes(h.type)) continue;
      const O = obbOf(h), gap = obbDist(O, ch.x, ch.z);
      if(gap > 0.45 || (best && gap >= best.gap)) continue;
      const d = [ch.x - h.x, ch.z - h.z];
      best = {gap, chair:{type:ch.type, x:ch.x, z:ch.z, rot:ch.rot}, host:{type:h.type, x:h.x, z:h.z, rot:h.rot}, lx:dot2(d, O.ux), lz:dot2(d, O.uz), drot:ch.rot - h.rot, chairItem:ch, hostItem:h};
    }
    if(best) links.push(best);
  }
  return links;
}
function carryChairs(links){
  let moved = 0;
  const used = new Set();
  for(const L of links){
    // the same desk after the change: the nearest one of its type
    const hosts = state.items.filter(i => i.type === L.host.type);
    if(!hosts.length) continue;
    const h = hosts.reduce((a, b) => Math.hypot(b.x - L.host.x, b.z - L.host.z) < Math.hypot(a.x - L.host.x, a.z - L.host.z) ? b : a);
    if(Math.hypot(h.x - L.host.x, h.z - L.host.z) < 0.05 && h.rot === L.host.rot) continue;
    // only a chair that was left exactly where it was
    const ch = state.items.find(i => i.type === L.chair.type && !used.has(i) && Math.hypot(i.x - L.chair.x, i.z - L.chair.z) < 0.05 && i.rot === L.chair.rot);
    if(!ch) continue;
    const O = obbOf(h), [x, z] = obbPoint(O, L.lx, L.lz);
    ch.x = x; ch.z = z; ch.rot = ((Math.round(h.rot + L.drot) % 360) + 360) % 360;
    clampItem(ch); used.add(ch); moved++;
  }
  return moved;
}

// Starter layouts and AI designs are tidied before you see them: any piece that breaks a fit rule moves to the
// nearest spot where it doesn't, along its wall if it stands against one. Chairs move with their desk or table.
// Rooms you arrange yourself are never changed.
const FIT_WEIGHT = {overlap:4, door:4, window:3, clear:2, reach:1};
const fitScore = probs => probs.reduce((s, p) => s + (FIT_WEIGHT[p.kind] || 1), 0);
const areaOf = it => { const f = footprint(it); return f.w*f.d; };
// the fit rules that involve just this piece (everything except walkways), so a spot can be tried quickly
function localClash(it, items){
  const W = state.room.w, L = state.room.l, c = CATALOG[it.type], O = obbOf(it), f = footprint(it);
  if(it.x - f.hx < -0.01 || it.x + f.hx > W + 0.01 || it.z - f.hz < -0.01 || it.z + f.hz > L + 0.01) return true;
  for(const o of items) if(o !== it && !overlapAllowed(it, o) && obbHit(O, obbOf(o))) return true;
  if(it.type !== "rug" && !c.wall){
    for(const d of openings().filter(o => o.kind === "door")) if(obbHit(O, openingZone(d, d.w))) return true;
    if(c.h >= 1.2 && it.type !== "floor_lamp") for(const w of openings().filter(o => o.kind === "window")) if(obbHit(O, openingZone(w, 0.6))) return true;
  }
  const Z = clearZoneOf(it);
  if(Z && (!zoneInside(Z, W, L) || items.some(o => o !== it && !clearAllowed(it, o) && obbHit(Z, obbOf(o))))) return true;
  for(const o of items){ if(o === it) continue; const Zo = clearZoneOf(o); if(Zo && !clearAllowed(o, it) && obbHit(Zo, O)) return true; }
  return false;
}
function settleLayout(){
  if(!state.items.length) return [];
  let probs = runFitCheck(), score = fitScore(probs);
  // 1. small nudges for the pieces with problems (and, for a piece you can't reach, the pieces around it)
  for(let round = 0; round < 30 && score > 0; round++){
    let better = null;
    for(const it of settleOrder(probs).slice(0, 10)){ better = moveToBetterSpot(it, score, nearbyTries(it)); if(better !== null) break; }
    if(better === null) break;
    score = better; probs = runFitCheck();
  }
  // 2. still stuck: look anywhere in the room, and let small decor step aside if it is in the way
  for(let round = 0; round < 12 && score > 0; round++){
    let better = null;
    for(const it of settleOrder(probs).slice(0, 8)){
      better = moveToBetterSpot(it, score, roomTries(it));
      if(better === null) better = makeWayFor(it, score);
      if(better !== null) break;
    }
    if(better === null) break;
    score = better; probs = runFitCheck();
  }
  return probs;
}
const DECOR = new Set(["plant","floor_lamp","nightstand","beanbag"]);
function settleOrder(probs){
  const order = [];
  const add = it => { if(it && it.type !== "rug" && !order.includes(it)) order.push(it); };
  for(const p of probs){
    const a = itemById(p.ids[0]), b = p.ids[1] && itemById(p.ids[1]);
    if(p.kind === "overlap") [a, b].sort((x, y) => areaOf(x) - areaOf(y)).forEach(add);
    else if(p.kind === "clear"){ add(b); add(a); }
    else if(p.kind === "reach"){ const O = obbOf(a); state.items.filter(o => o !== a && obbDist(O, o.x, o.z) < 1.2).sort((x, y) => areaOf(x) - areaOf(y)).forEach(add); add(a); }
    else add(a);
  }
  return order;
}
function nearbyTries(it){
  const tries = [];
  for(const rot of [it.rot, (it.rot + 90) % 360, (it.rot + 270) % 360, (it.rot + 180) % 360])
    for(let r = 0.05; r <= 1.6; r += 0.05) for(let k = 0; k < 16; k++){
      const a = k*Math.PI/8;
      tries.push({x: it.x + Math.cos(a)*r, z: it.z + Math.sin(a)*r, rot, cost: r + (rot === it.rot ? 0 : 0.6), wall: true});
    }
  return tries.sort((p, q) => p.cost - q.cost);
}
// every wall, back to the wall, in 10 cm steps; then the open floor
function roomTries(it){
  const W = state.room.w, L = state.room.l, tries = [], c = CATALOG[it.type];
  for(const [rot, wall] of [[0, "back"], [180, "front"], [90, "left"], [270, "right"]]){
    const probe = {...it, rot}, f = footprint(probe), len = wall === "back" || wall === "front" ? W : L, half = wall === "back" || wall === "front" ? f.hx : f.hz;
    for(let s = half; s <= len - half + 0.001; s += 0.1){
      const x = wall === "back" || wall === "front" ? s : wall === "left" ? f.hx : W - f.hx;
      const z = wall === "left" || wall === "right" ? s : wall === "back" ? f.hz : L - f.hz;
      tries.push({x, z, rot, cost: Math.hypot(x - it.x, z - it.z) + (rot === it.rot ? 0 : 0.3)});
    }
  }
  if(!c.wall) for(const rot of [it.rot, (it.rot + 90) % 360]) for(let x = 0.2; x < W; x += 0.2) for(let z = 0.2; z < L; z += 0.2)
    tries.push({x, z, rot, cost: Math.hypot(x - it.x, z - it.z) + (rot === it.rot ? 0 : 0.3) + (REACH_FRONT.has(it.type) || CLEAR_FRONT[it.type] ? 1 : 0.2)});
  return tries.sort((p, q) => p.cost - q.cost);
}
function moveToBetterSpot(it, score, tries, limit = 60){
  const W = state.room.w, L = state.room.l;
  const home = {x: it.x, z: it.z, rot: it.rot};
  // its chairs come along
  const links = chairLinks(state.items).filter(l => l.hostItem === it);
  const chairsHome = links.map(l => ({ch: l.chairItem, x: l.chairItem.x, z: l.chairItem.z, rot: l.chairItem.rot}));
  const f0 = footprint(it), onWall = Math.min(it.z - f0.hz, L - it.z - f0.hz, it.x - f0.hx, W - it.x - f0.hx) < 0.06;
  const place = p => {
    it.x = p.x; it.z = p.z; it.rot = p.rot; clampItem(it);
    if(p.wall && onWall && !CATALOG[it.type].wall){
      // a nudged wall-backed piece keeps its back on a wall
      const f = footprint(it), gaps = [[it.z - f.hz, () => it.z = f.hz], [L - it.z - f.hz, () => it.z = L - f.hz], [it.x - f.hx, () => it.x = f.hx], [W - it.x - f.hx, () => it.x = W - f.hx]];
      const near = gaps.reduce((a, b) => b[0] < a[0] ? b : a); if(near[0] < 0.4) near[1]();
    }
    const O = obbOf(it);
    for(const l of links){ const [x, z] = obbPoint(O, l.lx, l.lz); l.chairItem.x = x; l.chairItem.z = z; l.chairItem.rot = ((Math.round(it.rot + l.drot) % 360) + 360) % 360; clampItem(l.chairItem); }
  };
  const restore = () => { Object.assign(it, home); for(const c of chairsHome) Object.assign(c.ch, {x: c.x, z: c.z, rot: c.rot}); };
  let checked = 0;
  for(const p of tries){
    place(p);
    if(localClash(it, state.items) || links.some(l => localClash(l.chairItem, state.items))) continue;
    if(++checked > limit) break;
    const s2 = fitScore(runFitCheck());
    if(s2 < score) return s2;
  }
  restore();
  return null;
}
// a stuck piece: move the plants, lamps and nightstands near it out of the way, place it, then find them new spots
function makeWayFor(it, score){
  const O = obbOf(it), aside = state.items.filter(o => o !== it && DECOR.has(o.type) && obbDist(O, o.x, o.z) < 2.5);
  if(!aside.length) return null;
  const saved = state.items.slice(), homes = saved.map(o => ({o, x: o.x, z: o.z, rot: o.rot}));
  state.items = state.items.filter(o => !aside.includes(o));
  const base = fitScore(runFitCheck());
  const got = moveToBetterSpot(it, base + 1, roomTries(it));
  if(got !== null){
    for(const o of aside){
      state.items.push(o);
      const now = fitScore(runFitCheck());
      if(now > 0) moveToBetterSpot(o, now, roomTries(o), 80);
    }
    const final = fitScore(runFitCheck());
    if(final < score) return final;
  }
  // no better: put everything back as it was
  state.items = saved; for(const h of homes) Object.assign(h.o, {x: h.x, z: h.z, rot: h.rot});
  return null;
}
function setBusy(on, text){
  $("busy").hidden = !on; $("go").disabled = on;
  if(text) $("busytext").textContent = text;
}
let statusTimer = null;
function setStatus(text, err){
  const el = $("status"); el.textContent = text || ""; el.className = "status" + (err ? " err" : "") + (text ? " on" : "");
  clearTimeout(statusTimer);
  if(text) statusTimer = setTimeout(() => el.classList.remove("on"), err ? 12000 : 6000);
}

const ERR_CODES = ["rate_limited","refused","invalid_json","not_signed_in","network","server_error"];
let lastErrGuest = false;
const errText = code => code === "limit_reached" ? t(lastErrGuest ? "err.limitGuest" : "err.limitDaily") : ERR_CODES.includes(code) ? t("err." + code) : null;
let aiOff = false;

async function design(opts){
  opts = opts || {};
  const ask = opts.ask || $("prompt").value.trim() || $("prompt").placeholder;
  const keep = opts.keep ?? ($("keep").checked && state.items.length > 0);
  const sample = aiOff ? null : await samplePromise;
  if(!sample){
    if(opts.fit){ offlineFit(); return; }
    offlineDesign(ask, t("st.offline"));
    return;
  }
  ctl = new AbortController();
  setBusy(true, t("busy.design")); setStatus("");
  try{
    const data = await sample.json(buildPrompt(ask, keep), {
      signal: ctl.signal, cache: false,
      onText: ({text}) => { const n = (text.match(/"type"/g) || []).length; if(n) $("busytext").textContent = tn("busy.placing", n); }
    });
    if(!data || !Array.isArray(data.items)) throw {code:"invalid_json"};
    const links = keep ? chairLinks(state.items) : [];
    pushHistory();
    applyDesign(data, false);
    if(links.length) carryChairs(links);
    settleLayout();
    state.notesLang = lang();
    selectedId = null; buildRoom(); syncItems(); renderAll(); save();
    const sub = subtotal();
    const issues = runFitCheck().length;
    if(state.budget && sub > state.budget) setStatus(t("st.over", {v: won(sub - state.budget)}), true);
    else if(issues) setStatus(tn("st.fitProblems", issues), true);
    else setStatus(state.budget ? t("st.placedTotal", {n: state.items.length, v: won(sub)}) : t("st.placed", {n: state.items.length}));
    $("keep").checked = true;
  }catch(e){
    const code = e && e.code; lastErrGuest = !!(e && e.guest);
    if(code === "cancelled"){ setStatus(t("st.stopped")); }
    else if(code === "not_granted" || code === "sampling_disabled" || code === "not_declared" || code === "capability_disabled"){
      aiOff = true; if(opts.fit) offlineFit(); else offlineDesign(ask, errText(code) || t("err.not_granted"));
    }
    else setStatus(errText(code) || t("st.failed"), true);
  }finally{
    setBusy(false); ctl = null;
  }
}
function offlineDesign(ask, note){
  pushHistory();
  applyDesign(preset(pickPreset(ask)), false);
  settleLayout();
  state.cut = trimToBudget();
  selectedId = null; buildRoom(); syncItems(); renderAll(); save();
  setStatus(note);
}
function offlineFit(){
  pushHistory();
  const gone = trimToBudget();
  if(gone.length){ if(state.preset) state.cut = (state.cut || []).concat(gone); else state.tips = state.tips.slice(0,2).concat(budgetTip(gone)); }
  selectedId = null; syncItems(); renderAll(); save();
  const over = subtotal() > state.budget;
  setStatus(over ? t("st.stillOver") : tn("st.trimmed", gone.length), over);
}
function fitBudget(){
  if(!state.budget || subtotal() <= state.budget) return;
  setCart(false);
  design({fit:true, keep:true, ask:`Bring the total price under ${won(state.budget)}. Swap pieces for cheaper ones or remove the least important ones. Keep everything else where it is.`});
}

/* ---------- Wiring ---------- */
$("go").onclick = () => design();
$("fitbtn").onclick = fitBudget;
$("fitbtn2").onclick = fitBudget;
$("budget").addEventListener("change", () => setBudget($("budget").value));
$("budgetpicks").addEventListener("click", e => { const b = e.target.closest(".chip"); if(b) setBudget(b.dataset.v); });
$("stop").onclick = () => ctl && ctl.abort();
$("prompt").addEventListener("keydown", e => { if(e.key === "Enter" && (e.metaKey || e.ctrlKey)) design(); });
$("chips").addEventListener("click", e => { const b = e.target.closest(".chip"); if(b){ $("prompt").value = b.textContent; $("keep").checked = false; } });
$("undo").onclick = undo;
function undo(){
  if(!history.length) return;
  restore(history.pop()); $("undo").disabled = history.length === 0;
  if(selectedId && !selected()) selectedId = null;
  buildRoom(); syncItems(); renderAll(); save();
}
$("rot").onclick = () => rotateSel(90);
// Put back: return the selected piece to exactly where it was before its last move or turn
$("putback").onclick = () => {
  const it = selected(); if(!it || !it.prev) return;
  pushHistory();
  Object.assign(it, {x: it.prev.x, z: it.prev.z, rot: it.prev.rot}); delete it.prev;
  clampItem(it); placeMesh(it); updateSelectionBox(); renderSel(); renderList(); renderStats(); save();
  setStatus(t("st.putback", {item: itemName(it.type)}));
};
$("del").onclick = deleteSel;
$("dup").onclick = dupSel;
$("v3d").onclick = view3d;
const app = $("app");
// The tool rail opens one panel at a time; clicking the open one again closes it
let panel = null;
const PANEL_TITLES = {design:"nav.designTitle", furniture:"items.title", room:"room.aria", fit:"fit.title", cart:"cart.title", share:"share.title"};
function setPanel(name){
  if(name === panel) return;
  if(panel === "cart" && ordered) showCartView();
  panel = name;
  $("panel").hidden = !name;
  for(const p of document.querySelectorAll("#panel .pane")) p.hidden = p.dataset.pane !== name;
  for(const b of document.querySelectorAll("#rail .railbtn")) b.setAttribute("aria-pressed", String(b.dataset.panel === name));
  cartOpen = name === "cart";
  if(name) $("paneltitle").textContent = t(PANEL_TITLES[name]);
  if(name === "cart") renderCart();
  if(name === "fit") renderFitPop();
  if(name === "room") renderOpenPop();
  if(name === "share") renderShare();
}
for(const b of document.querySelectorAll("#rail .railbtn")) b.addEventListener("click", () => setPanel(panel === b.dataset.panel ? null : b.dataset.panel));
$("panelclose").onclick = () => setPanel(null);
setPanel(matchMedia("(min-width: 861px)").matches ? "design" : null);
new ResizeObserver(() => app.style.setProperty("--top-h", $("topbar").offsetHeight + "px")).observe($("topbar"));
// Hide every panel so only the room shows; the drawer and cart keep their open/closed state underneath
const showBtn = $("showbtn");
let idleTimer = null;
const isBare = () => app.classList.contains("bare");
function wake(){ showBtn.classList.remove("idle"); clearTimeout(idleTimer); idleTimer = setTimeout(() => showBtn.classList.add("idle"), 2500); }
function setBare(on){
  app.classList.toggle("bare", on);
  showBtn.hidden = !on;
  if(on){ wake(); showBtn.focus({preventScroll:true}); }
  else { clearTimeout(idleTimer); showBtn.classList.remove("idle"); $("hidebtn").focus({preventScroll:true}); }
}
$("hidebtn").onclick = () => setBare(true);

// 3D / Top switch shows which view is active
function markView(v){ viewMode = v; $("rulerbtn").hidden = v !== "top"; $("v3d").setAttribute("aria-pressed", String(v === "3d")); $("vtop").setAttribute("aria-pressed", String(v === "top")); $("vwalk").setAttribute("aria-pressed", String(v === "walk")); }
$("v3d").addEventListener("click", () => { exitWalk(); markView("3d"); });
$("vtop").addEventListener("click", () => { exitWalk(); markView("top"); });

// Account menu: Settings and Sign out live behind the avatar
const whoBtn = $("whobtn"), whoMenu = $("whomenu");
function setMenu(open){
  whoMenu.hidden = !open; whoBtn.setAttribute("aria-expanded", String(open));
  if(open) whoMenu.querySelector("button").focus();
}
whoBtn.onclick = () => setMenu(whoMenu.hidden);
whoMenu.addEventListener("click", () => setMenu(false), true);
document.addEventListener("pointerdown", e => { if(!whoMenu.hidden && !e.target.closest("#who")) setMenu(false); });
whoMenu.addEventListener("keydown", e => {
  const items = [...whoMenu.querySelectorAll("button")], i = items.indexOf(document.activeElement);
  if(e.key === "Escape"){ e.stopPropagation(); setMenu(false); whoBtn.focus(); }
  else if(e.key === "ArrowDown"){ e.preventDefault(); items.at((i + 1) % items.length).focus(); }
  else if(e.key === "ArrowUp"){ e.preventDefault(); items.at((i - 1) % items.length).focus(); }
});
showBtn.onclick = () => setBare(false);
for(const ev of ["pointermove","pointerdown"]) window.addEventListener(ev, () => { if(isBare()) wake(); }, {passive:true});
$("vtop").onclick = viewTop;
const addSel = $("addtype");
// pieces for this room type first, then everything else
function renderAddOptions(){
  const cur = addSel.value, first = KIND_ITEMS[roomKind()]; addSel.textContent = "";
  for(const [label, keys] of [[t("add.forRoom", {kind: t("kind." + roomKind())}), first], [t("add.other"), Object.keys(CATALOG).filter(k => !first.includes(k))]]){
    const og = document.createElement("optgroup"); og.label = label;
    for(const k of keys){ const o = document.createElement("option"); o.value = k; o.textContent = itemName(k); og.append(o); }
    addSel.append(og);
  }
  if(cur && CATALOG[cur]) addSel.value = cur;
}
renderAddOptions();
$("add").onclick = () => addItem(addSel.value);
function kindChips(box, kind){
  [...box.querySelectorAll(".chip")].slice(0, 4).forEach((b, i) => {
    const key = kind !== "bedroom" ? `chip.${kind}.${i + 1}` : `chip.${i + 1}`;
    b.dataset.i18n = key; b.textContent = t(key);
  });
}
function renderKindSelect(){
  const sel = $("rkind"); sel.textContent = "";
  for(const k of ROOM_KINDS){ const o = document.createElement("option"); o.value = k; o.textContent = t("kind." + k); sel.append(o); }
  sel.value = roomKind();
  kindChips($("chips"), roomKind());
}
renderKindSelect();
$("rkind").addEventListener("change", e => {
  state.room.kind = e.target.value; save(); renderAddOptions(); kindChips($("chips"), roomKind());
  setStatus(t("kind.changed", {kind: t("kind." + roomKind())}));
});
const WALK_KEYS = new Set(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"]);
window.addEventListener("keyup", e => { if(walk) walk.keys.delete(e.key.toLowerCase()); });
window.addEventListener("blur", () => { if(walk) walk.keys.clear(); });
window.addEventListener("keydown", e => {
  if(document.body.classList.contains("locked")) return;
  const tag = (e.target.tagName || "").toLowerCase();
  if(tag === "input" || tag === "textarea" || tag === "select") return;
  if(walk){
    const k = e.key.toLowerCase();
    if(k === "escape"){ exitWalk(); $("vwalk").focus(); return; }
    if(WALK_KEYS.has(k)){ e.preventDefault(); walk.keys.add(k); }
    return;
  }
  if(viewer){ return;
  }
  if((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z"){ e.preventDefault(); undo(); return; }
  if(e.key === "Escape" && isBare()){ setBare(false); return; }
  if((e.key === "h" || e.key === "H") && !e.metaKey && !e.ctrlKey && !e.altKey){ setBare(!isBare()); return; }
  if(e.key === "Escape" && cartOpen){ setCart(false); return; }
  if(!selected()) return;
  if((e.key === "r" || e.key === "R") && !CATALOG[selected().type].wall){ rotateSel(e.shiftKey ? 15 : 90); }
  else if(e.key === "Delete" || e.key === "Backspace"){ e.preventDefault(); deleteSel(); }
  else if(e.key === "Escape"){ select(null); }
});

/* ---------- Start ---------- */
let loaded = false;
try{
  const s = localStorage.getItem("roomize.v1");
  if(s){ restore(s); loaded = state.items.length > 0; }
}catch(e){}
if(!loaded){ Object.assign(state.room, JSON.parse(JSON.stringify(settings.room))); state.budget = settings.budget; applyDesign(preset("study"), true); }
state.room.openings = cleanOpenings(state.room.openings, state.room);
buildRoom(); syncItems(); renderAll(); resize(); view3d(); loop();
setStatus(loaded ? t("st.resume") : t("st.example"));

/* ---------- Login and sign-up pages ---------- */
const auth = $("auth"), sketch = $("sketch");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const easeInOut = t => t<.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2;
const easeOut = t => 1 - Math.pow(1-t, 3);
function bounce(t){
  const n = 7.5625, d = 2.75;
  if(t < 1/d) return n*t*t;
  if(t < 2/d) return n*(t-=1.5/d)*t + .75;
  if(t < 2.5/d) return n*(t-=2.25/d)*t + .9375;
  return n*(t-=2.625/d)*t + .984375;
}
const wallGroups = () => ["back","front","left","right"].map(k => walls[k]).filter(Boolean);

// The room builds itself as you enter: camera swings in, walls rise, furniture drops
function revealRoom(){
  if(reduced){ view3d(); return; }
  controls.enabled = false;
  const m = Math.max(state.room.w, state.room.l);
  const from = new THREE.Vector3(0, m*2.1, 0.01);
  view3d(); const to = camera.position.clone();
  camera.position.copy(from); controls.target.set(0,0,0);
  wallGroups().forEach(g => g.scale.y = 0.001);
  const live = () => state.items.map(it => meshById.get(it.id)).filter(Boolean);
  live().forEach(g => g.position.y = 1.6);
  const t0 = performance.now(), end = 0.55 + state.items.length*0.06 + 0.6;
  introStep = now => {
    const t = (now - t0)/1000;
    const k = easeInOut(clamp(t/1.4, 0, 1));
    camera.position.lerpVectors(from, to, k); controls.target.set(0, 0.5*k, 0);
    const wk = easeOut(clamp((t-0.1)/0.9, 0, 1));
    wallGroups().forEach(g => g.scale.y = Math.max(0.001, wk));
    live().forEach((g,i) => { const s = clamp((t - 0.55 - i*0.06)/0.55, 0, 1); g.position.y = (1 - bounce(s))*1.6; });
    if(t > Math.max(1.45, end)){
      introStep = null;
      wallGroups().forEach(g => g.scale.y = 1);
      itemsGroup.children.forEach(g => g.position.y = 0);
      view3d(); controls.enabled = true;
    }
  };
}

const handoffCode = new URLSearchParams(location.search).get("handoff");
// a shared room: ?view=<room id>&k=<share key>
const viewId = new URLSearchParams(location.search).get("view"), viewKey = new URLSearchParams(location.search).get("k");
const linkHash = location.hash, recoveryLink = /type=recovery/.test(linkHash), linkError = /error_code=/.test(linkHash);
// Links that leave this page (QR code, email links) always point at the public site,
// not a Vercel deployment link that only the project owner can open
const SITE_URL = "https://roomize-blond.vercel.app/";
const siteUrl = () => /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? location.origin + location.pathname : SITE_URL;
function setHash(h){
  // leave the reset link's tokens in place until Supabase has read them
  if(/access_token=/.test(location.hash) && !sb) return;
  try{ history.replaceState(null, "", "#" + h); }catch(e){ try{ location.hash = h; }catch(_){} }
}
const AUTH_PAGES = ["login", "signup", "forgot", "reset"];
function showPage(name){
  auth.hidden = false; auth.classList.remove("leaving");
  document.body.classList.add("locked");
  for(const p of AUTH_PAGES) $("pg-" + p).hidden = name !== p;
  setHash(name);
  if(!reduced){ sketch.classList.remove("play"); void sketch.getBoundingClientRect(); sketch.classList.add("play"); }
  if(name === "signup") prepSignup();
  if(name === "forgot") prepForgot();
  setTimeout(() => {
    const first = {signup: $("dispname"), forgot: $("forgotemail"), reset: $("resetpw")}[name] || $("loginemail");
    if(first && !first.disabled) first.focus();
  }, 60);
}
auth.addEventListener("click", e => {
  const a = e.target.closest("a[data-go]"); if(!a) return;
  e.preventDefault(); showPage(a.dataset.go);
});
const pageFromHash = () => ({"#signup": "signup", "#forgot": "forgot"})[location.hash] || "login";
// pages that only open after logging in
window.addEventListener("hashchange", () => { if(!session && !resetting && !/access_token=/.test(location.hash)) showPage(pageFromHash()); });

// Accounts: Supabase handles email and guest (anonymous) sign-in; profiles and rooms live in its database
let sb = null, authUser = null, me = null, profile = null, session = null, accountChecked = false;
async function accessToken(){
  if(!sb) return null;
  const {data} = await sb.auth.getSession();
  return data.session ? data.session.access_token : null;
}
const viaOf = () => "email";
async function loadAccount(user){
  authUser = user;
  const meta = user.user_metadata || {};
  const {data} = await sb.from("profiles").select("display_name, settings").eq("id", user.id).maybeSingle();
  const name = (data && data.display_name) || meta.display_name || meta.name || meta.full_name || meta.nickname || (user.email || "Roomize").split("@")[0];
  profile = {displayName: name.slice(0, 40), settings: data && data.settings && Object.keys(data.settings).length ? data.settings : null};
  me = {name: profile.displayName, avatarUrl: meta.avatar_url || meta.picture || null, via: viaOf(user), email: user.email || ""};
  // open the room this browser had open last, or the most recently edited one
  await openStartRoom();
}
(async () => {
  try{
    const cfg = await (await fetch("/api/config")).json();
    sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
    if(viewId && viewKey && await openShared()) return;
    // opened from the QR code on a computer: log in with its one-time code, then go to the scan
    if(handoffCode){
      // take the code out of the address bar ("history" here is the undo list, so use the browser's own)
      try{ window.history.replaceState(null, "", location.pathname + location.hash); }catch(e){}
      const {data: v, error} = await sb.auth.verifyOtp({token_hash: handoffCode, type: "magiclink"});
      if(!error && v && v.session && v.user){
        accountChecked = true;
        await loadAccount(v.user);
        enterRoom("account", profile.displayName);
        return;
      }
      $("loginerr").textContent = t("handoff.expired");
    }
    const {data} = await sb.auth.getSession();
    accountChecked = true;
    if(recoveryLink && data.session){ renderAuth(); startReset(data.session.user); return; }
    if(linkError && !data.session){ renderAuth(); showPage("forgot"); $("forgoterr").textContent = t("auth.linkExpired"); return; }
    if(data.session && !data.session.user.is_anonymous){
      await loadAccount(data.session.user);
      enterRoom("account", profile.displayName);
      return;
    }
  }catch(e){
    accountChecked = true;
    if(viewId && viewKey && auth.hidden !== false) showPage("login");
    $("loginerr").textContent = t("auth.offline");
  }
  renderAuth();
})();
function renderAuth(){
  const ready = !!sb;
  for(const b of auth.querySelectorAll("#loginbtn, #signupbtn, #forgotbtn")) b.disabled = !ready;
}
function prepSignup(){
  $("signuperr").textContent = "";
  $("signupdone").hidden = true; $("signupform").hidden = false;
}
function authErr(err){
  const m = (err && err.message) || "";
  if(/invalid login credentials/i.test(m)) return t("auth.badLogin");
  if(/email not confirmed/i.test(m)) return t("auth.unconfirmed");
  if(/already registered|already been registered/i.test(m)) return t("auth.taken");
  if(/password/i.test(m)) return t("auth.weakPassword");
  return t("auth.failed");
}
$("loginform").addEventListener("submit", async e => {
  e.preventDefault();
  if(!sb) return;
  const email = $("loginemail").value.trim(), password = $("loginpw").value;
  if(!email || !password){ $("loginerr").textContent = t("auth.fillBoth"); return; }
  const btn = $("loginbtn"); btn.disabled = true; $("loginerr").textContent = "";
  const {data, error} = await sb.auth.signInWithPassword({email, password});
  btn.disabled = false;
  if(error){ $("loginerr").textContent = authErr(error); return; }
  $("loginpw").value = "";
  await loadAccount(data.user);
  enterRoom("account", profile.displayName);
});
$("signupform").addEventListener("submit", async e => {
  e.preventDefault();
  if(!sb) return;
  const name = $("dispname").value.trim().replace(/\s+/g, " "), email = $("signupemail").value.trim(), password = $("signuppw").value;
  if(!name){ $("signuperr").textContent = t("val.empty"); $("dispname").focus(); return; }
  if(name.length > 40){ $("signuperr").textContent = t("val.long"); return; }
  if(!email || password.length < 8){ $("signuperr").textContent = t("auth.weakPassword"); return; }
  const btn = $("signupbtn"); btn.disabled = true; btn.textContent = t("saving"); $("signuperr").textContent = "";
  const {data, error} = await sb.auth.signUp({email, password, options:{data:{display_name:name}, emailRedirectTo: siteUrl()}});
  btn.disabled = false; btn.textContent = t("auth.createBtn");
  if(error){ $("signuperr").textContent = authErr(error); return; }
  if(data.session){ await loadAccount(data.user); enterRoom("account", profile.displayName); return; }
  // email confirmation is on: the link in the email signs them in
  $("signupform").hidden = true; $("signupdone").hidden = false;
});
// Forgot password: Supabase emails a link back to this page, which then asks for a new password
function prepForgot(){
  $("forgoterr").textContent = "";
  $("forgotdone").hidden = true; $("forgotform").hidden = false;
  if(!$("forgotemail").value) $("forgotemail").value = $("loginemail").value.trim();
}
$("forgotform").addEventListener("submit", async e => {
  e.preventDefault();
  if(!sb) return;
  const email = $("forgotemail").value.trim();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ $("forgoterr").textContent = t("auth.badEmail"); return; }
  const btn = $("forgotbtn"); btn.disabled = true; $("forgoterr").textContent = "";
  const {error} = await sb.auth.resetPasswordForEmail(email, {redirectTo: siteUrl()});
  btn.disabled = false;
  // say the same thing whether or not the account exists, so the page can't be used to find out who has one
  if(error && /rate limit|security purposes|too many/i.test(error.message || "")){ $("forgoterr").textContent = t("auth.tooMany"); return; }
  if(error){ $("forgoterr").textContent = t("auth.failed"); return; }
  $("forgotform").hidden = true; $("forgotdone").hidden = false;
});
let resetting = null;
function startReset(user){
  resetting = user;
  $("resetsub").textContent = t("auth.resetSub", {email: user.email || ""});
  $("reseterr").textContent = ""; $("resetpw").value = $("resetpw2").value = "";
  showPage("reset");
}
$("resetform").addEventListener("submit", async e => {
  e.preventDefault();
  if(!sb || !resetting) return;
  const pw = $("resetpw").value, pw2 = $("resetpw2").value;
  if(pw.length < 8){ $("reseterr").textContent = t("auth.pwHelp"); return; }
  if(pw !== pw2){ $("reseterr").textContent = t("auth.pwMismatch"); return; }
  const btn = $("resetbtn"); btn.disabled = true; $("reseterr").textContent = "";
  const {data, error} = await sb.auth.updateUser({password: pw});
  btn.disabled = false;
  if(error){ $("reseterr").textContent = /different from the old|same.*password/i.test(error.message || "") ? t("auth.pwSame") : /session|expired|jwt/i.test(error.message || "") ? t("auth.linkExpired") : t("auth.failed"); return; }
  resetting = null; $("resetpw").value = $("resetpw2").value = "";
  await loadAccount(data.user);
  enterRoom("account", profile.displayName);
  setStatus(t("st.pwChanged"));
});
for(const g of auth.querySelectorAll(".guestbtn")) g.onclick = async () => {
  // guests get an anonymous Supabase session so the server can count their 3 free AI designs
  if(sb){
    try{
      const {data} = await sb.auth.getSession();
      if(!data.session) await sb.auth.signInAnonymously();
    }catch(e){}
  }
  enterRoom("guest", "Guest");
};

/* ---------- Rooms in the account ---------- */
// The open room is saved to the database a moment after each change; an account keeps up to MAX_ROOMS rooms.
const MAX_ROOMS = 20;
let cloudTimer = null, currentRoom = null; // {id, name}
const roomKey = () => "roomize.room." + (authUser ? authUser.id : "");
const uniqueName = (base, taken) => { if(!taken.has(base)) return base; let i = 2; while(taken.has(`${base} (${i})`)) i++; return `${base} (${i})`; };
function writeRoom(){
  if(!sb || !authUser || !currentRoom) return Promise.resolve();
  const data = JSON.parse(snapshot()); if(state.share) data.share = state.share;
  return sb.from("rooms").upsert({id: currentRoom.id, user_id: authUser.id, name: currentRoom.name, data, updated_at: new Date().toISOString()}).then(() => {}, () => {});
}
function saveCloud(){
  if(!sb || !authUser || !currentRoom) return;
  clearTimeout(cloudTimer);
  cloudTimer = setTimeout(writeRoom, 1500);
}
function flushCloud(){ if(!cloudTimer) return Promise.resolve(); clearTimeout(cloudTimer); cloudTimer = null; return writeRoom(); }
function showRoomData(data){
  restore(JSON.stringify(data)); loaded = true;
  state.share = typeof data.share === "string" ? data.share : null;
  renderKindSelect(); renderAddOptions();
  history.length = 0; $("undo").disabled = true;
  try{ localStorage.setItem("roomize.v1", snapshot()); }catch(e){}
  selectedId = null; buildRoom(); syncItems(); renderAll(); view3d();
}
function rememberRoom(){ try{ localStorage.setItem(roomKey(), currentRoom.id); }catch(e){} renderRoomName(); }
function renderRoomName(){ $("roomnametext").textContent = currentRoom ? currentRoom.name : t("rooms.first"); }
async function openStartRoom(){
  const {data: list, error} = await sb.from("rooms").select("id, name, updated_at").order("updated_at", {ascending:false});
  if(error) return;
  // rooms saved before My rooms existed were all called "current"
  const taken = new Set(list.map(r => r.name));
  for(const r of list.filter(r => r.name === "current")){
    const nm = uniqueName(t("rooms.first"), taken); taken.add(nm);
    await sb.from("rooms").update({name: nm}).eq("id", r.id); r.name = nm;
  }
  if(!list.length){
    currentRoom = {id: crypto.randomUUID(), name: t("rooms.first")};
    rememberRoom(); await writeRoom(); return;
  }
  let remembered = null; try{ remembered = localStorage.getItem(roomKey()); }catch(e){}
  const pick = list.find(r => r.id === remembered) || list[0];
  const {data: row} = await sb.from("rooms").select("data").eq("id", pick.id).maybeSingle();
  currentRoom = {id: pick.id, name: pick.name}; rememberRoom();
  if(row && row.data && Array.isArray(row.data.items)) showRoomData(row.data);
}

// My rooms page
const roomsPage = $("roomspage");
let roomRows = [];
function planCanvas(data){
  const cv = document.createElement("canvas"); cv.width = 460; cv.height = 300;
  const x = cv.getContext("2d"), room = data.room || {}, W = +room.w || 3.6, L = +room.l || 4.2;
  const sc = Math.min((cv.width - 60)/W, (cv.height - 50)/L), ox = (cv.width - W*sc)/2, oz = (cv.height - L*sc)/2;
  const cs = getComputedStyle(document.documentElement), ink = cs.getPropertyValue("--ink").trim(), muted = cs.getPropertyValue("--muted").trim(), terra = cs.getPropertyValue("--terra").trim();
  x.fillStyle = cs.getPropertyValue("--paper").trim(); x.fillRect(ox, oz, W*sc, L*sc);
  x.globalAlpha = 0.55;
  for(const it of (data.items || [])){
    if(!CATALOG[it.type] || it.type === "rug" || CATALOG[it.type].wall) continue;
    const O = obbOf(it); x.fillStyle = it.color || muted;
    x.save(); x.translate(ox + O.x*sc, oz + O.z*sc); x.rotate(-it.rot*Math.PI/180); x.fillRect(-O.hx*sc, -O.hz*sc, O.hx*2*sc, O.hz*2*sc); x.restore();
  }
  x.globalAlpha = 1; x.lineWidth = 5; x.strokeStyle = ink; x.strokeRect(ox, oz, W*sc, L*sc);
  for(const o of cleanOpenings(room.openings, {w:W, l:L, h:+room.h || 2.5})){
    x.strokeStyle = o.kind === "door" ? terra : "#6fa8dc"; x.lineWidth = 7; x.beginPath();
    const a = o.pos - o.w/2, b = o.pos + o.w/2;
    if(o.wall === "back" || o.wall === "front"){ const zz = o.wall === "back" ? oz : oz + L*sc; x.moveTo(ox + a*sc, zz); x.lineTo(ox + b*sc, zz); }
    else { const xx = o.wall === "left" ? ox : ox + W*sc; x.moveTo(xx, oz + a*sc); x.lineTo(xx, oz + b*sc); }
    x.stroke();
  }
  return cv;
}
function roomTotal(data){
  return (data.items || []).reduce((s, it) => { if(!CATALOG[it.type]) return s; const f = footprint(it); return s + unitPrice(it.type, f.w, f.d); }, 0);
}
function roomsMsg(text, err){ const m = $("roomsmsg"); m.textContent = text || ""; m.className = "setmsg" + (err ? " err" : ""); }
async function loadRoomRows(){
  const {data, error} = await sb.from("rooms").select("id, name, data, updated_at").order("updated_at", {ascending:false});
  if(error){ roomsMsg(t("rooms.failed"), true); return false; }
  roomRows = data; return true;
}
const newCard = $("roomsnew"), scanCard = $("scancard");
function renderHomeHead(){
  const acct = session && session.kind === "account";
  $("l-rooms").textContent = acct ? t("home.hi", {name: session.name}) : t("home.hiGuest");
  $("homeout").textContent = acct ? t("who.signout") : t("who.login");
}
function renderRoomsPage(){
  const acct = session && session.kind === "account" && sb && authUser;
  if(typeof renderHomeMine === "function") renderHomeMine();
  renderHomeHead();
  $("roomsguest").hidden = !!acct; $("roomscount").hidden = !acct;
  const full = acct && roomRows.length >= MAX_ROOMS;
  if(acct) $("roomscount").textContent = t("rooms.count", {n: roomRows.length, max: MAX_ROOMS}) + (full ? " · " + t("rooms.full", {max: MAX_ROOMS}) : "");
  newCard.disabled = full; newCard.hidden = !acct;
  const grid = $("roomgrid"); grid.textContent = "";
  // guests have the one room in this browser
  const rows = acct ? roomRows : [{id: "guest", name: t("rooms.first"), updated_at: new Date().toISOString()}];
  for(const r of rows){
    const cur = !acct || (currentRoom && r.id === currentRoom.id), data = cur ? JSON.parse(snapshot()) : (r.data || {});
    const card = document.createElement("article"); card.className = "rcard" + (cur ? " current" : "");
    const body = document.createElement("div"); body.className = "rbody";
    const head = document.createElement("div"); head.className = "rname";
    const h = document.createElement("h3"); h.textContent = r.name; head.append(h);
    if(cur){ const b = document.createElement("span"); b.className = "rbadge"; b.textContent = t("rooms.current"); head.append(b); }
    const room = data.room || {}, n = (data.items || []).length;
    const kind = ROOM_KINDS.includes(room.kind) ? room.kind : "bedroom";
    const kb = document.createElement("span"); kb.className = "rkind"; kb.textContent = t("kind." + kind); head.prepend(kb);
    const meta = document.createElement("p"); meta.className = "rmeta";
    meta.textContent = t("rooms.meta", {w: toShown(+room.w || 3.6), l: toShown(+room.l || 4.2), u: cmMode() ? "cm" : "m", n, price: won(roomTotal(data))});
    const when = document.createElement("p"); when.className = "rmeta";
    when.textContent = t("rooms.edited", {date: new Date(r.updated_at).toLocaleDateString(lang() === "ko" ? "ko-KR" : "en-GB", {year:"numeric", month:"short", day:"numeric"})});
    when.hidden = !acct;
    const btns = document.createElement("div"); btns.className = "btnrow";
    const mk = (label, cls, fn, disabled) => { const b = document.createElement("button"); b.type = "button"; b.className = "btn small" + (cls ? " " + cls : ""); b.textContent = label; b.disabled = !!disabled; b.onclick = fn; btns.append(b); return b; };
    mk(t("rooms.open"), "go", () => cur ? closeRooms() : openRoom(r));
    if(acct){
      mk(t("rooms.rename"), "", () => startRename(card, r));
      mk(t("rooms.duplicate"), "", () => duplicateRoom(r), full);
      mk(t("rooms.delete"), "danger", () => confirmDelete(card, r));
    }
    body.append(head, meta, when, btns);
    card.append(planCanvas(data), body); grid.append(card);
  }
  grid.prepend(scanCard, newCard);
}
function startRename(card, r){
  const head = card.querySelector(".rname"); if(card.querySelector(".rename")) return;
  const form = document.createElement("form"); form.className = "rename";
  const inp = document.createElement("input"); inp.value = r.name; inp.maxLength = 60; inp.setAttribute("aria-label", t("rooms.rename"));
  const ok = document.createElement("button"); ok.className = "btn small go"; ok.type = "submit"; ok.textContent = t("rooms.save");
  const no = document.createElement("button"); no.className = "btn small"; no.type = "button"; no.textContent = t("set.cancel"); no.onclick = renderRoomsPage;
  form.append(inp, ok, no); head.replaceWith(form); inp.focus(); inp.select();
  form.onsubmit = async e => {
    e.preventDefault();
    const name = inp.value.trim().replace(/\s+/g, " ");
    if(!name){ roomsMsg(t("rooms.nameEmpty"), true); return; }
    if(roomRows.some(x => x.id !== r.id && x.name === name)){ roomsMsg(t("rooms.nameTaken"), true); return; }
    const {error} = await sb.from("rooms").update({name}).eq("id", r.id);
    if(error){ roomsMsg(t("rooms.failed"), true); return; }
    r.name = name; if(currentRoom && currentRoom.id === r.id){ currentRoom.name = name; renderRoomName(); }
    roomsMsg(""); renderRoomsPage();
  };
}
function confirmDelete(card, r){
  if(card.querySelector(".confirm")) return;
  const box = document.createElement("div"); box.className = "confirm";
  const p = document.createElement("p"); p.textContent = t("rooms.delText", {name: r.name});
  const row = document.createElement("div"); row.className = "btnrow";
  const yes = document.createElement("button"); yes.type = "button"; yes.className = "btn small danger solid"; yes.textContent = t("rooms.delete");
  const no = document.createElement("button"); no.type = "button"; no.className = "btn small"; no.textContent = t("set.cancel"); no.onclick = () => box.remove();
  row.append(yes, no); box.append(p, row); card.querySelector(".rbody").append(box); yes.focus();
  yes.onclick = async () => {
    const {error} = await sb.from("rooms").delete().eq("id", r.id);
    if(error){ roomsMsg(t("rooms.failed"), true); return; }
    roomRows = roomRows.filter(x => x.id !== r.id);
    if(currentRoom && currentRoom.id === r.id){
      // the open room was deleted: open the next one, or start a fresh room
      clearTimeout(cloudTimer); cloudTimer = null;
      if(roomRows.length) await openRoom(roomRows[0], true);
      else await newRoom(true);
    }
    roomsMsg(""); renderRoomsPage();
  };
}
async function openRoom(r, stay){
  await flushCloud();
  const {data, error} = await sb.from("rooms").select("data").eq("id", r.id).maybeSingle();
  if(error || !data){ roomsMsg(t("rooms.failed"), true); return; }
  currentRoom = {id: r.id, name: r.name}; rememberRoom();
  showRoomData(data.data);
  setStatus(t("st.roomOpened", {name: r.name}));
  if(!stay) closeRooms();
}
async function duplicateRoom(r){
  if(roomRows.length >= MAX_ROOMS) return;
  await flushCloud();
  const src = currentRoom && r.id === currentRoom.id ? JSON.parse(snapshot()) : {...r.data};
  delete src.share; // a copy starts unshared
  const name = uniqueName(t("rooms.copy", {name: r.name}), new Set(roomRows.map(x => x.name)));
  const row = {id: crypto.randomUUID(), user_id: authUser.id, name, data: src, updated_at: new Date().toISOString()};
  const {error} = await sb.from("rooms").insert(row);
  if(error){ roomsMsg(t("rooms.failed"), true); return; }
  roomRows.unshift(row); roomsMsg(""); renderRoomsPage();
}
async function newRoom(stay, opts){
  opts = opts || {};
  if(roomRows.length >= MAX_ROOMS) return false;
  await flushCloud();
  // a fresh room from the room defaults in Settings
  Object.assign(state.room, JSON.parse(JSON.stringify(settings.room))); state.budget = settings.budget;
  state.room.kind = ROOM_KINDS.includes(opts.kind) ? opts.kind : "bedroom";
  if(KIND_SIZE[state.room.kind]){ [state.room.w, state.room.l] = KIND_SIZE[state.room.kind]; state.room.openings = kindOpenings(state.room.kind, state.room); }
  state.room.openings = cleanOpenings(state.room.openings, state.room);
  applyDesign(preset(KIND_PRESET[state.room.kind] || "study"), true);
  if(opts.empty) state.items = []; else settleLayout();
  const name = uniqueName(opts.name || t("rooms.newName"), new Set(roomRows.map(x => x.name)));
  currentRoom = {id: crypto.randomUUID(), name}; rememberRoom(); state.share = null;
  showRoomData(JSON.parse(snapshot()));
  await writeRoom();
  roomRows.unshift({id: currentRoom.id, name, data: JSON.parse(snapshot()), updated_at: new Date().toISOString()});
  setStatus(t("st.roomNew", {name}));
  if(!stay) closeRooms();
  return true;
}
async function openRooms(){
  setCart(false); select(null); exitWalk();
  roomsPage.hidden = false; roomsPage.scrollTop = 0;
  document.body.classList.add("locked"); setHash("home");
  $("roomsback").hidden = !revealed;
  $("homemsg").textContent = ""; markHomeBudget(); renderHomeHead(); renderHomeKind();
  $("l-rooms").focus({preventScroll:true});
  roomsMsg(""); roomRows = [];
  if(session && session.kind === "account" && sb && authUser){
    $("roomgrid").textContent = ""; $("roomscount").textContent = t("rooms.loading");
    await flushCloud();
    if(await loadRoomRows()) renderRoomsPage();
  } else renderRoomsPage();
}
// The first time the editor shows after logging in, the room builds itself
let revealed = false;
function closeRooms(){
  roomsPage.hidden = true; document.body.classList.remove("locked");
  if(session) setHash("room");
  if(!revealed){ revealed = true; revealRoom(); }
}

// Home: describe a room and Design makes a new room and starts designing it
let homeBudget = 0; // "No limit" until a chip is picked
let homeKind = "bedroom";
function renderHomeKind(){
  const box = $("homekind"); box.textContent = "";
  for(const k of ROOM_KINDS){
    const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = t("kind." + k);
    b.setAttribute("aria-pressed", String(k === homeKind));
    b.onclick = () => { homeKind = k; renderHomeKind(); };
    box.append(b);
  }
  kindChips($("homechips"), homeKind);
}
function markHomeBudget(){ for(const c of $("homebudget").querySelectorAll(".chip")) c.setAttribute("aria-pressed", String(+c.dataset.v === homeBudget)); }
$("homebudget").addEventListener("click", e => { const b = e.target.closest(".chip"); if(b){ homeBudget = +b.dataset.v; markHomeBudget(); } });
$("homechips").addEventListener("click", e => { const b = e.target.closest(".chip"); if(b){ $("homeprompt").value = b.textContent; $("homeprompt").focus(); } });
$("homeprompt").addEventListener("keydown", e => { if(e.key === "Enter" && (e.metaKey || e.ctrlKey)){ e.preventDefault(); homeDesign(); } });
async function homeDesign(){
  const ask = $("homeprompt").value.trim().replace(/\s+/g, " ");
  if(!ask){ $("homemsg").className = "setmsg err"; $("homemsg").textContent = t("home.needPrompt"); $("homeprompt").focus(); return; }
  const acct = session && session.kind === "account" && sb && authUser;
  if(acct){
    if(roomRows.length >= MAX_ROOMS){ $("homemsg").className = "setmsg err"; $("homemsg").textContent = t("rooms.full", {max: MAX_ROOMS}); return; }
    const name = ask.length > 32 ? ask.slice(0, 31).trimEnd() + "…" : ask;
    if(!await newRoom(false, {name, kind: homeKind})) return;
  } else {
    // a guest's one room becomes the chosen type
    state.room.kind = homeKind;
    if(KIND_SIZE[homeKind]){ [state.room.w, state.room.l] = KIND_SIZE[homeKind]; state.room.openings = cleanOpenings(kindOpenings(homeKind, state.room), state.room); buildRoom(); }
    renderKindSelect(); renderAddOptions();
    closeRooms();
  }
  setBudget(homeBudget);
  $("prompt").value = ask; $("keep").checked = false; $("homeprompt").value = "";
  setPanel("design");
  design({ask, keep:false});
}
$("homego").onclick = homeDesign;
$("homeset").onclick = () => openSettings();
$("homeout").onclick = () => { roomsPage.hidden = true; $("signout").onclick(); };
$("roomsbtn").onclick = openRooms;
$("homebtn").onclick = openRooms;
$("roomname").onclick = openRooms;
$("roomsback").onclick = () => { closeRooms(); $("whobtn").focus(); };
$("roomsnew").onclick = () => newRoom(false, {empty:true, kind: homeKind});
$("roomslogin").onclick = async () => { roomsPage.hidden = true; await signOutAccount(); session = null; revealed = false; $("who").hidden = true; showPage("login"); };
roomsPage.addEventListener("keydown", e => { if(e.key === "Escape" && revealed && !e.target.closest(".rename")){ closeRooms(); $("whobtn").focus(); } });

function enterRoom(kind, name, warn){
  session = {kind, name};
  if(kind === "account" && profile && profile.settings){
    settings = cleanSettings(profile.settings);
    try{ localStorage.setItem(SET_KEY, JSON.stringify(settings)); }catch(e){}
    applySettings(true);
  }
  auth.classList.add("leaving");
  setTimeout(() => { if(session) auth.hidden = true; }, 450);
  document.body.classList.remove("locked");
  renderWho();
  homeBudget = 0;
  openRooms();
  if(/^#scan\b/.test(linkHash) && !enterRoom.scanned){ enterRoom.scanned = true; openScan(); }
  if(warn) setStatus(warn, true);
}
async function signOutAccount(){
  await flushCloud(); currentRoom = null;
  if(sb && session && session.kind === "account"){ try{ await sb.auth.signOut(); }catch(e){} }
  authUser = null; me = null; profile = null;
}
$("signout").onclick = async () => { await signOutAccount(); session = null; revealed = false; $("who").hidden = true; setCart(false); select(null); showPage("login"); };
function renderWho(){
  const acct = session && session.kind === "account";
  $("trynew").hidden = !acct;
  $("who").hidden = !session;
  $("whoname").textContent = acct ? session.name : t("who.guest");
  $("signout").textContent = acct ? t("who.signout") : t("who.login");
  const img = $("whoimg"), init = $("whoinit");
  if(acct && me && me.avatarUrl){ img.src = me.avatarUrl; img.hidden = false; init.hidden = true; }
  else { img.hidden = true; init.hidden = false; init.textContent = acct ? session.name.charAt(0).toUpperCase() : "G"; }
}

/* ---------- Settings page ---------- */
const setPage = $("settings"), hostTheme = document.documentElement.getAttribute("data-theme");
function applyTheme(){
  const root = document.documentElement;
  if(settings.theme === "system"){ if(hostTheme) root.setAttribute("data-theme", hostTheme); else root.removeAttribute("data-theme"); }
  else root.setAttribute("data-theme", settings.theme);
}
function applyUnits(){
  const cm = cmMode();
  for(const u of document.querySelectorAll(".unit")) u.textContent = cm ? "cm" : "m";
  for(const [id, lo, hi] of [["rw",2,10],["rl",2,10],["rh",2.1,4],["defw",2,10],["defl",2,10],["defh",2.1,4]]){
    const el = $(id); el.min = toShown(lo); el.max = toShown(hi); el.step = cm ? 10 : 0.1;
  }
}
let lastQuality = settings.quality;
// Switch every piece of text to the chosen language; status lines already shown stay as they were
function applyLang(){
  applyLangDom(); renderAddOptions(); renderAll(); renderCart(); renderWho(); renderAuth(); renderFit();
  if(panel) $("paneltitle").textContent = t(PANEL_TITLES[panel]);
  if(typeof renderKindSelect === "function"){ renderKindSelect(); renderAddOptions(); }
  if(typeof renderRoomName === "function") renderRoomName();
  if(!$("pg-signup").hidden) prepSignup();
}
function setLang(l){
  if(!["ko","en"].includes(l) || l === settings.lang) return;
  settings.lang = l; applyLang();
  if(!setPage.hidden) renderSettings();
}
for(const b of document.querySelectorAll(".langsw [data-lang]")) b.onclick = () => { setLang(b.dataset.lang); saveSettings(); };
function applySettings(rebuild){
  applyTheme();
  applyLang();
  app.classList.toggle("nogrid", !settings.grid);
  applyUnits();
  if(settings.quality !== lastQuality){
    lastQuality = settings.quality;
    const hq = settings.quality === "high";
    renderer.setPixelRatio(hq ? Math.min(window.devicePixelRatio||1, 2) : 1);
    renderer.shadowMap.enabled = hq;
    thumbCache.clear();
    rebuild = true;
  }
  if(rebuild){ buildRoom(); syncItems(); scene.traverse(o => { if(o.material) for(const m of [].concat(o.material)) m.needsUpdate = true; }); resize(); }
  renderAll();
}
let profTimer = null, savedTimer = null;
function saveSettings(){
  try{ localStorage.setItem(SET_KEY, JSON.stringify(settings)); }catch(e){}
  const tag = $("savedtag"); tag.classList.add("on"); clearTimeout(savedTimer); savedTimer = setTimeout(() => tag.classList.remove("on"), 1400);
  if(session && session.kind === "account" && sb && authUser && profile){
    profile.settings = settings;
    clearTimeout(profTimer);
    profTimer = setTimeout(() => { sb.from("profiles").upsert({id: authUser.id, settings, updated_at: new Date().toISOString()}).then(() => {}, () => {}); }, 800);
  }
}
function renderSettings(){
  const acct = session && session.kind === "account";
  $("prof-acct").hidden = !acct; $("prof-guest").hidden = !!acct;
  if(acct){
    const nm = (profile && profile.displayName) || session.name;
    $("setwho").textContent = nm;
    $("setwhosub").textContent = t("set.viaEmail", {email: (me && me.email) || ""});
    if(me && me.avatarUrl){ $("setavatar").src = me.avatarUrl; $("setavatar").hidden = false; $("setinit").hidden = true; }
    else { $("setavatar").hidden = true; $("setinit").hidden = false; $("setinit").textContent = nm.charAt(0).toUpperCase(); }
    $("setname").value = nm;
  }
  for(const r of setPage.querySelectorAll("input[name=lang]")) r.checked = r.value === settings.lang;
  for(const r of setPage.querySelectorAll("input[name=theme]")) r.checked = r.value === settings.theme;
  for(const r of setPage.querySelectorAll("input[name=units]")) r.checked = r.value === settings.units;
  for(const r of setPage.querySelectorAll("input[name=quality]")) r.checked = r.value === settings.quality;
  $("setgrid").checked = settings.grid;
  $("defw").value = toShown(settings.room.w); $("defl").value = toShown(settings.room.l); $("defh").value = toShown(settings.room.h);
  $("deffloor").value = settings.room.floor; $("defwall").value = settings.room.wall; $("deffloorc").value = floorColorOf(settings.room);
  $("defbudget").value = settings.budget || "";
  const dop = cleanOpenings(settings.room.openings, settings.room);
  $("defopensub").textContent = t("set.openDefSub", {w: dop.filter(o => o.kind === "window").length, d: dop.filter(o => o.kind === "door").length});
  for(const id of ["delconfirm","resetconfirm","clearconfirm"]) $(id).hidden = true;
  $("setnamemsg").textContent = ""; $("datamsg").textContent = "";
}
function openSettings(){
  renderSettings(); setCart(false);
  setPage.hidden = false; setPage.scrollTop = 0;
  document.body.classList.add("locked"); setHash("settings");
  $("l-settings").focus({preventScroll:true});
}
function closeSettings(){
  setPage.hidden = true;
  if(!roomsPage.hidden){ setHash("home"); renderRoomsPage(); return; }
  document.body.classList.remove("locked");
  if(session) setHash("room");
}
$("setbtn").onclick = openSettings;
$("setback").onclick = () => { const home = !roomsPage.hidden; closeSettings(); (home ? $("homeset") : $("whobtn")).focus(); };
setPage.addEventListener("keydown", e => { if(e.key === "Escape"){ closeSettings(); $("whobtn").focus(); } });

// Appearance, units and quality apply at once
setPage.addEventListener("change", e => {
  const el = e.target;
  if(el.name === "lang"){ setLang(el.value); }
  else if(el.name === "theme"){ settings.theme = el.value; applyTheme(); }
  else if(el.name === "units"){ settings.units = el.value; applySettings(false); renderSettings(); }
  else if(el.name === "quality"){ settings.quality = el.value; applySettings(false); }
  else if(el.id === "setgrid"){ settings.grid = el.checked; app.classList.toggle("nogrid", !settings.grid); }
  else if(["defw","defl","defh"].includes(el.id)){
    const key = {defw:"w", defl:"l", defh:"h"}[el.id], lim = key === "h" ? [2.1, 4] : [2, 10];
    const v = +el.value; settings.room[key] = Math.round(clamp(v > 0 ? fromShown(v) : SET_DEFAULTS.room[key], lim[0], lim[1])*100)/100;
    el.value = toShown(settings.room[key]);
  }
  else if(el.id === "deffloor"){ settings.room.floor = el.value; settings.room.floorColor = null; $("deffloorc").value = floorColorOf(settings.room); }
  else if(el.id === "deffloorc"){ settings.room.floorColor = el.value; }
  else if(el.id === "defwall"){ settings.room.wall = el.value; }
  else if(el.id === "defbudget"){ settings.budget = Math.max(0, Math.round(+el.value || 0)); el.value = settings.budget || ""; }
  else return;
  saveSettings();
});

// Profile
$("nameform").addEventListener("submit", async e => {
  e.preventDefault();
  const msg = $("setnamemsg"), name = $("setname").value.trim().replace(/\s+/g, " ");
  msg.className = "setmsg";
  if(!name){ msg.textContent = t("val.empty"); msg.className = "setmsg err"; return; }
  if(name.length > 40){ msg.textContent = t("val.long"); msg.className = "setmsg err"; return; }
  const btn = $("setnamebtn"); btn.disabled = true; msg.textContent = t("saving");
  let ok = false;
  try{
    if(sb && authUser){
      const {error} = await sb.from("profiles").upsert({id: authUser.id, display_name: name, updated_at: new Date().toISOString()});
      ok = !error;
    }
  }catch(err){}
  btn.disabled = false;
  if(!ok){ msg.textContent = t("set.nameFail"); msg.className = "setmsg err"; return; }
  profile = Object.assign(profile || {}, {displayName: name}); if(me) me.name = name;
  session.name = name; renderWho(); renderSettings();
  msg.textContent = t("set.nameSaved");
});
async function signOutTo(page){ closeSettings(); await signOutAccount(); session = null; $("who").hidden = true; setCart(false); select(null); showPage(page); }
$("setsignout").onclick = () => signOutTo("login");
$("setlogin").onclick = () => signOutTo("login");
$("setdel").onclick = () => { $("delconfirm").hidden = false; $("delyes").focus(); };
$("delno").onclick = () => { $("delconfirm").hidden = true; $("setdel").focus(); };
$("delyes").onclick = async () => {
  const msg = $("setnamemsg"); msg.className = "setmsg"; msg.textContent = t("set.deleting");
  try{
    const token = await accessToken();
    const r = await fetch("/api/account", {method:"DELETE", headers:{Authorization:"Bearer " + token}});
    if(!r.ok) throw new Error(r.status);
  }catch(err){ msg.textContent = t("set.delFail"); msg.className = "setmsg err"; return; }
  try{ localStorage.removeItem("roomize.v1"); }catch(e){}
  signOutTo("login");
};

// Performance and data
$("defopen").onclick = () => { settings.room.openings = JSON.parse(JSON.stringify(openings())); saveSettings(); renderSettings(); };
$("setreset").onclick = () => { $("resetconfirm").hidden = false; $("resetyes").focus(); };
$("resetno").onclick = () => { $("resetconfirm").hidden = true; $("setreset").focus(); };
$("resetyes").onclick = () => {
  pushHistory();
  Object.assign(state.room, JSON.parse(JSON.stringify(settings.room))); state.budget = settings.budget;
  state.room.openings = cleanOpenings(state.room.openings, state.room);
  applyDesign(preset("study"), true); settleLayout();
  selectedId = null; buildRoom(); syncItems(); renderAll(); view3d(); save();
  $("resetconfirm").hidden = true; $("datamsg").className = "setmsg"; $("datamsg").textContent = t("set.resetDone");
  setStatus(t("st.reset"));
};
$("setclear").onclick = () => { $("clearconfirm").hidden = false; $("clearyes").focus(); };
$("clearno").onclick = () => { $("clearconfirm").hidden = true; $("setclear").focus(); };
$("clearyes").onclick = () => {
  try{ for(const k of ["roomize.v1", SET_KEY, "roomize.introSeen"]) localStorage.removeItem(k); }catch(e){}
  settings = cleanSettings(null); history.length = 0; $("undo").disabled = true;
  Object.assign(state.room, JSON.parse(JSON.stringify(settings.room))); state.budget = 0;
  state.room.openings = cleanOpenings(null, state.room);
  applyDesign(preset("study"), true); selectedId = null;
  applySettings(true); view3d();
  renderSettings(); $("datamsg").className = "setmsg"; $("datamsg").textContent = t("set.cleared");
};


/* ---------- Room scan ---------- */
// You stand in one spot and turn. The phone's motion sensors give the direction the camera points;
// floor points come from how high the phone is, and points on walls from the walls measured first.
const D2R = Math.PI/180;
// Direction of the back camera in the world (x east, y north, z up) from W3C device orientation angles
function camDir(a, b, g){
  a *= D2R; b *= D2R; g *= D2R;
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cg = Math.cos(g), sg = Math.sin(g);
  // R = Rz(a)·Rx(b)·Ry(g); the camera looks along the device's -z axis
  const vx = sg, vy = -sb*cg, vz = cb*cg;
  return [-(ca*vx - sa*vy), -(sa*vx + ca*vy), -vz];
}
const floorHit = (d, h) => d[2] < -0.06 ? [d[0]*h/-d[2], d[1]*h/-d[2]] : null;
// Fit a rectangle to the 4 floor corners; the wall through the first two corners becomes the back wall
function fitRoom(pts){
  let sx = 0, sy = 0;
  pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], ang = Math.atan2(b[1]-a[1], b[0]-a[0]), len = Math.hypot(b[0]-a[0], b[1]-a[1]); sx += len*Math.cos(4*ang); sy += len*Math.sin(4*ang); });
  const th = Math.atan2(sy, sx)/4, e1 = [Math.cos(th), Math.sin(th)], e2 = [-Math.sin(th), Math.cos(th)];
  const dot = (p, e) => p[0]*e[0] + p[1]*e[1];
  const ext = e => { const v = pts.map(p => dot(p, e)).sort((x, y) => x - y); return [(v[0] + v[1])/2, (v[v.length-1] + v[v.length-2])/2]; };
  const [amin, amax] = ext(e1), [bmin, bmax] = ext(e2);
  const m = [(pts[0][0] + pts[1][0])/2, (pts[0][1] + pts[1][1])/2], ma = dot(m, e1), mb = dot(m, e2);
  const sides = [[Math.abs(ma - amin), e1], [Math.abs(ma - amax), [-e1[0], -e1[1]]], [Math.abs(mb - bmin), e2], [Math.abs(mb - bmax), [-e2[0], -e2[1]]]];
  const v = sides.reduce((x, y) => y[0] < x[0] ? y : x)[1], u = [-v[1], v[0]];
  const box = [[amin, bmin], [amin, bmax], [amax, bmin], [amax, bmax]].map(([a, b]) => [a*e1[0] + b*e2[0], a*e1[1] + b*e2[1]]);
  const zmin = Math.min(...box.map(p => dot(p, v)));
  const back = box.filter(p => dot(p, v) - zmin < 1e-6).sort((p, q) => dot(p, u) - dot(q, u));
  const O = back[0];
  return {u, v, O, W: Math.max(...box.map(p => dot(p, u))) - dot(O, u), L: Math.max(...box.map(p => dot(p, v))) - zmin};
}
// Where a ray from the camera meets a wall (or a given wall); s runs along the wall the same way as door and window "pos"
function wallHit(P, dr, dz, h, W, L, only){
  let best = null;
  for(const wall of only ? [only] : WALLS4){
    const zAxis = wall === "back" || wall === "front", val = {back:0, front:L, left:0, right:W}[wall];
    const k = zAxis ? 1 : 0, dk = dr[k];
    if(Math.abs(dk) < 1e-6) continue;
    const t = (val - P[k])/dk;
    if(t <= 0) continue;
    const s = zAxis ? P[0] + dr[0]*t : P[1] + dr[1]*t, len = zAxis ? W : L;
    if(!only && (s < -0.3 || s > len + 0.3)) continue;
    if(!best || t < best.t) best = {wall, t, s: clamp(s, 0, len), y: h + dz*t};
  }
  return best;
}
const snapRot = r => { r = ((r % 360) + 360) % 360; const n = Math.round(r/90)*90; return (Math.abs(r - n) <= 12 ? n : Math.round(r/5)*5) % 360; };
// Turn the marked directions into a room; everything scales with the phone height h
function scanModel(raw, h, defH){
  const pts = raw.corners.map(d => floorHit(d, h));
  if(pts.length < 4 || pts.some(p => !p)) return {pts};
  const fit = fitRoom(pts), W = fit.W, L = fit.L;
  const toR = p => [(p[0]-fit.O[0])*fit.u[0] + (p[1]-fit.O[1])*fit.u[1], (p[0]-fit.O[0])*fit.v[0] + (p[1]-fit.O[1])*fit.v[1]];
  const rd = d => [d[0]*fit.u[0] + d[1]*fit.u[1], d[0]*fit.v[0] + d[1]*fit.v[1]];
  const P = toR([0, 0]);
  const hit = (d, only) => wallHit(P, rd(d), d[2], h, W, L, only);
  let H = defH;
  if(raw.ceil){ const c = hit(raw.ceil); if(c && c.y > h + 0.3) H = clamp(c.y, 2, 4); }
  const openings = [];
  for(const o of raw.openings){
    const A = hit(o.a), B = A && hit(o.b, A.wall);
    if(!B) continue;
    const pos = (A.s + B.s)/2, w = Math.abs(A.s - B.s);
    if(o.kind === "door") openings.push({kind:"door", wall:A.wall, pos, w, swing:"right"});
    else openings.push({kind:"window", wall:A.wall, pos, w, sill:Math.min(A.y, B.y), h:Math.abs(A.y - B.y)});
  }
  const items = [];
  for(const it of raw.items){
    const cat = CATALOG[it.type];
    if(cat.wall){
      const A = hit(it.a), B = A && hit(it.b, A.wall);
      if(!B) continue;
      const s = (A.s + B.s)/2, at = {back:[s, 0], front:[s, L], left:[0, s], right:[W, s]}[A.wall];
      items.push({type:it.type, x:at[0], z:at[1], rot:0, color:it.color});
      continue;
    }
    const a = floorHit(it.a, h), b = floorHit(it.b, h);
    if(!a || !b) continue;
    const A = toR(a), B = toR(b), ex = B[0] - A[0], ez = B[1] - A[1], len = Math.hypot(ex, ez) || 1;
    const M = [(A[0] + B[0])/2, (A[1] + B[1])/2];
    // the edge you marked is the front, so the piece faces you
    let n = [-ez/len, ex/len];
    if((P[0] - M[0])*n[0] + (P[1] - M[1])*n[1] < 0) n = [-n[0], -n[1]];
    let type = it.type;
    if(type === "bed_double" || type === "bed_single") type = len < 1.3 ? "bed_single" : "bed_double";
    const rot = snapRot(Math.atan2(n[0], n[1])/D2R), f = [Math.sin(rot*D2R), Math.cos(rot*D2R)];
    const depth = CATALOG[type].resizable ? 1.4 : CATALOG[type].d;
    const out = {type, x:M[0] - f[0]*depth/2, z:M[1] - f[1]*depth/2, rot, color:it.color};
    if(CATALOG[type].resizable){ out.w = clamp(len, 0.6, 5); out.d = depth; }
    items.push(out);
  }
  return {pts, fit, P, W, L, H, openings, items};
}

const scanPage = $("scanpage"), scanVideo = $("scanvideo");
// The scan is a list of steps; each step shows one instruction card with a small picture of where to aim
const SCAN_STEPS = ["corners", "height", "doors", "windows"];
let scanRaw = null, scanStep = "corners", scanPhase = "mark", scanPending = null, scanHist = [];
let scanStream = null, scanBuf = [], scanSensorTimer = null, scanReadTimer = 0;
const HEIGHT_KEY = "roomize.scanHeight";
const scanHeightCm = () => clamp(+$("scanheight").value || 170, 120, 220);
// a phone held at chest height; scanScale corrects it when you type a wall's real length
let scanScale = 1;
const scanPhoneH = () => scanHeightCm()/100*0.75*scanScale;
const scanModelNow = () => scanModel(scanRaw, scanPhoneH(), settings.room.h || 2.5);
const hasMotion = () => typeof DeviceOrientationEvent !== "undefined" && matchMedia("(pointer: coarse)").matches;
function showScan(view){
  for(const v of ["scanintro", "scanlive", "scanreview"]) $(v).hidden = v !== view;
}
function openScan(){
  setCart(false); select(null); exitWalk();
  scanPage.hidden = false; scanPage.scrollTop = 0;
  document.body.classList.add("locked"); setHash("scan");
  try{ const v = localStorage.getItem(HEIGHT_KEY); if(v) $("scanheight").value = v; }catch(e){}
  $("scanerr").textContent = "";
  showScan("scanintro");
  const phone = !hasMotion();
  $("scanphone").hidden = !phone;
  if(phone) drawScanQR();
  $("l-scan").focus({preventScroll:true});
}
function closeScan(){
  stopCamera();
  scanPage.hidden = true;
  if(!roomsPage.hidden) setHash("home");
  else { document.body.classList.remove("locked"); if(session) setHash("room"); }
}
for(const b of document.querySelectorAll(".stepper [data-step]")) b.onclick = () => { $("scanheight").value = clamp(scanHeightCm() + +b.dataset.step, 120, 220); };
let qrLoading = null;
async function handoffUrl(){
  const acct = session && session.kind === "account" && sb && authUser;
  $("scanqrwarn").hidden = !acct; $("scannewcode").hidden = !acct; $("scanqrguest").hidden = !!acct;
  if(!acct) return siteUrl() + "#scan";
  try{
    const token = await accessToken();
    const r = await fetch("/api/handoff", {method:"POST", headers:{Authorization:"Bearer " + token}});
    const j = await r.json();
    if(r.ok && j.code) return siteUrl() + "?handoff=" + encodeURIComponent(j.code) + "#scan";
  }catch(e){}
  $("scanqrwarn").hidden = true; $("scannewcode").hidden = true;
  return siteUrl() + "#scan";
}
async function drawScanQR(){
  $("scanqr").innerHTML = '<span class="spin"></span>';
  const url = await handoffUrl();
  $("scanurl").textContent = url.split("?")[0] + (url.includes("?handoff=") ? " " + t("scan.qrWithCode") : "");
  if(!qrLoading) qrLoading = new Promise((ok, no) => { const sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"; sc.onload = ok; sc.onerror = no; document.head.append(sc); });
  qrLoading.then(() => { const q = window.qrcode(0, "M"); q.addData(url); q.make(); $("scanqr").innerHTML = q.createSvgTag({cellSize:4, margin:0, scalable:true}); }, () => { $("scanqr").hidden = true; });
}
function onOrient(e){
  if(e.alpha == null || e.beta == null) return;
  const now = performance.now();
  scanBuf.push({t:now, d:camDir(e.alpha, e.beta, e.gamma || 0)});
  while(scanBuf.length && now - scanBuf[0].t > 300) scanBuf.shift();
  if(now - scanReadTimer > 120){ scanReadTimer = now; renderScanRead(); }
}
// average the last moment of readings so a shaky hand doesn't matter
function aimDir(){
  const now = performance.now(), recent = scanBuf.filter(r => now - r.t < 160);
  const list = recent.length ? recent : scanBuf.slice(-1);
  if(!list.length) return null;
  const s = list.reduce((a, r) => [a[0] + r.d[0], a[1] + r.d[1], a[2] + r.d[2]], [0, 0, 0]), n = Math.hypot(...s) || 1;
  return [s[0]/n, s[1]/n, s[2]/n];
}
async function startScan(){
  $("scanerr").textContent = "";
  // iPhone asks for motion access; this has to happen straight from the tap
  let perm = "granted";
  try{ if(typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") perm = await DeviceOrientationEvent.requestPermission(); }catch(e){ perm = "denied"; }
  if(perm !== "granted"){ $("scanerr").textContent = t("scan.errMotion"); return; }
  try{
    scanStream = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}, width:{ideal:1280}, height:{ideal:720}}, audio:false});
  }catch(e){ $("scanerr").textContent = t("scan.errCamera"); return; }
  try{ localStorage.setItem(HEIGHT_KEY, String(scanHeightCm())); }catch(e){}
  scanVideo.srcObject = scanStream; scanVideo.play().catch(() => {});
  scanBuf = []; scanHist = []; scanScale = 1;
  window.addEventListener("deviceorientation", onOrient);
  scanRaw = {corners:[], ceil:null, openings:[], items:[]};
  enterStep("corners");
  showScan("scanlive"); renderScan();
  clearTimeout(scanSensorTimer);
  scanSensorTimer = setTimeout(() => {
    if(scanBuf.length) return;
    stopCamera(); showScan("scanintro");
    $("scanerr").textContent = t("scan.errNoSensor");
    $("scanphone").hidden = false; drawScanQR();
  }, 3000);
}
function stopCamera(){
  clearTimeout(scanSensorTimer);
  window.removeEventListener("deviceorientation", onOrient);
  if(scanStream){ scanStream.getTracks().forEach(tr => tr.stop()); scanStream = null; }
  scanVideo.srcObject = null;
}
function enterStep(step){
  scanStep = step;
  scanPhase = "mark";
  scanPending = step === "doors" || step === "windows" ? {kind: step === "doors" ? "door" : "window", pts:[]} : null;
}
// Undo goes back one action, whatever it was
function saveHist(){ scanHist.push(structuredClone({raw:scanRaw, step:scanStep, phase:scanPhase, pending:scanPending})); if(scanHist.length > 60) scanHist.shift(); }
function scanUndo(){
  const h = scanHist.pop(); if(!h) return;
  scanRaw = h.raw; scanStep = h.step; scanPhase = h.phase; scanPending = h.pending;
  renderScan();
}
let popTimer = null;
function scanPop(text){ const p = $("scanpop"); p.textContent = "✓ " + text; p.classList.add("on"); clearTimeout(popTimer); popTimer = setTimeout(() => p.classList.remove("on"), 1300); }
function scanWarn(text){ const r = $("scanread"); r.textContent = text; r.classList.add("warn"); scanWarn.until = performance.now() + 1800; }
function renderScanRead(){
  if(scanWarn.until && performance.now() < scanWarn.until) return;
  const r = $("scanread"); r.classList.remove("warn");
  const d = aimDir();
  if(!d || !scanRaw){ r.textContent = ""; return; }
  const floorAim = scanStep === "corners";
  if(floorAim){ const pt = floorHit(d, scanPhoneH()); r.textContent = pt ? t("scan.away", {d: toShown(Math.hypot(pt[0], pt[1])), u: cmMode() ? "cm" : "m"}) : t("scan.aimFloor"); }
  else r.textContent = "";
}

// Small pictures that show where to aim; the dot to aim at pulses
const dot = (x, y, state) => state === "now" ? `<circle class="ring" cx="${x}" cy="${y}" r="7"/><circle class="tgt" cx="${x}" cy="${y}" r="5"/>` : `<circle class="${state === "done" ? "ok" : "todo"}" cx="${x}" cy="${y}" r="4.5"/>`;
const FIG = {
  corner: () => `<path d="M5 56 L32 40 L59 56 Z" fill="currentColor" opacity=".14"/><path class="ln" d="M32 6 V40 M32 40 L5 56 M32 40 L59 56"/>${dot(32, 40, "now")}`,
  ceiling: () => `<path class="ln" d="M32 26 V60 M32 26 L5 8 M32 26 L59 8"/><path class="lt" d="M10 11 L32 26 L54 11"/>${dot(20, 18, "now")}`,
  door: n => `<path class="lt" d="M4 56 H60"/><rect class="ln" x="19" y="10" width="26" height="46" rx="1"/><circle cx="40" cy="34" r="1.8" fill="currentColor"/>${dot(19, 56, n ? "done" : "now")}${dot(45, 10, n ? "now" : "todo")}`,
  window: n => `<rect class="ln" x="12" y="14" width="40" height="28" rx="1"/><path class="lt" d="M32 14 V42 M12 28 H52"/><path class="lt" d="M4 56 H60"/>${dot(12, 42, n ? "done" : "now")}${dot(52, 14, n ? "now" : "todo")}`,
  check: () => `<circle cx="32" cy="32" r="22" fill="var(--olive)"/><path d="M21 33 l8 8 l15 -17" fill="none" stroke="var(--paper)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`
};
// What the instruction card says, as [figure, title, subtitle]
function coachCard(){
  const p = scanPending, n = p && p.pts ? p.pts.length : 0;
  switch(scanStep === "corners" ? "corners" : scanStep === "height" ? "height" : scanPhase === "saved" ? "osaved" : "open"){
    case "corners": return [FIG.corner(), t("scan.cornerT", {n: scanRaw.corners.length + 1}), t("scan.cornerS")];
    case "height": return [FIG.ceiling(), t("scan.ceilT"), t("scan.ceilS")];
    case "open": { const k = p.kind; return [FIG[k](n), t(n ? "scan.openT2" : "scan.openT1", {kind: t("scan." + k)}), t(n ? "scan.openS2" : "scan.openS1", {kind: t("scan." + k + "Low")})]; }
    case "osaved": { const k = scanStep === "doors" ? "door" : "window"; return [FIG.check(), t("scan.savedT", {kind: t("scan." + k)}), t(k === "door" ? "scan.anotherDoorQ" : "scan.anotherWindowQ")]; }
  }
}
const PICK_TYPES = Object.keys(CATALOG).filter(k => k !== "bed_single");
const scanItemName = type => type === "bed_double" || type === "bed_single" ? t("scan.bed") : itemName(type);
function renderScan(){
  if(!scanRaw) return;
  const i = SCAN_STEPS.indexOf(scanStep);
  for(const li of $("scanprog").children){ const j = SCAN_STEPS.indexOf(li.dataset.step); li.className = j < i ? "done" : j === i ? "on" : ""; }
  $("coachstep").textContent = t("scan.stepOf", {n: i + 1, total: SCAN_STEPS.length, name: t("scan.p_" + scanStep)});
  const [fig, title, sub] = coachCard();
  $("coachfig").innerHTML = fig.startsWith("<img") ? fig : `<svg viewBox="0 0 64 64">${fig}</svg>`;
  $("coachtitle").textContent = title; $("coachsub").textContent = sub;
  // choices that replace the shutter button
  const extra = $("coachextra"); extra.textContent = "";
  const row = btns => { const r = document.createElement("div"); r.className = "row"; for(const [label, fn, cls] of btns){ const b = document.createElement("button"); b.type = "button"; b.className = "btn " + (cls || ""); b.textContent = label; b.onclick = fn; r.append(b); } extra.append(r); };
  const p = scanPending;
  if(scanPhase === "saved"){
    const door = scanStep === "doors", count = scanRaw.openings.filter(o => o.kind === (door ? "door" : "window")).length;
    const more = count < (door ? MAX_DOORS : MAX_WINDOWS);
    row([...(more ? [[t(door ? "scan.anotherDoor" : "scan.anotherWindow"), () => { saveHist(); enterStep(scanStep); renderScan(); }]] : []),
         [t(door ? "scan.toWindows" : "scan.done"), () => { if(!door){ scanFinish(); return; } saveHist(); enterStep("windows"); renderScan(); }, "go"]]);
  }
  // the bottom bar: Undo, the shutter, and Skip / Finish
  const shooting = scanPhase === "mark";
  $("coachbar").hidden = !shooting && !scanHist.length;
  $("scanmark").classList.toggle("gone", !shooting);
  $("scanundo").disabled = !scanHist.length;
  const next = $("scannext"), skip = {height: "scan.skip", doors: "scan.noDoor", windows: "scan.noWindows"}[scanStep];
  const label = scanPhase === "mark" && skip && !(p && p.pts && p.pts.length) ? skip : null;
  next.classList.toggle("gone", !label); next.disabled = !label; if(label) next.textContent = t(label);
  drawScanMap();
}
function drawScanMap(){
  const cv = $("scanmap"), x = cv.getContext("2d"), S = cv.width;
  x.clearRect(0, 0, S, S);
  const m = scanModelNow();
  x.lineWidth = 6; x.strokeStyle = "#fff"; x.fillStyle = "#fff";
  if(!m.fit){
    // the corners so far, around you in the middle
    const far = Math.max(2, ...m.pts.filter(Boolean).map(p => Math.hypot(p[0], p[1])));
    const k = (S/2 - 30)/far, pts = m.pts.filter(Boolean);
    if(pts.length > 1){ x.beginPath(); pts.forEach((p, i) => x[i ? "lineTo" : "moveTo"](S/2 + p[0]*k, S/2 - p[1]*k)); x.stroke(); }
    for(const p of pts){ x.beginPath(); x.arc(S/2 + p[0]*k, S/2 - p[1]*k, 12, 0, 7); x.fill(); }
    x.fillStyle = "#c46a4a"; x.beginPath(); x.arc(S/2, S/2, 12, 0, 7); x.fill();
    return;
  }
  const k = (S - 50)/Math.max(m.W, m.L), ox = (S - m.W*k)/2, oz = (S - m.L*k)/2;
  x.globalAlpha = 0.75;
  for(const it of m.items){
    const O = obbOf(it); x.fillStyle = it.color || "#fff";
    x.save(); x.translate(ox + O.x*k, oz + O.z*k); x.rotate(-it.rot*D2R); x.fillRect(-O.hx*k, -O.hz*k, O.hx*2*k, O.hz*2*k); x.restore();
  }
  x.globalAlpha = 1; x.strokeRect(ox, oz, m.W*k, m.L*k);
  for(const o of m.openings){
    x.strokeStyle = o.kind === "door" ? "#c46a4a" : "#6fa8dc"; x.lineWidth = 12; x.beginPath();
    const a = o.pos - o.w/2, b = o.pos + o.w/2;
    if(o.wall === "back" || o.wall === "front"){ const zz = o.wall === "back" ? oz : oz + m.L*k; x.moveTo(ox + a*k, zz); x.lineTo(ox + b*k, zz); }
    else { const xx = o.wall === "left" ? ox : ox + m.W*k; x.moveTo(xx, oz + a*k); x.lineTo(xx, oz + b*k); }
    x.stroke();
  }
  x.fillStyle = "#c46a4a"; x.beginPath(); x.arc(ox + m.P[0]*k, oz + m.P[1]*k, 12, 0, 7); x.fill();
}
function scanMark(){
  if(!scanRaw) return;
  if(scanPhase !== "mark") return;
  const d = aimDir();
  if(!d){ scanWarn(t("scan.holdStill")); return; }
  const h = scanPhoneH(), m = scanModelNow(), p = scanPending;
  const flash = () => { const l = $("scanlive"); l.classList.add("flash"); setTimeout(() => l.classList.remove("flash"), 180); if(navigator.vibrate) navigator.vibrate(15); };
  const onWall = dd => m.fit && wallHit(m.P, [dd[0]*m.fit.u[0] + dd[1]*m.fit.u[1], dd[0]*m.fit.v[0] + dd[1]*m.fit.v[1]], dd[2], h, m.W, m.L);
  if(scanStep === "corners"){
    if(!floorHit(d, h)){ scanWarn(t("scan.aimFloor")); return; }
    saveHist(); scanRaw.corners.push(d); flash();
    if(scanRaw.corners.length === 4){
      const fit = scanModelNow();
      if(!fit.fit || fit.W < 1.2 || fit.L < 1.2){ scanRaw.corners = []; scanWarn(t("scan.badCorners")); renderScan(); return; }
      scanPop(t("scan.popCorners")); enterStep("height");
    } else scanPop(t("scan.popCorner", {n: scanRaw.corners.length}));
  } else if(scanStep === "height"){
    if(d[2] < 0.03 || !onWall(d)){ scanWarn(t("scan.aimCeil")); return; }
    saveHist(); scanRaw.ceil = d; flash(); scanPop(t("scan.popHeight")); enterStep("doors");
  } else if(scanStep === "doors" || scanStep === "windows"){
    if(!onWall(d)){ scanWarn(t("scan.aimWall")); return; }
    saveHist(); p.pts.push(d); flash();
    if(p.pts.length === 2){ scanRaw.openings.push({kind:p.kind, a:p.pts[0], b:p.pts[1]}); scanPhase = "saved"; }
  }
  renderScan();
}
function scanNext(){
  if(scanStep === "height"){ saveHist(); enterStep("doors"); }
  else if(scanStep === "doors"){ saveHist(); enterStep("windows"); }
  else if(scanStep === "windows"){ scanFinish(); return; }
  renderScan();
}
function scanFinish(){ stopCamera(); openScanReview(); }
// Review: the plan, the measured size, and a way to correct the scale
function scanRoomOf(m){
  const r2 = v => Math.round(v*100)/100;
  const room = {kind: roomKind(), w:r2(clamp(m.W, 1.2, 10)), l:r2(clamp(m.L, 1.2, 10)), h:r2(clamp(m.H, 2, 4)), wall:settings.room.wall, floor:settings.room.floor, floorColor:settings.room.floorColor || null};
  room.openings = m.openings.length ? cleanOpenings(m.openings, room) : [defaultOpenings(room)[1]];
  return room;
}
function openScanReview(){
  showScan("scanreview"); scanPage.scrollTop = 0;
  $("scanheight2").value = scanHeightCm();
  $("scanreal").value = "";
  if(!$("scanname").value) $("scanname").value = t("scan.defaultName");
  $("scanguest").hidden = !!(session && session.kind === "account");
  $("scanmsg").textContent = "";
  $("scanputminebox").hidden = !settings.mine.length;
  $("scanputminetext").textContent = t("mine.putInScan", {n: settings.mine.length});
  renderScanReview();
  $("l-scanrev").focus({preventScroll:true});
}
function renderScanReview(){
  const m = scanModelNow();
  if(!m.fit) return;
  const room = scanRoomOf(m), wins = room.openings.filter(o => o.kind === "window").length, u = cmMode() ? "cm" : "m";
  for(const el of scanPage.querySelectorAll(".unit")) el.textContent = u;
  const stats = $("scanstats"); stats.textContent = "";
  for(const [v, label] of [[`${toShown(room.w)} × ${toShown(room.l)} ${u}`, t("scan.stSize")], [`${toShown(room.h)} ${u}`, t("scan.stHigh")], [room.openings.length - wins, t("scan.stDoors")], [wins, t("scan.stWindows")]]){
    const li = document.createElement("li"); li.append(String(v) + " "); const sp = document.createElement("span"); sp.textContent = label; li.append(sp); stats.append(li);
  }
  const plan = $("scanplan"); plan.textContent = "";
  plan.append(planCanvas({room, items: m.items}));
}
$("scanheight2").addEventListener("input", () => { $("scanheight").value = clamp(+$("scanheight2").value || 170, 120, 220); scanScale = 1; $("scanreal").value = ""; renderScanReview(); });
$("scanreal").addEventListener("change", () => {
  const real = fromShown(+$("scanreal").value), m = scanModelNow();
  if(!(real > 0.5) || !m.fit) return;
  // every distance grows with the phone height, so scaling it scales the whole room
  scanScale *= real/m.W;
  renderScanReview();
});
async function createScannedRoom(){
  const m = scanModelNow();
  if(!m.fit) return;
  const acct = session && session.kind === "account" && sb && authUser;
  if(acct && roomRows.length >= MAX_ROOMS){ $("scanmsg").textContent = t("rooms.full", {max: MAX_ROOMS}); return; }
  const btn = $("scancreate"); btn.disabled = true;
  await flushCloud();
  const name = ($("scanname").value.trim().replace(/\s+/g, " ") || t("scan.defaultName")).slice(0, 60);
  Object.assign(state.room, scanRoomOf(m));
  applyDesign({name, items: [], tips: []}, true);
  if(acct){
    const nm = uniqueName(name, new Set(roomRows.map(x => x.name)));
    currentRoom = {id: crypto.randomUUID(), name: nm}; rememberRoom(); state.share = null;
  }
  showRoomData(JSON.parse(snapshot())); save();
  if(acct){ await writeRoom(); roomRows.unshift({id: currentRoom.id, name: currentRoom.name, data: JSON.parse(snapshot()), updated_at: new Date().toISOString()}); }
  btn.disabled = false; $("scanname").value = ""; $("scanputmine").checked = true;
  scanRaw = null; closeScan();
  if(!roomsPage.hidden) closeRooms();
  if(settings.mine.length && $("scanputmine").checked){ placeMine(true); return; }
  setPanel("room");
  setStatus(t("scan.made"));
}
$("scanstart").onclick = startScan;
$("scannewcode").onclick = () => drawScanQR();
$("scanclose").onclick = closeScan;
$("scanquit").onclick = () => { stopCamera(); showScan("scanintro"); };
$("scanagain").onclick = () => { showScan("scanintro"); $("scanstart").focus(); };
$("scanmark").onclick = scanMark;
$("scanvideo").addEventListener("click", scanMark);
$("scanundo").onclick = scanUndo;
$("scannext").onclick = scanNext;
$("scancreate").onclick = createScannedRoom;
$("scancard").onclick = openScan;
$("scanroom").onclick = openScan;
scanPage.addEventListener("keydown", e => { if(e.key === "Escape" && !$("scanintro").hidden) closeScan(); });


/* ---------- My furniture ---------- */
// The furniture you own, saved with your settings; it can be put into any room to see what fits
const minePage = $("minepage");
let mineEdit = null; // {id?, type, image, color, guess, guessing}
function openMine(){
  setCart(false); select(null); exitWalk();
  minePage.hidden = false; minePage.scrollTop = 0;
  document.body.classList.add("locked"); setHash("furniture");
  closeMineEdit(); renderMine();
  $("l-mine").focus({preventScroll:true});
}
function closeMine(){
  closeMineEdit();
  minePage.hidden = true;
  if(!roomsPage.hidden){ setHash("home"); renderHomeMine(); }
  else { document.body.classList.remove("locked"); if(session) setHash("room"); }
}
const mineSize = m => { const c = CATALOG[m.type]; return [m.w || c.w, m.d || c.d]; };
function renderHomeMine(){ const n = settings.mine.length; $("homeminesub").textContent = n ? t("mine.count", {n}) : t("mine.homeEmpty"); }
function renderMine(){
  const list = $("minelist"), mine = settings.mine; list.textContent = "";
  for(const m of mine){
    const li = document.createElement("li");
    const sw = document.createElement("span"); sw.className = "sw"; sw.style.background = m.color;
    const info = document.createElement("span"); info.className = "info";
    const b = document.createElement("b"); b.textContent = m.name || scanItemName(m.type);
    const [w, d] = mineSize(m), sm = document.createElement("small");
    sm.textContent = (m.name ? scanItemName(m.type) + " · " : "") + `${Math.round(w*100)} × ${Math.round(d*100)} cm`;
    info.append(b, sm);
    const ed = document.createElement("button"); ed.type = "button"; ed.className = "btn small"; ed.textContent = t("mine.edit"); ed.onclick = () => startMineEdit({...m}, "details");
    const rm = document.createElement("button"); rm.type = "button"; rm.className = "btn small danger"; rm.textContent = t("rooms.delete");
    rm.onclick = () => { settings.mine = settings.mine.filter(x => x.id !== m.id); saveSettings(); renderMine(); $("minemsg").textContent = t("mine.removed", {name: b.textContent}); };
    li.append(sw, info, ed, rm); list.append(li);
  }
  $("mineempty").hidden = !!mine.length;
  $("minecount").textContent = mine.length ? t("mine.count", {n: mine.length}) : "";
  $("mineplacebox").hidden = !mine.length;
  $("mineadd").hidden = !!mineEdit;
  for(const id of ["minephoto", "minemanual"]) $(id).classList.toggle("disabled", mine.length >= MAX_MINE);
  renderHomeMine();
}
function closeMineEdit(){ mineEdit = null; $("mineedit").hidden = true; $("mineadd").hidden = false; }
// stage: "guess" (AI looking at the photo), "pick" (choose a type) or "details" (name, size, colour)
function startMineEdit(m, stage){
  mineEdit = m; mineEdit.stage = stage;
  $("mineedit").hidden = false; $("mineadd").hidden = true; $("minemsg").textContent = "";
  renderMineEdit();
  $("mineedit").scrollIntoView({block:"nearest"});
}
function renderMineEdit(){
  const m = mineEdit; if(!m) return;
  const th = $("minethumb"); th.textContent = "";
  if(m.image){ const img = document.createElement("img"); img.alt = ""; img.src = "data:image/jpeg;base64," + m.image; th.append(img); }
  else if(m.type){ th.style.background = m.color || CATALOG[m.type].color; }
  if(!m.image && !m.type) th.style.background = "";
  if(m.image) th.style.background = "";
  const q = $("mineq"), sub = $("minesub");
  if(m.stage === "guess"){
    q.textContent = m.guessing ? t("scan.lookingT") : t("scan.guessT", {name: scanItemName(m.guess)});
    sub.textContent = m.guessing ? t("scan.lookingS") : t("scan.guessS");
  } else if(m.stage === "pick"){ q.textContent = t("scan.pickT"); sub.textContent = t("scan.pickS"); }
  else { q.textContent = m.id ? t("mine.editTitle", {name: m.name || scanItemName(m.type)}) : scanItemName(m.type); sub.textContent = t("mine.detailsSub"); }
  $("mineguess").hidden = !(m.stage === "guess" && !m.guessing);
  const grid = $("minetypes"); grid.hidden = m.stage !== "pick"; grid.textContent = "";
  if(m.stage === "pick") for(const type of PICK_TYPES){
    const b = document.createElement("button"); b.type = "button"; b.className = "btn"; b.textContent = scanItemName(type);
    b.onclick = () => mineChoose(type); grid.append(b);
  }
  $("minedetails").hidden = m.stage !== "details";
  $("minecancel2").hidden = m.stage === "details";
  if(m.stage === "details"){
    const [w, d] = mineSize(m);
    $("minename").value = m.name || ""; $("minename").placeholder = scanItemName(m.type);
    $("minew").value = Math.round(w*100); $("mined").value = Math.round(d*100);
    const sw = $("mineswatches"); sw.textContent = "";
    const colors = [...new Set([m.color || CATALOG[m.type].color, ...SWATCHES])].slice(0, 11);
    for(const col of colors){
      const b = document.createElement("button"); b.type = "button"; b.className = "sw"; b.style.background = col;
      b.setAttribute("aria-label", colorName(col)); b.setAttribute("aria-pressed", String(col === m.color));
      b.onclick = () => { m.color = col; for(const x of sw.children) x.setAttribute("aria-pressed", String(x === b)); };
      sw.append(b);
    }
  }
}
function mineChoose(type){
  const m = mineEdit; if(!m) return;
  const c = CATALOG[m.type || type];
  // a bed's size follows single or double unless you change it
  if(m.type !== type){ m.w = null; m.d = null; }
  m.type = type; if(!m.color || !m.image) m.color = m.color || CATALOG[type].color;
  m.stage = "details"; renderMineEdit();
}
// a photo from the camera or the gallery: shrink it, read its middle colour, and ask AI what it is
function readPhoto(file){
  return new Promise((ok, no) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const sc = Math.min(1, 512/Math.max(img.width, img.height)), cv = document.createElement("canvas");
      cv.width = Math.max(1, Math.round(img.width*sc)); cv.height = Math.max(1, Math.round(img.height*sc));
      const x = cv.getContext("2d"); x.drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
      const bw = Math.max(4, Math.round(cv.width*0.2)), bh = Math.max(4, Math.round(cv.height*0.2));
      const px = x.getImageData(Math.round((cv.width - bw)/2), Math.round((cv.height - bh)/2), bw, bh).data;
      let r = 0, g = 0, b = 0;
      for(let i = 0; i < px.length; i += 4){ r += px[i]; g += px[i+1]; b += px[i+2]; }
      const n = px.length/4, hex = v => Math.round(v/n).toString(16).padStart(2, "0");
      ok({image: cv.toDataURL("image/jpeg", 0.75).split(",")[1], color: "#" + hex(r) + hex(g) + hex(b)});
    };
    img.onerror = () => { URL.revokeObjectURL(url); no(new Error("bad image")); };
    img.src = url;
  });
}
async function minePhoto(file){
  if(!file) return;
  let shot;
  try{ shot = await readPhoto(file); }catch(e){ $("minemsg").textContent = t("mine.badPhoto"); return; }
  const m = {image: shot.image, color: shot.color, guessing: !aiOff};
  startMineEdit(m, aiOff ? "pick" : "guess");
  if(aiOff) return;
  try{
    const text = await aiCall("identify", "", {image: shot.image});
    const a = text.indexOf("{"), b = text.lastIndexOf("}"), j = JSON.parse(text.slice(a, b + 1));
    let type = String(j.type || "").toLowerCase().replace(/[\s-]+/g, "_");
    type = CATALOG[type] ? type : ALIASES[type];
    if(type === "bed_single") type = "bed_double";
    if(type) m.guess = type;
    if(isHex(j.color)) m.color = j.color;
  }catch(e){
    if(e && e.code === "limit_reached") $("minemsg").textContent = t("mine.aiLimit");
  }
  m.guessing = false;
  if(mineEdit !== m) return;
  if(!m.guess) m.stage = "pick";
  renderMineEdit();
}
$("minefile").addEventListener("change", e => { const f = e.target.files[0]; e.target.value = ""; minePhoto(f); });
$("minemanual").onclick = () => startMineEdit({}, "pick");
$("mineyes").onclick = () => mineChoose(mineEdit.guess);
$("mineno").onclick = () => { mineEdit.stage = "pick"; renderMineEdit(); };
$("minecancel").onclick = $("minecancel2").onclick = () => { closeMineEdit(); renderMine(); };
$("minesave").onclick = () => {
  const m = mineEdit; if(!m || !m.type) return;
  const c = CATALOG[m.type], w = +$("minew").value/100, d = +$("mined").value/100;
  let type = m.type;
  // one bed type in the list; its width decides single or double
  if(type === "bed_double" || type === "bed_single") type = (w > 0 ? w : c.w) < 1.3 ? "bed_single" : "bed_double";
  const item = {id: m.id || "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), type, name: $("minename").value.trim().slice(0, 40),
    color: isHex(m.color) ? m.color : c.color, w: w > 0 ? clamp(w, 0.2, 5) : null, d: d > 0 ? clamp(d, 0.2, 5) : null};
  const i = settings.mine.findIndex(x => x.id === item.id);
  if(i >= 0) settings.mine[i] = item; else settings.mine.push(item);
  settings.mine = cleanMine(settings.mine);
  saveSettings(); closeMineEdit(); renderMine();
  $("minemsg").textContent = t(i >= 0 ? "mine.updated" : "mine.added", {name: item.name || scanItemName(item.type)});
};
$("mineback").onclick = closeMine;
$("homemine").onclick = openMine;
$("minebtn2").onclick = openMine;
$("mineplace").onclick = () => { closeMine(); if(!roomsPage.hidden) closeRooms(); placeMine(false); };
$("minescan").onclick = () => { minePage.hidden = true; openScan(); };
$("mineplace2").onclick = () => { if(settings.mine.length) placeMine(false); else openMine(); };
minePage.addEventListener("keydown", e => { if(e.key === "Escape") closeMine(); });

// Put every piece you own into the open room: along the walls first, then anywhere it fits
function placeMine(fresh){
  const mine = settings.mine;
  if(!mine.length){ openMine(); return; }
  if(!fresh) pushHistory();
  const W = state.room.w, L = state.room.l, placed = [], missed = [];
  const doors = openings().filter(o => o.kind === "door"), wins = openings().filter(o => o.kind === "window");
  const doorZones = doors.map(d => openingZone(d, d.w + 0.1)), winZones = wins.map(w => openingZone(w, 0.6));
  const fits = it => {
    const O = obbOf(it), f = footprint(it), c = CATALOG[it.type];
    if(it.x - f.hx < -0.001 || it.x + f.hx > W + 0.001 || it.z - f.hz < -0.001 || it.z + f.hz > L + 0.001) return false;
    if(!c.wall && doorZones.some(z => obbHit(O, z))) return false;
    if(!c.wall && c.h >= 1.2 && it.type !== "floor_lamp" && winZones.some(z => obbHit(O, z))) return false;
    return placed.every(p => overlapAllowed(p, it) || !obbHit(obbOf(p), O));
  };
  const area = m => { const [w, d] = mineSize(m); return w*d; };
  // rugs go down first in the middle; then the biggest pieces, so they get the best walls
  const order = [...mine].sort((a, b) => (b.type === "rug") - (a.type === "rug") || area(b) - area(a));
  for(const m of order){
    const [mw, md] = mineSize(m);
    const it = {id: "i" + (uid++), type: m.type, x: W/2, z: L/2, rot: 0, color: m.color, owned: true, w: mw, d: md};
    if(m.name) it.label = m.name;
    let ok = false;
    if(m.type === "rug"){ ok = true; }
    else if(m.type === "office_chair" || m.type === "dining_chair"){
      // chairs go in front of their desk or table
      const host = placed.find(p => p.type === (m.type === "office_chair" ? "desk" : "dining_table") && !placed.some(q => q.host === p.id && m.type === "office_chair"));
      if(host){
        const hf = footprint(host), a = host.rot*D2R, f = [Math.sin(a), Math.cos(a)];
        for(const off of [0, -0.5, 0.5, -0.9, 0.9]){
          const side = [Math.cos(a), -Math.sin(a)];
          Object.assign(it, {x: host.x + f[0]*(hf.d/2 + md/2 - 0.1) + side[0]*off, z: host.z + f[1]*(hf.d/2 + md/2 - 0.1) + side[1]*off, rot: (host.rot + 180) % 360});
          if(fits(it)){ ok = true; it.host = host.id; break; }
        }
      }
    }
    if(!ok){
      // backs against a wall, sliding along each wall in 10 cm steps
      const walls = [["back", 0], ["left", 90], ["right", 270], ["front", 180]];
      outer: for(const [wall, rot] of walls){
        const len = wall === "back" || wall === "front" ? W : L;
        it.rot = rot; const f = footprint(it), half = wall === "back" || wall === "front" ? f.hx : f.hz;
        for(let s = half; s <= len - half + 0.001; s += 0.1){
          if(wall === "back"){ it.x = s; it.z = f.hz; } else if(wall === "front"){ it.x = s; it.z = L - f.hz; }
          else if(wall === "left"){ it.x = f.hx; it.z = s; } else { it.x = W - f.hx; it.z = s; }
          if(fits(it)){ ok = true; break outer; }
        }
      }
    }
    if(!ok){
      // anywhere in the room
      outer2: for(const rot of [0, 90]) for(let x = 0.2; x < W; x += 0.2) for(let z = 0.2; z < L; z += 0.2){
        Object.assign(it, {x, z, rot}); if(fits(it)){ ok = true; break outer2; }
      }
    }
    if(!ok){ Object.assign(it, {x: W/2, z: L/2, rot: 0}); missed.push(m.name || scanItemName(m.type)); }
    placed.push(it);
  }
  state.items = placed.map(p => { const n = normItem(p); n.id = p.id; return n; });
  selectedId = null; syncItems(); renderAll(); save();
  if(missed.length){ setPanel("fit"); setStatus(t("mine.placedSome", {n: placed.length - missed.length, total: placed.length, names: missed.join(", ")}), true); }
  else { setPanel("furniture"); setStatus(t(fresh ? "mine.placedScan" : "mine.placedAll", {n: placed.length})); }
}



/* ---------- Measurements (top view) ---------- */
// A ruler over the room: wall lengths, and for the selected piece its size, its distance to each wall and its gap to the nearest piece
const lenText = m => cmMode() || m < 1 ? `${Math.round(m*100)} cm` : `${m.toFixed(2)} m`;
function rulerProject(x, z, y = 0.02){
  const v = new THREE.Vector3(x - state.room.w/2, y, z - state.room.l/2).project(camera), r = stage.getBoundingClientRect();
  return [(v.x + 1)/2*r.width, (1 - v.y)/2*r.height];
}
function drawRuler(){
  const on = rulerOn && viewMode === "top" && !walk;
  if(!on){ if(rulerCv && !rulerCv.hidden) rulerCv.hidden = true; return; }
  if(!rulerCv){ rulerCv = document.createElement("canvas"); rulerCv.className = "rulercv"; stage.append(rulerCv); }
  const r = stage.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.round(r.width*dpr), h = Math.round(r.height*dpr);
  if(rulerCv.width !== w || rulerCv.height !== h){ rulerCv.width = w; rulerCv.height = h; }
  rulerCv.hidden = false;
  const now = performance.now();
  if(!rulerColors || now - rulerColorsAt > 1000){
    const cs = getComputedStyle(document.documentElement), g = n => cs.getPropertyValue(n).trim();
    rulerColors = {ink: g("--ink"), paper: g("--paper"), line: g("--line"), olive: g("--olive"), terra: g("--terra"), muted: g("--muted")}; rulerColorsAt = now;
  }
  const C = rulerColors, x = rulerCv.getContext("2d"), W = state.room.w, L = state.room.l;
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, h); x.setTransform(dpr, 0, 0, dpr, 0, 0);
  x.font = "700 12px Nunito, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineCap = "round";
  // keep labels out from under the top bar and the tab bar
  const tb = $("topbar").getBoundingClientRect(), rl = $("rail").getBoundingClientRect();
  const safeTop = Math.max(12, tb.bottom - r.top + 14), safeBottom = rl.width > rl.height && rl.height ? rl.top - r.top - 14 : r.height - 14;
  const label = ([px, py], text, accent) => {
    const tw = x.measureText(text).width + 14;
    px = clamp(px, tw/2 + 8, r.width - tw/2 - 8); py = clamp(py, safeTop, safeBottom);
    x.fillStyle = accent || C.paper; x.strokeStyle = accent ? accent : C.line; x.lineWidth = 1;
    x.beginPath(); x.roundRect ? x.roundRect(px - tw/2, py - 10, tw, 20, 10) : x.rect(px - tw/2, py - 10, tw, 20); x.fill(); x.stroke();
    x.fillStyle = accent ? C.paper : C.ink; x.fillText(text, px, py + 0.5);
  };
  const line = (a, b, color, dash, y) => {
    const [ax, ay] = rulerProject(a[0], a[1], y), [bx, by] = rulerProject(b[0], b[1], y);
    x.strokeStyle = color; x.lineWidth = 1.5; x.setLineDash(dash ? [5, 4] : []);
    x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx, by); x.stroke(); x.setLineDash([]);
    // small end marks
    const ang = Math.atan2(by - ay, bx - ax) + Math.PI/2, t = 5;
    for(const [ex, ey] of [[ax, ay], [bx, by]]){ x.beginPath(); x.moveTo(ex - Math.cos(ang)*t, ey - Math.sin(ang)*t); x.lineTo(ex + Math.cos(ang)*t, ey + Math.sin(ang)*t); x.stroke(); }
  };
  // walls: a dimension line along the top of each wall
  const o = 0.05, H = state.room.h + 0.02;
  line([0, -o], [W, -o], C.muted, false, H); label(rulerProject(W/2, -o, H), lenText(W));
  line([0, L + o], [W, L + o], C.muted, false, H); label(rulerProject(W/2, L + o, H), lenText(W));
  line([-o, 0], [-o, L], C.muted, false, H); label(rulerProject(-o, L/2, H), lenText(L));
  line([W + o, 0], [W + o, L], C.muted, false, H); label(rulerProject(W + o, L/2, H), lenText(L));
  const it = selected();
  if(!it){ x.font = "600 13px Nunito, sans-serif"; label([r.width/2, safeTop + 4], t(r.width < 700 ? "ruler.hintShort" : "ruler.hint")); return; }
  const f = footprint(it), x0 = it.x - f.hx, x1 = it.x + f.hx, z0 = it.z - f.hz, z1 = it.z + f.hz;
  // to each wall
  for(const [a, b, d] of [[[x0, it.z], [0, it.z], x0], [[x1, it.z], [W, it.z], W - x1], [[it.x, z0], [it.x, 0], z0], [[it.x, z1], [it.x, L], L - z1]]){
    if(d < 0.01) continue;
    line(a, b, C.terra, true); label(rulerProject((a[0] + b[0])/2, (a[1] + b[1])/2), lenText(d));
  }
  // the piece's own size
  label(rulerProject(it.x, it.z), `${Math.round(f.w*100)} × ${Math.round(f.d*100)} cm`, C.ink);
  // the gap to the nearest piece on the floor
  let best = null;
  for(const o2 of state.items){
    if(o2 === it || o2.type === "rug" || CATALOG[o2.type].wall) continue;
    const g = footprint(o2), dx = Math.abs(o2.x - it.x) - (g.hx + f.hx), dz = Math.abs(o2.z - it.z) - (g.hz + f.hz);
    if(dx < 0.005 && dz < 0.005) continue;
    const gap = dx > 0 && dz > 0 ? Math.hypot(dx, dz) : Math.max(dx, dz);
    if(gap < 1.5 && (!best || gap < best.gap)) best = {o: o2, g, gap, dx, dz};
  }
  if(best){
    const {o: n, g, dx, dz} = best, sx = Math.sign(n.x - it.x) || 1, sz = Math.sign(n.z - it.z) || 1;
    let a, b;
    if(dz <= 0){ const zm = (Math.max(z0, n.z - g.hz) + Math.min(z1, n.z + g.hz))/2; a = [it.x + sx*f.hx, zm]; b = [n.x - sx*g.hx, zm]; }
    else if(dx <= 0){ const xm = (Math.max(x0, n.x - g.hx) + Math.min(x1, n.x + g.hx))/2; a = [xm, it.z + sz*f.hz]; b = [xm, n.z - sz*g.hz]; }
    else { a = [it.x + sx*f.hx, it.z + sz*f.hz]; b = [n.x - sx*g.hx, n.z - sz*g.hz]; }
    line(a, b, C.olive); label(rulerProject((a[0] + b[0])/2, (a[1] + b[1])/2), lenText(best.gap), C.olive);
  }
}
$("rulerbtn").onclick = () => { rulerOn = !rulerOn; $("rulerbtn").setAttribute("aria-pressed", String(rulerOn)); drawRuler(); };

/* ---------- Sharing ---------- */
// A link anyone can open to look at the room (it can't be changed), and pictures to send in a chat.
const shareUrl = () => currentRoom && state.share ? `${siteUrl()}?view=${currentRoom.id}&k=${state.share}` : "";
function renderShare(){
  const acct = session && session.kind === "account" && sb && authUser && currentRoom;
  const on = !!(acct && state.share);
  $("sharetext").textContent = !acct ? t("share.guest") : on ? t("share.onText") : t("share.offText");
  $("sharelinkrow").hidden = !on; $("shareurl").value = shareUrl();
  $("sharemake").hidden = !acct || on; $("sharestop").hidden = !on;
  $("sharesend").hidden = !on || !navigator.share;
  $("sharemsg").textContent = "";
}
function newShareKey(){
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789", a = new Uint32Array(24);
  crypto.getRandomValues(a); return [...a].map(n => abc[n % abc.length]).join("");
}
$("sharebtn").onclick = () => setPanel(panel === "share" ? null : "share");
$("sharemake").onclick = async () => {
  state.share = newShareKey(); clearTimeout(cloudTimer); cloudTimer = null;
  await writeRoom(); renderShare();
  $("sharemsg").textContent = t("share.made");
  $("shareurl").select();
};
$("sharestop").onclick = async () => {
  state.share = null; clearTimeout(cloudTimer); cloudTimer = null;
  await writeRoom(); renderShare();
  $("sharemsg").textContent = t("share.stopped");
};
$("sharecopy").onclick = async () => {
  try{ await navigator.clipboard.writeText(shareUrl()); }catch(e){ $("shareurl").select(); document.execCommand && document.execCommand("copy"); }
  $("sharemsg").textContent = t("share.copied");
};
$("sharesend").onclick = () => { navigator.share({title: currentRoom ? currentRoom.name : "Roomize", text: t("share.sendText"), url: shareUrl()}).catch(() => {}); };
// a picture: share it straight to an app on a phone, or download it
async function deliverPicture(canvas, name){
  const blob = await new Promise(r => canvas.toBlob(r, "image/png"));
  const file = new File([blob], name, {type: "image/png"});
  if(navigator.canShare && navigator.canShare({files: [file]})){ try{ await navigator.share({files: [file], title: name}); return; }catch(e){ if(e && e.name === "AbortError") return; } }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function pictureFrame(w, h){
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const x = cv.getContext("2d"), cs = getComputedStyle(document.documentElement);
  x.fillStyle = cs.getPropertyValue("--bg").trim(); x.fillRect(0, 0, w, h);
  return {cv, x, ink: cs.getPropertyValue("--ink").trim(), muted: cs.getPropertyValue("--muted").trim(), olive: cs.getPropertyValue("--olive").trim()};
}
function pictureCaption(f, top){
  const {x, cv, ink, muted, olive} = f, sub = subtotal(), u = cmMode() ? "cm" : "m";
  const name = (currentRoom && currentRoom.name) || state.name || t("rooms.first");
  x.fillStyle = ink; x.font = "700 44px Bricolage Grotesque, Nunito, sans-serif"; x.textBaseline = "top";
  x.fillText(name.slice(0, 40), 48, top);
  x.fillStyle = muted; x.font = "600 26px Nunito, sans-serif";
  x.fillText(`${t("kind." + roomKind())} · ${toShown(state.room.w)} × ${toShown(state.room.l)} ${u} · ${tn("share.pieces", state.items.length)} · ${won(sub)}`, 48, top + 58);
  x.fillStyle = olive; x.font = "700 24px Nunito, sans-serif"; x.textAlign = "right";
  x.fillText("Roomize", cv.width - 48, top + 8); x.textAlign = "left";
}
$("shot3d").onclick = () => {
  // draw one clean frame without the fit check boxes or the selection outline
  const fitWas = fitGroup.visible; fitGroup.visible = false;
  const sel = selectedId; selectedId = null; updateSelectionBox();
  renderer.render(scene, camera);
  const src = renderer.domElement, w = 1600, h = Math.round(1600*src.height/src.width) + 150;
  const f = pictureFrame(w, h); f.x.drawImage(src, 0, 150, w, h - 150);
  fitGroup.visible = fitWas; selectedId = sel; updateSelectionBox();
  pictureCaption(f, 34);
  deliverPicture(f.cv, "roomize-3d.png");
};
$("shotplan").onclick = () => {
  const S = 1200, plan = buildWalkMapBase(S), f = pictureFrame(S, S + 150);
  f.x.drawImage(plan, 0, 150); pictureCaption(f, 34);
  deliverPicture(f.cv, "roomize-plan.png");
};

// Someone opened a shared link: show the room to look at, with no login
async function openShared(){
  try{
    const r = await fetch(`/api/share?id=${encodeURIComponent(viewId)}&k=${encodeURIComponent(viewKey)}`);
    if(!r.ok) throw new Error(r.status);
    const j = await r.json();
    viewer = true; accountChecked = true;
    auth.hidden = true; document.body.classList.remove("locked");
    app.classList.add("viewer"); setPanel(null); fitGroup.visible = false;
    restore(JSON.stringify(j.room)); loaded = true; selectedId = null;
    buildRoom(); syncItems(); renderAll();
    const kind = t("kind." + roomKind()), u = cmMode() ? "cm" : "m";
    $("viewby").textContent = j.owner ? t("share.by", {name: j.owner}) : t("share.byAnon");
    $("viewname").textContent = j.name; $("roomnametext").textContent = j.name;
    $("viewmeta").textContent = `${kind} · ${toShown(state.room.w)} × ${toShown(state.room.l)} ${u} · ${won(subtotal())}`;
    $("viewsum").textContent = tn("share.pieces", state.items.length);
    const ul = $("viewitems"); ul.textContent = "";
    for(const it of state.items){
      const li = document.createElement("li"), a = document.createElement("span"), b = document.createElement("span");
      a.textContent = it.label || itemName(it.type); const f = footprint(it);
      b.textContent = it.owned ? t("mine.badge") : won(unitPrice(it.type, f.w, f.d));
      li.append(a, b); ul.append(li);
    }
    $("viewcta").href = siteUrl();
    $("viewcard").hidden = false;
    document.title = j.name + " · Roomize";
    setStatus("");
    revealRoom();
    return true;
  }catch(e){
    showPage("login");
    $("loginerr").textContent = t("share.gone");
    return false;
  }
}
$("homebtn").addEventListener("click", e => { if(viewer){ e.stopImmediatePropagation(); location.href = siteUrl(); } }, true);

// Copy the open room so its furniture can be tried in a different room size
$("trynew").onclick = async () => {
  if(!(session && session.kind === "account" && sb && authUser && currentRoom)) return;
  if(!roomRows.length) await loadRoomRows();
  if(roomRows.length >= MAX_ROOMS){ setStatus(t("rooms.full", {max: MAX_ROOMS}), true); return; }
  await flushCloud();
  const name = uniqueName(t("scan.newPlace", {name: currentRoom.name}), new Set(roomRows.map(x => x.name)));
  currentRoom = {id: crypto.randomUUID(), name}; rememberRoom(); state.share = null;
  await writeRoom();
  roomRows.unshift({id: currentRoom.id, name, data: JSON.parse(snapshot()), updated_at: new Date().toISOString()});
  setStatus(t("scan.newPlaceDone", {name}));
  $("rw").focus(); $("rw").select();
};

applySettings(false);
// a shared link skips the login page unless the room can't be opened
if(!(viewId && viewKey)) showPage(recoveryLink ? "login" : pageFromHash());
})();
