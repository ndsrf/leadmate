// Writes scripts/art/lessons/_kit/kit.svg: the shared cast and props of every Lesson illustration, as <symbol>s.
// The Dog is Migas from src/shell/ui/lessonArt.tsx (same proportions, coat and harness); the Person and props follow
// the app icon's flat paper-cut style. Colours come from src/shell/ui/tokens.json only.
// Run: node scripts/art/lessons/_kit/kit.mjs
//
// Conventions (see docs/content/lesson-guide.md):
// - side-view figures face right and stand on y = 0 with their origin under their middle; mirror with scale(-1 1)
// - the Dog's harness ring is at (14, -66); a walking Person's hand at (18, -82); with the Dog 200 to the right of
//   the Person, leash-u / leash-j / leash-taut join the two exactly (leash-still-* from person-still's hand at (16, -100))
// - a leash drawn by hand: the same path twice, stroke ink 8.5 then brand 4.5, round caps
// - top-down pieces (top-*) are seen from above, centred on their origin, for diagrams of positions
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const tokens = JSON.parse(readFileSync(join(here, '../../../../src/shell/ui/tokens.json'), 'utf8'));
const c = tokens.color;
const m = tokens.mascot;
const INK = c.ink;
const S = 2.5; // outline width

const symbols = [];
const sym = (id, body) => symbols.push(`  <symbol id="${id}" overflow="visible">\n    ${body.trim().replace(/\n\s*/g, '\n    ')}\n  </symbol>`);
/** A two-tone stroke: ink underneath, `fill` on top, like the app icon's leash. */
const duo = (d, fill, w = 5) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// -- the Dog, in parts, for two coats ----------------------------------------------------------------------------------

const dogShadow = `<ellipse cx="2" cy="1" rx="50" ry="5" fill="${INK}" opacity="0.14"/>`;
/** The four legs of coat `p`, each pair of hip angles as [first, second]. */
const dogLegs = (p, back, front) =>
  `<use href="#${p}-leg-back" transform="translate(-26 -28) rotate(${back[0]})"/><use href="#${p}-leg-back" transform="translate(22 -28) rotate(${back[1]})"/>` +
  `<use href="#${p}-leg" transform="translate(-18 -28) rotate(${front[0]})"/><use href="#${p}-leg" transform="translate(30 -28) rotate(${front[1]})"/>`;

function dogParts(p, coat, dark, light) {
  sym(`${p}-leg`, `<rect x="-6" y="0" width="12" height="28" rx="6" fill="${coat}" stroke="${INK}" stroke-width="${S}"/>`);
  sym(`${p}-leg-back`, `<rect x="-6" y="0" width="12" height="28" rx="6" fill="${dark}" stroke="${INK}" stroke-width="${S}"/>`);
  sym(`${p}-tail`, duo('M0 0C-14 -6 -16 -20 -6 -28', dark));
  sym(`${p}-tail-up`, duo('M0 0C-6 -10 -8 -22 -4 -32', dark));
  sym(`${p}-tail-down`, duo('M0 0C-12 4 -18 14 -18 24', dark));
  sym(`${p}-body`, `
    <rect x="-40" y="-20" width="80" height="40" rx="20" fill="${coat}" stroke="${INK}" stroke-width="${S}"/>
    <ellipse cx="-4" cy="12" rx="24" ry="4.5" fill="${light}"/>
    ${duo('M14 -20V19', c.brand, 4)}
    <circle cx="14" cy="-22" r="5" fill="${c.accent}" stroke="${INK}" stroke-width="2"/>`);
  sym(`${p}-head`, `
    <circle cx="0" cy="0" r="17" fill="${coat}" stroke="${INK}" stroke-width="${S}"/>
    <rect x="8" y="-2" width="26" height="17" rx="8.5" fill="${light}" stroke="${INK}" stroke-width="${S}"/>
    <ellipse cx="31" cy="3" rx="4" ry="3.5" fill="${INK}"/>
    <circle cx="5" cy="-4" r="2.8" fill="${INK}"/>
    <path d="M16 14q5 3 9 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    <path d="M-10 -12C-22 -12 -24 8 -16 14C-6 10 -4 -4 -6 -10z" fill="${dark}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/>`);
  // alert: ear up and forward, mouth closed and tight
  sym(`${p}-head-alert`, `
    <path d="M-8 -12L-2 -36L8 -13z" fill="${dark}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/>
    <circle cx="0" cy="0" r="17" fill="${coat}" stroke="${INK}" stroke-width="${S}"/>
    <rect x="8" y="-2" width="26" height="17" rx="8.5" fill="${light}" stroke="${INK}" stroke-width="${S}"/>
    <ellipse cx="31" cy="3" rx="4" ry="3.5" fill="${INK}"/>
    <circle cx="5" cy="-4" r="3.4" fill="${INK}"/>
    <path d="M16 13h9" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`);
  // calm: soft eye, open relaxed mouth
  sym(`${p}-head-calm`, `
    <circle cx="0" cy="0" r="17" fill="${coat}" stroke="${INK}" stroke-width="${S}"/>
    <rect x="8" y="-2" width="26" height="17" rx="8.5" fill="${light}" stroke="${INK}" stroke-width="${S}"/>
    <ellipse cx="31" cy="3" rx="4" ry="3.5" fill="${INK}"/>
    <path d="M2 -4q3 -3 6 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M15 13q6 6 12 0" fill="${c.coral}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M-10 -12C-22 -12 -24 8 -16 14C-6 10 -4 -4 -6 -10z" fill="${dark}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/>`);

  const shadow = dogShadow;
  const legs = (back, front) => dogLegs(p, back, front);
  const walkBody = (head, tail = 'tail') => `${legs([14, -14], [-12, 10])}<use href="#${p}-${tail}" transform="translate(-36 -56)"/><use href="#${p}-body" transform="translate(0 -44)"/>${head}`;

  sym(`${p}-walk`, `${shadow}${walkBody(`<use href="#${p}-head" transform="translate(46 -66)"/>`)}`);
  sym(`${p}-walk-calm`, `${shadow}${walkBody(`<use href="#${p}-head-calm" transform="translate(46 -66)"/>`, 'tail-down')}`);
  // standing square, weight forward, head and tail up: fixed on something ahead
  sym(`${p}-look`, `${shadow}${legs([4, 0], [0, -4])}<use href="#${p}-tail-up" transform="translate(-36 -56)"/><use href="#${p}-body" transform="translate(0 -44)"/><use href="#${p}-head-alert" transform="translate(48 -70)"/>`);
  // leaning into the harness: legs stretched, head forward
  sym(`${p}-pull`, `${shadow}${legs([34, 20], [-6, -30])}<use href="#${p}-tail-up" transform="translate(-36 -54)"/><use href="#${p}-body" transform="translate(0 -42) rotate(6)"/><use href="#${p}-head-alert" transform="translate(52 -60) rotate(10)"/>`);
  // walking but looking back and up at the Person
  sym(`${p}-checkin`, `${shadow}${walkBody(`<use href="#${p}-head-calm" transform="translate(40 -74) rotate(18) scale(-1 1)"/>`, 'tail-down')}`);
  // walking, head raised and turned up at a Person ahead of it: the Check-in seen from the front
  sym(`${p}-glance`, `${shadow}${walkBody(`<use href="#${p}-head-calm" transform="translate(46 -74) rotate(-26)"/>`, 'tail-down')}`);
  sym(`${p}-sniff`, `${shadow}${walkBody(`<use href="#${p}-head-calm" transform="translate(52 -34) rotate(38)"/>`, 'tail-down')}`);
  sym(`${p}-sit`, `
    ${shadow}
    <use href="#${p}-tail-down" transform="translate(-30 -10) rotate(70)"/>
    <ellipse cx="-16" cy="-16" rx="22" ry="16" fill="${dark}" stroke="${INK}" stroke-width="${S}"/>
    <use href="#${p}-leg" transform="translate(16 -46) scale(1 1.62)"/>
    <use href="#${p}-body" transform="translate(-2 -46) rotate(-42)"/>
    <use href="#${p}-leg" transform="translate(28 -46) scale(1 1.62)"/>
    <use href="#${p}-head-calm" transform="translate(30 -92)"/>`);
  sym(`${p}-down`, `
    ${shadow}
    <use href="#${p}-tail-down" transform="translate(-36 -14) rotate(60)"/>
    <rect x="20" y="-11" width="40" height="11" rx="5.5" fill="${dark}" stroke="${INK}" stroke-width="${S}"/>
    <use href="#${p}-body" transform="translate(0 -21)"/>
    <rect x="28" y="-11" width="40" height="11" rx="5.5" fill="${coat}" stroke="${INK}" stroke-width="${S}"/>
    <use href="#${p}-head-calm" transform="translate(48 -40)"/>`);
  // on the hind legs, front paws up
  sym(`${p}-jump`, `${shadow}<g transform="rotate(-32 -26 0)">${legs([10, -40], [-10, -50])}<use href="#${p}-tail-up" transform="translate(-36 -56)"/><use href="#${p}-body" transform="translate(0 -44)"/><use href="#${p}-head-alert" transform="translate(48 -66)"/></g>`);
}

dogParts('dog', m.coat, m.coatDark, m.coatLight);
dogParts('dog2', tokens.coat.grisAzulado, tokens.coat.negro, tokens.coat.blanco);

// -- the Person -------------------------------------------------------------------------------------------------------

const skin = tokens.coat.crema;
const hair = tokens.coat.negro;
const jacket = c.coral;
const trousers = c.inkMuted;
sym('person-leg', `<rect x="-7" y="0" width="14" height="80" rx="7" fill="${trousers}" stroke="${INK}" stroke-width="${S}"/><ellipse cx="4" cy="80" rx="11" ry="5" fill="${INK}"/>`);
sym('person-arm', `<rect x="-6.5" y="-4" width="13" height="52" rx="6.5" fill="${jacket}" stroke="${INK}" stroke-width="${S}"/><circle cx="0" cy="50" r="7" fill="${skin}" stroke="${INK}" stroke-width="${S}"/>`);
sym('person-forearm', `<rect x="-6.5" y="-4" width="13" height="30" rx="6.5" fill="${jacket}" stroke="${INK}" stroke-width="${S}"/><circle cx="0" cy="28" r="7" fill="${skin}" stroke="${INK}" stroke-width="${S}"/>`);
sym('person-top', `
  <rect x="-22" y="-66" width="44" height="70" rx="18" fill="${jacket}" stroke="${INK}" stroke-width="${S}"/>
  <circle cx="2" cy="-84" r="17" fill="${skin}" stroke="${INK}" stroke-width="${S}"/>
  <path d="M-15 -86C-16 -104 12 -108 18 -92C10 -96 -2 -94 -6 -86z" fill="${hair}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/>
  <circle cx="10" cy="-84" r="2.4" fill="${INK}"/>`);
// hand at (18, -82)
sym('person-stand', `
  <ellipse cx="0" cy="1" rx="30" ry="5" fill="${INK}" opacity="0.14"/>
  <use href="#person-leg" transform="translate(-7 -80)"/><use href="#person-leg" transform="translate(7 -80)"/>
  <use href="#person-top" transform="translate(0 -76)"/>
  <use href="#person-arm" transform="translate(4 -130) rotate(-14)"/>`);
sym('person-walk', `
  <ellipse cx="0" cy="1" rx="34" ry="5" fill="${INK}" opacity="0.14"/>
  <use href="#person-leg" transform="translate(-2 -80) rotate(16)"/><use href="#person-leg" transform="translate(2 -80) rotate(-16)"/>
  <use href="#person-top" transform="translate(0 -76)"/>
  <use href="#person-arm" transform="translate(4 -130) rotate(-14)"/>`);
// the Poste: feet planted, hand anchored at the belly (16, -100)
sym('person-still', `
  <ellipse cx="0" cy="1" rx="32" ry="5" fill="${INK}" opacity="0.14"/>
  <use href="#person-leg" transform="translate(-10 -80) rotate(4)"/><use href="#person-leg" transform="translate(10 -80) rotate(-4)"/>
  <use href="#person-top" transform="translate(0 -76)"/>
  <use href="#person-arm" transform="translate(2 -130) scale(1 0.5)"/>
  <use href="#person-forearm" transform="translate(4 -106) rotate(-74)"/>`);
// kneeling on one knee with a treat held out low at (50, -60)
const kneel = `
  <ellipse cx="-10" cy="1" rx="50" ry="5" fill="${INK}" opacity="0.14"/>
  <rect x="-66" y="-14" width="46" height="14" rx="7" fill="${trousers}" stroke="${INK}" stroke-width="${S}"/>
  <ellipse cx="-64" cy="-4" rx="7" ry="6" fill="${INK}"/>
  <rect x="-7" y="0" width="14" height="40" rx="7" fill="${trousers}" stroke="${INK}" stroke-width="${S}" transform="translate(-2 -38) rotate(32)"/>
  <rect x="26" y="-44" width="14" height="44" rx="7" fill="${trousers}" stroke="${INK}" stroke-width="${S}"/>
  <ellipse cx="38" cy="0" rx="11" ry="5" fill="${INK}"/>
  <rect x="-6" y="-48" width="46" height="14" rx="7" fill="${trousers}" stroke="${INK}" stroke-width="${S}"/>
  <use href="#person-top" transform="translate(-2 -40) rotate(14)"/>`;
sym('person-crouch', `
  ${kneel}
  <use href="#person-arm" transform="translate(8 -100) rotate(-42) scale(1 1.14)"/>
  <circle cx="53" cy="-62" r="6.5" fill="${c.accent}" stroke="${INK}" stroke-width="2"/>`);
// running: a jogger, in a different top so it reads as someone else
sym('person-run', `
  <ellipse cx="0" cy="1" rx="34" ry="5" fill="${INK}" opacity="0.14"/>
  <use href="#person-leg" transform="translate(-2 -78) rotate(34)"/><use href="#person-leg" transform="translate(2 -78) rotate(-30)"/>
  <rect x="-20" y="-142" width="40" height="70" rx="18" fill="${c.info}" stroke="${INK}" stroke-width="${S}" transform="rotate(10 0 -76)"/>
  <circle cx="14" cy="-160" r="16" fill="${skin}" stroke="${INK}" stroke-width="${S}"/>
  <path d="M0 -164C0 -180 26 -182 30 -166C22 -170 10 -168 6 -162z" fill="${hair}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/>
  <use href="#person-forearm" transform="translate(4 -126) rotate(-110)"/>`);

// walking on autopilot: the leash hand as in person-walk (18, -82), the other hand holding a phone up to the face
sym('person-phone', `
  <ellipse cx="0" cy="1" rx="34" ry="5" fill="${INK}" opacity="0.14"/>
  <use href="#person-leg" transform="translate(-2 -80) rotate(16)"/><use href="#person-leg" transform="translate(2 -80) rotate(-16)"/>
  <use href="#person-top" transform="translate(0 -76)"/>
  <use href="#person-arm" transform="translate(4 -130) rotate(-14)"/>
  <use href="#person-forearm" transform="translate(-2 -126) rotate(-137)"/>
  <rect x="18" y="-166" width="11" height="19" rx="3" fill="${INK}"/><rect x="20.5" y="-163" width="6" height="12" rx="1.5" fill="${c.sky}"/>`);
// stepping into a turn: the leash hand trails behind at (-22, -84); mirror it to walk back the way it came
sym('person-turn', `
  <ellipse cx="0" cy="1" rx="34" ry="5" fill="${INK}" opacity="0.14"/>
  <use href="#person-leg" transform="translate(-2 -80) rotate(10)"/><use href="#person-leg" transform="translate(2 -80) rotate(-20)"/>
  <use href="#person-top" transform="translate(0 -76)"/>
  <use href="#person-arm" transform="translate(-2 -130) rotate(24)"/>`);

// -- the leash between a Person at 0 and a Dog at +200 ----------------------------------------------------------------

const leash = (d) => duo(d, c.brand, 4.5) + `<circle cx="214" cy="-66" r="3.5" fill="${INK}"/>`;
sym('leash-u', leash('M18 -82C60 -4 170 -4 214 -66'));
sym('leash-j', leash('M18 -82C22 -30 120 -32 214 -66'));
sym('leash-taut', leash('M18 -82L214 -66'));
// from a Person in the Poste stance (person-still, hand at the belly) to a Dog at +200
sym('leash-still-u', leash('M16 -100C60 -10 170 -6 214 -66'));
sym('leash-still-taut', leash('M16 -100L214 -66'));

// -- props --------------------------------------------------------------------------------------------------------------

sym('treat', `<circle cx="0" cy="0" r="7" fill="${c.accent}" stroke="${INK}" stroke-width="2.5"/>`);
sym('food', `<path d="M-16 0C-16 -10 16 -12 18 -2C18 4 -16 6 -16 0z" fill="${c.coral}" stroke="${INK}" stroke-width="${S}"/><path d="M-6 -6l2 4M4 -7l1 4" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`);
sym('mat', `<rect x="-70" y="-10" width="140" height="12" rx="6" fill="${c.accentSoft}" stroke="${INK}" stroke-width="${S}"/><path d="M-50 -10v12M-25 -10v12M0 -10v12M25 -10v12M50 -10v12" stroke="${c.accent}" stroke-width="4"/>`);
sym('harness', `${duo('M-24 -6C-10 14 10 14 24 -6', c.brand, 6)}${duo('M-24 -6L24 -6', c.brand, 6)}<circle cx="0" cy="-10" r="6" fill="${c.accent}" stroke="${INK}" stroke-width="2"/>`);
// a door in its frame, 90 wide and 180 tall, standing on y = 0
sym('door', `<rect x="-52" y="-188" width="104" height="188" fill="${c.edge}" stroke="${INK}" stroke-width="${S}"/><rect x="-42" y="-178" width="84" height="178" rx="4" fill="${tokens.world.home.deep}" stroke="${INK}" stroke-width="${S}"/><rect x="-30" y="-162" width="60" height="60" rx="4" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="28" cy="-86" r="6" fill="${c.accent}" stroke="${INK}" stroke-width="2"/>`);
sym('doorbell', `<rect x="-9" y="-12" width="18" height="24" rx="5" fill="${c.surface}" stroke="${INK}" stroke-width="${S}"/><circle cx="0" cy="0" r="4.5" fill="${c.accent}" stroke="${INK}" stroke-width="2"/>`);
// a building's wall seen from the side, 200 wide and 220 tall, standing on y = 0
sym('wall', `<rect x="-100" y="-220" width="200" height="220" fill="${c.edge}" stroke="${INK}" stroke-width="${S}"/><path d="M-100 -180H100M-100 -140H100M-100 -100H100M-100 -60H100M-100 -20H100M-50 -220v40M50 -220v40M0 -180v40M-50 -140v40M50 -140v40M0 -100v40M-50 -60v40M50 -60v40M0 -20v20" stroke="${c.surfaceSunken}" stroke-width="3"/>`);
sym('car', `
  <ellipse cx="0" cy="1" rx="118" ry="6" fill="${INK}" opacity="0.14"/>
  <path d="M-112 -22C-112 -46 -96 -50 -70 -52L-46 -84C-40 -92 -30 -94 -18 -94H40C54 -94 62 -90 70 -80L90 -54C108 -52 116 -44 116 -24V-14H-112z" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/>
  <path d="M-36 -54L-20 -80H8V-54zM18 -54V-80H44C52 -80 56 -76 60 -70L72 -54z" fill="${c.sky}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/>
  <circle cx="-70" cy="-12" r="18" fill="${INK}"/><circle cx="-70" cy="-12" r="7" fill="${c.edge}"/>
  <circle cx="74" cy="-12" r="18" fill="${INK}"/><circle cx="74" cy="-12" r="7" fill="${c.edge}"/>`);
sym('scooter', `
  <circle cx="-34" cy="-10" r="10" fill="${INK}"/><circle cx="34" cy="-10" r="10" fill="${INK}"/>
  <rect x="-38" y="-24" width="62" height="9" rx="4.5" fill="${c.info}" stroke="${INK}" stroke-width="${S}"/>
  <path d="M30 -16L22 -96M12 -96H34" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`);
sym('bike', `
  <circle cx="-44" cy="-28" r="28" fill="none" stroke="${INK}" stroke-width="6"/><circle cx="44" cy="-28" r="28" fill="none" stroke="${INK}" stroke-width="6"/>
  <path d="M-44 -28L-12 -72H32L44 -28M-12 -72L4 -28L32 -72M-18 -82H-4M26 -84L32 -72" fill="none" stroke="${c.coral}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`);
sym('tree', `<rect x="-10" y="-90" width="20" height="90" rx="6" fill="${m.coatDark}" stroke="${INK}" stroke-width="${S}"/><circle cx="0" cy="-120" r="50" fill="${c.brand}" stroke="${INK}" stroke-width="${S}"/><circle cx="-26" cy="-102" r="26" fill="${c.brandDeep}" stroke="${INK}" stroke-width="${S}"/>`);
sym('bush', `<path d="M-50 0C-60 -30 -30 -46 -10 -36C0 -56 36 -50 40 -30C60 -30 64 -6 50 0z" fill="${c.brandDeep}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/>`);

// park props (World 6): a bench 150 wide, a pigeon facing right, a grass tuft, a lamp post; all stand on y = 0
sym('bench', `
  <ellipse cx="0" cy="1" rx="80" ry="5" fill="${INK}" opacity="0.14"/>
  <rect x="-62" y="-40" width="9" height="40" rx="3" fill="${c.inkMuted}" stroke="${INK}" stroke-width="2"/><rect x="53" y="-40" width="9" height="40" rx="3" fill="${c.inkMuted}" stroke="${INK}" stroke-width="2"/>
  <rect x="-75" y="-90" width="150" height="16" rx="6" fill="${tokens.coat.canela}" stroke="${INK}" stroke-width="${S}"/>
  <rect x="-75" y="-68" width="150" height="16" rx="6" fill="${tokens.coat.canela}" stroke="${INK}" stroke-width="${S}"/>
  <rect x="-80" y="-48" width="160" height="14" rx="6" fill="${tokens.coat.canela}" stroke="${INK}" stroke-width="${S}"/>
  <rect x="-62" y="-90" width="9" height="44" fill="${c.inkMuted}" stroke="${INK}" stroke-width="2"/><rect x="53" y="-90" width="9" height="44" fill="${c.inkMuted}" stroke="${INK}" stroke-width="2"/>`);
sym('pigeon', `
  <ellipse cx="0" cy="1" rx="16" ry="2.5" fill="${INK}" opacity="0.14"/>
  <path d="M-4 -6v6M4 -6v6" stroke="${c.coral}" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M-22 -18L-12 -14L-12 -8z" fill="${tokens.coat.negro}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-13" rx="14" ry="9" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="2"/>
  <path d="M-8 -16C-2 -20 6 -18 8 -12C2 -10 -4 -11 -8 -16z" fill="${tokens.coat.negro}"/>
  <circle cx="12" cy="-24" r="6.5" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="2"/>
  <path d="M18 -25l5 2l-5 1.5z" fill="${c.accent}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>
  <circle cx="13.5" cy="-25.5" r="1.4" fill="${INK}"/>`);
// the same pigeon pecking at the ground
sym('pigeon-peck', `
  <ellipse cx="0" cy="1" rx="16" ry="2.5" fill="${INK}" opacity="0.14"/>
  <path d="M-4 -6v6M4 -6v6" stroke="${c.coral}" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M-20 -24L-10 -16L-12 -12z" fill="${tokens.coat.negro}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-12" rx="14" ry="8.5" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="2" transform="rotate(16 0 -12)"/>
  <circle cx="15" cy="-6" r="6.5" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="2"/>
  <path d="M19 -2l3 5l-5 -1z" fill="${c.accent}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>
  <circle cx="17" cy="-8" r="1.4" fill="${INK}"/>`);
sym('tuft', `<path d="M-14 0Q-12 -12 -8 -16Q-6 -8 -4 0Q-2 -14 2 -20Q4 -8 4 0Q8 -10 14 -14Q10 -6 12 0z" fill="${c.brandDeep}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`);
sym('lamp', `<rect x="-5" y="-200" width="10" height="200" rx="4" fill="${c.inkMuted}" stroke="${INK}" stroke-width="${S}"/><rect x="-16" y="-226" width="32" height="30" rx="8" fill="${c.accentSoft}" stroke="${INK}" stroke-width="${S}"/><rect x="-12" y="-4" width="24" height="6" rx="3" fill="${INK}"/>`);
// a U-turn: an ink route that goes right and comes back left, arrowhead at the end (-6, -48)
sym('arrow-turn', `<path d="M0 0H34A24 24 0 0 0 34 -48H10" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M12 -61L-10 -48L12 -35z" fill="${INK}"/>`);

// -- signs: right / wrong, attention, motion, sniffing, sound, arrows ---------------------------------------------------

sym('badge-check', `<circle cx="0" cy="0" r="22" fill="${c.brand}" stroke="${INK}" stroke-width="3.5"/><path d="M-10 1l7 7l13 -15" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
sym('badge-cross', `<circle cx="0" cy="0" r="22" fill="${c.danger}" stroke="${INK}" stroke-width="3.5"/><path d="M-8 -8l16 16M8 -8l-16 16" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`);
// three short strokes fanning out to the right: "notices", "is fixed on"
sym('attention', `<path d="M0 -14l14 -10M4 0h18M0 14l14 10" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`);
// speed lines trailing to the left
sym('motion', `<path d="M0 -14h-30M-6 0h-40M0 14h-30" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`);
sym('sniff-lines', `<path d="M0 0q4 -10 0 -20M12 2q4 -10 0 -20M24 0q4 -10 0 -20" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`);
sym('sound', `<path d="M0 -14q10 14 0 28M12 -24q18 24 0 48" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`);
sym('heart', `<path d="M0 10C-18 -2 -16 -16 -7 -16C-3 -16 0 -12 0 -10C0 -12 3 -16 7 -16C16 -16 18 -2 0 10z" fill="${c.coral}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`);
sym('star', `<circle cx="0" cy="0" r="18" fill="${c.accent}" stroke="${INK}" stroke-width="3"/><path d="M0 -10l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1z" fill="${c.surface}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`);
sym('arrow', `${duo('M0 0H52', c.surface, 6)}<path d="M50 -14L72 0L50 14z" fill="${c.surface}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/>`);
sym('arrow-ink', `<path d="M0 0H54" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M50 -13L72 0L50 13z" fill="${INK}"/>`);
sym('pause', `<circle cx="0" cy="0" r="22" fill="${c.surface}" stroke="${INK}" stroke-width="3.5"/><rect x="-9" y="-10" width="6" height="20" rx="2" fill="${INK}"/><rect x="3" y="-10" width="6" height="20" rx="2" fill="${INK}"/>`);
// a clock face: "time passes", "wait"
sym('clock', `<circle cx="0" cy="0" r="22" fill="${c.surface}" stroke="${INK}" stroke-width="3.5"/><path d="M0 -12V0L9 6" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`);
// numbered pips 1-4 for sequences, without digits
for (let n = 1; n <= 4; n++) {
  const dots = Array.from({ length: n }, (_, i) => `<circle cx="${(i - (n - 1) / 2) * 9}" cy="0" r="3.2" fill="${INK}"/>`).join('');
  sym(`step-${n}`, `<circle cx="0" cy="0" r="20" fill="${c.accent}" stroke="${INK}" stroke-width="3"/>${dots}`);
}

// -- ground and sky -----------------------------------------------------------------------------------------------------

sym('backdrop', `<rect x="0" y="0" width="640" height="360" fill="${c.sky}"/><circle cx="560" cy="64" r="26" fill="${c.accent}" stroke="${INK}" stroke-width="3.5"/>`);
// the sky alone, for diagrams whose corners carry badges or arrows
sym('sky', `<rect x="0" y="0" width="640" height="360" fill="${c.sky}"/>`);
sym('backdrop-indoor', `<rect x="0" y="0" width="640" height="360" fill="${c.accentSoft}"/><rect x="0" y="292" width="640" height="68" fill="${c.edge}" stroke="${INK}" stroke-width="3"/>`);
sym('ground-grass', `<path d="M0 286C120 272 220 292 340 282S540 274 640 284V360H0z" fill="${c.brand}" stroke="${INK}" stroke-width="3.5"/><path d="M0 322C140 312 260 330 400 318S580 314 640 320V360H0z" fill="${c.brandDeep}" stroke="${INK}" stroke-width="3.5"/>`);
sym('ground-street', `<rect x="-4" y="288" width="648" height="40" fill="${c.surfaceSunken}" stroke="${INK}" stroke-width="3.5"/><path d="M80 288v40M200 288v40M320 288v40M440 288v40M560 288v40" stroke="${c.edge}" stroke-width="3"/><rect x="-4" y="328" width="648" height="36" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="3.5"/>`);

// a park: grass behind, a gravel path the cast walks on (stand them at y = 322), grass in front
sym('ground-park', `<path d="M0 270C120 258 240 276 360 266S560 258 640 268V360H0z" fill="${c.brand}" stroke="${INK}" stroke-width="3.5"/><path d="M-4 298C160 292 480 292 644 298V344C480 338 160 338 -4 344z" fill="${c.surfaceSunken}" stroke="${INK}" stroke-width="3.5"/><path d="M60 312h10M190 328h8M300 310h12M420 330h9M540 314h10M600 330h7" stroke="${c.edge}" stroke-width="4" stroke-linecap="round"/><path d="M0 344C160 338 480 338 640 344V360H0z" fill="${c.brandDeep}" stroke="${INK}" stroke-width="3.5"/>`);

// -- top-down pieces, for diagrams of positions ---------------------------------------------------------------------------

sym('top-ground', `<rect x="0" y="0" width="640" height="360" fill="${c.surfaceSunken}"/>`);
sym('top-dog', `<ellipse cx="-4" cy="0" rx="24" ry="13" fill="${m.coat}" stroke="${INK}" stroke-width="${S}"/><circle cx="24" cy="0" r="11" fill="${m.coat}" stroke="${INK}" stroke-width="${S}"/><ellipse cx="35" cy="0" rx="7" ry="5.5" fill="${m.coatLight}" stroke="${INK}" stroke-width="2"/><path d="M-26 0h-12" stroke="${m.coatDark}" stroke-width="5" stroke-linecap="round"/><circle cx="4" cy="-1" r="3.5" fill="${c.accent}" stroke="${INK}" stroke-width="1.5"/>`);
sym('top-dog2', `<ellipse cx="-4" cy="0" rx="24" ry="13" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="${S}"/><circle cx="24" cy="0" r="11" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="${S}"/><ellipse cx="35" cy="0" rx="7" ry="5.5" fill="${tokens.coat.blanco}" stroke="${INK}" stroke-width="2"/><path d="M-26 0h-12" stroke="${tokens.coat.negro}" stroke-width="5" stroke-linecap="round"/>`);
sym('top-person', `<ellipse cx="0" cy="0" rx="13" ry="22" fill="${jacket}" stroke="${INK}" stroke-width="${S}"/><circle cx="2" cy="0" r="11" fill="${hair}" stroke="${INK}" stroke-width="${S}"/>`);
sym('top-runner', `<ellipse cx="0" cy="0" rx="13" ry="22" fill="${c.info}" stroke="${INK}" stroke-width="${S}"/><circle cx="2" cy="0" r="11" fill="${hair}" stroke="${INK}" stroke-width="${S}"/>`);
sym('top-car', `<rect x="-60" y="-28" width="120" height="56" rx="16" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="${S}"/><rect x="-26" y="-22" width="52" height="44" rx="8" fill="${c.sky}" stroke="${INK}" stroke-width="${S}"/>`);
sym('top-scooter', `<rect x="-26" y="-6" width="52" height="12" rx="6" fill="${c.info}" stroke="${INK}" stroke-width="${S}"/><path d="M22 -16v32" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="-2" cy="0" r="10" fill="${hair}" stroke="${INK}" stroke-width="${S}"/>`);
sym('top-bike', `<path d="M-34 0H34" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M22 -16v32" stroke="${c.coral}" stroke-width="5" stroke-linecap="round"/><circle cx="-2" cy="0" r="10" fill="${hair}" stroke="${INK}" stroke-width="${S}"/>`);
sym('top-tree', `<circle cx="0" cy="0" r="30" fill="${c.brand}" stroke="${INK}" stroke-width="${S}"/><circle cx="-8" cy="-6" r="14" fill="${c.brandDeep}"/>`);
// park grass seen from above, and the Dog seen from above with its head turned back over its left shoulder (100 degrees)
sym('top-grass', `<rect x="0" y="0" width="640" height="360" fill="${tokens.world.park.ground}"/>`);
sym('top-dog-look', `<ellipse cx="-4" cy="0" rx="24" ry="13" fill="${m.coat}" stroke="${INK}" stroke-width="${S}"/><path d="M-26 0h-12" stroke="${m.coatDark}" stroke-width="5" stroke-linecap="round"/><circle cx="4" cy="-1" r="3.5" fill="${c.accent}" stroke="${INK}" stroke-width="1.5"/><g transform="rotate(-100 14 0)"><circle cx="24" cy="0" r="11" fill="${m.coat}" stroke="${INK}" stroke-width="${S}"/><ellipse cx="35" cy="0" rx="7" ry="5.5" fill="${m.coatLight}" stroke="${INK}" stroke-width="2"/></g>`);
// a line of sight: dashed ink with an eye-end dot
sym('sight', `<path d="M0 0H120" fill="none" stroke="${INK}" stroke-width="3.5" stroke-dasharray="10 8" stroke-linecap="round"/>`);
// the 3 m reach of the long leash around a Person: a 120-radius ring
sym('reach', `<circle cx="0" cy="0" r="120" fill="${c.surface}" fill-opacity="0.7" stroke="${INK}" stroke-width="3" stroke-dasharray="12 9"/>`);

// -- World 7 terrace kit (canvas board "Mundo 7 — Kit de terraza"): furniture, the seated Person, the waiter, Dog poses and top-down pieces --
// side-view pieces stand on y = 0 facing +x; top-* pieces are seen from above, centred on their origin

// Mesa de bistró
sym('cafe-table', `
  <ellipse cx="0" cy="1" rx="40" ry="5" fill="${INK}" opacity="0.14"/>
  <path d="M-28 0Q0 -16 28 0z" fill="${c.inkMuted}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="-5" y="-98" width="10" height="94" rx="3" fill="${c.inkMuted}" stroke="${INK}" stroke-width="2.5"/>
  <rect x="-58" y="-108" width="116" height="12" rx="6" fill="${c.surface}" stroke="${INK}" stroke-width="2.5"/>`);
// Silla de terraza
sym('cafe-chair', `
  <ellipse cx="0" cy="1" rx="30" ry="4" fill="${INK}" opacity="0.14"/>
  <path d="M-20 0L-16 -60M20 0L16 -60M-28 -60L-30 -124" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
  <path d="M-20 0L-16 -60M20 0L16 -60M-28 -60L-30 -124" fill="none" stroke="${c.inkMuted}" stroke-width="4" stroke-linecap="round"/>
  <rect x="-38" y="-126" width="14" height="44" rx="6" fill="${c.brand}" stroke="${INK}" stroke-width="2.5"/>
  <rect x="-30" y="-66" width="56" height="10" rx="5" fill="${c.brand}" stroke="${INK}" stroke-width="2.5"/>`);
// Sombrilla
sym('cafe-parasol', `
  <ellipse cx="0" cy="1" rx="26" ry="4" fill="${INK}" opacity="0.14"/>
  <rect x="-18" y="-8" width="36" height="9" rx="4" fill="${c.inkMuted}" stroke="${INK}" stroke-width="2.5"/>
  <rect x="-3.5" y="-246" width="7" height="240" rx="3" fill="${c.surface}" stroke="${INK}" stroke-width="2.5"/>
  <path d="M-112 -214Q0 -296 112 -214z" fill="${c.coral}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M-56 -238L-34 -214H-78zM56 -238L78 -214H34zM0 -254L22 -214H-22z" fill="${c.surface}"/>
  <path d="M-112 -214Q-98 -200 -84 -214Q-70 -200 -56 -214Q-42 -200 -28 -214Q-14 -200 0 -214Q14 -200 28 -214Q42 -200 56 -214Q70 -200 84 -214Q98 -200 112 -214" fill="${c.coral}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`);
// Jardinera (barrera)
sym('cafe-planter', `
  <ellipse cx="0" cy="1" rx="46" ry="4" fill="${INK}" opacity="0.14"/>
  <path d="M-36 -30C-44 -64 -10 -70 0 -52C12 -74 46 -62 36 -30z" fill="${c.brand}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M-14 -40C-14 -54 6 -56 8 -44" fill="none" stroke="${c.brandDeep}" stroke-width="5" stroke-linecap="round"/>
  <rect x="-42" y="-34" width="84" height="34" rx="5" fill="${tokens.world.home.deep}" stroke="${INK}" stroke-width="2.5"/>
  <path d="M-42 -24H42" stroke="${tokens.coat.canela}" stroke-width="4"/>`);
// Taza con plato
sym('cafe-cup', `
  <ellipse cx="0" cy="-1" rx="13" ry="3.5" fill="${c.surface}" stroke="${INK}" stroke-width="2"/>
  <path d="M8 -12q8 0 7 5q-1 4 -8 3" fill="none" stroke="${INK}" stroke-width="2.2"/>
  <path d="M-8 -15H8V-9Q8 -3 0 -3Q-8 -3 -8 -9z" fill="${c.surface}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-15" rx="8" ry="2" fill="${tokens.coat.chocolate}" stroke="${INK}" stroke-width="1.5"/>`);
// Plato con comida
sym('cafe-plate', `
  <ellipse cx="0" cy="-2" rx="20" ry="4" fill="${c.surface}" stroke="${INK}" stroke-width="2"/>
  <path d="M-12 -4C-12 -14 12 -14 12 -4z" fill="${c.accent}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`);
// Guía sentada, mano en la mesa
sym('person-seated', `
  <rect x="30" y="-64" width="14" height="64" rx="7" fill="${c.inkMuted}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="42" cy="0" rx="11" ry="5" fill="${INK}"/>
  <rect x="-10" y="-76" width="56" height="16" rx="8" fill="${c.inkMuted}" stroke="${INK}" stroke-width="2.5"/>
  <g transform="translate(-4 -68) translate(0 0)"><rect x="-22" y="-66" width="44" height="70" rx="18" fill="${c.coral}" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="2" cy="-84" r="17" fill="${tokens.coat.crema}" stroke="${INK}" stroke-width="2.5"/>
  <path d="M-15 -86C-16 -104 12 -108 18 -92C10 -96 -2 -94 -6 -86z" fill="${tokens.coat.negro}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="10" cy="-84" r="2.4" fill="${INK}"/></g>
  <g transform="translate(0 -124) rotate(-78) translate(0 0)"><rect x="-6.5" y="-4" width="13" height="52" rx="6.5" fill="${c.coral}" stroke="${INK}" stroke-width="2.5"/><circle cx="0" cy="50" r="7" fill="${tokens.coat.crema}" stroke="${INK}" stroke-width="2.5"/></g>`);
// Deja caer un premio
sym('person-seated-drop', `
  <rect x="30" y="-64" width="14" height="64" rx="7" fill="${c.inkMuted}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="42" cy="0" rx="11" ry="5" fill="${INK}"/>
  <rect x="-10" y="-76" width="56" height="16" rx="8" fill="${c.inkMuted}" stroke="${INK}" stroke-width="2.5"/>
  <g transform="rotate(14 0 -70)"><g transform="translate(-4 -68) translate(0 0)"><rect x="-22" y="-66" width="44" height="70" rx="18" fill="${c.coral}" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="2" cy="-84" r="17" fill="${tokens.coat.crema}" stroke="${INK}" stroke-width="2.5"/>
  <path d="M-15 -86C-16 -104 12 -108 18 -92C10 -96 -2 -94 -6 -86z" fill="${tokens.coat.negro}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="10" cy="-84" r="2.4" fill="${INK}"/></g></g>
  <g transform="translate(18 -118) rotate(-40) translate(0 0)"><rect x="-6.5" y="-4" width="13" height="52" rx="6.5" fill="${c.coral}" stroke="${INK}" stroke-width="2.5"/><circle cx="0" cy="50" r="7" fill="${tokens.coat.crema}" stroke="${INK}" stroke-width="2.5"/></g>`);
// Da comida desde la mesa (error)
sym('person-seated-feed', `
  <rect x="30" y="-64" width="14" height="64" rx="7" fill="${c.inkMuted}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="42" cy="0" rx="11" ry="5" fill="${INK}"/>
  <rect x="-10" y="-76" width="56" height="16" rx="8" fill="${c.inkMuted}" stroke="${INK}" stroke-width="2.5"/>
  <g transform="translate(-4 -68) translate(0 0)"><rect x="-22" y="-66" width="44" height="70" rx="18" fill="${c.coral}" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="2" cy="-84" r="17" fill="${tokens.coat.crema}" stroke="${INK}" stroke-width="2.5"/>
  <path d="M-15 -86C-16 -104 12 -108 18 -92C10 -96 -2 -94 -6 -86z" fill="${tokens.coat.negro}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="10" cy="-84" r="2.4" fill="${INK}"/></g>
  <g transform="translate(0 -124) rotate(-96) translate(0 0)"><rect x="-6.5" y="-4" width="13" height="52" rx="6.5" fill="${c.coral}" stroke="${INK}" stroke-width="2.5"/><circle cx="0" cy="50" r="7" fill="${tokens.coat.crema}" stroke="${INK}" stroke-width="2.5"/></g>
  <g transform="translate(56 -126) scale(0.6) translate(0 0)"><path d="M-16 0C-16 -10 16 -12 18 -2C18 4 -16 6 -16 0z" fill="${c.coral}" stroke="${INK}" stroke-width="2.5"/><path d="M-6 -6l2 4M4 -7l1 4" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g>`);
// Camarero con bandeja
sym('waiter', `
  <ellipse cx="0" cy="1" rx="34" ry="5" fill="${INK}" opacity="0.14"/>
  <g transform="translate(-2 -80) rotate(16)"><rect x="-7" y="0" width="14" height="80" rx="7" fill="${tokens.coat.negro}" stroke="${INK}" stroke-width="2.5"/><ellipse cx="4" cy="80" rx="11" ry="5" fill="${INK}"/></g>
  <g transform="translate(2 -80) rotate(-16)"><rect x="-7" y="0" width="14" height="80" rx="7" fill="${tokens.coat.negro}" stroke="${INK}" stroke-width="2.5"/><ellipse cx="4" cy="80" rx="11" ry="5" fill="${INK}"/></g>
  <g transform="translate(-4 -126) rotate(22)"><rect x="-6.5" y="-4" width="13" height="50" rx="6.5" fill="${tokens.coat.blanco}" stroke="${INK}" stroke-width="2.5"/><circle cx="0" cy="48" r="7" fill="${tokens.coat.crema}" stroke="${INK}" stroke-width="2.5"/></g>
  <g transform="translate(0 -76)">
  <rect x="-22" y="-66" width="44" height="70" rx="18" fill="${tokens.coat.blanco}" stroke="${INK}" stroke-width="2.5"/>
  <path d="M-20 -30H20V-8Q20 4 0 4Q-20 4 -20 -8z" fill="${tokens.coat.negro}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M-4 -64L2 -56L8 -64" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="2" cy="-84" r="17" fill="${tokens.coat.atigrado}" stroke="${INK}" stroke-width="2.5"/>
  <path d="M-15 -88C-14 -106 14 -108 18 -92C8 -98 -4 -96 -8 -86z" fill="${INK}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="10" cy="-84" r="2.4" fill="${INK}"/>
  </g>
  <g transform="translate(6 -130) rotate(-160)"><rect x="-6.5" y="-4" width="13" height="50" rx="6.5" fill="${tokens.coat.blanco}" stroke="${INK}" stroke-width="2.5"/><circle cx="0" cy="48" r="7" fill="${tokens.coat.atigrado}" stroke="${INK}" stroke-width="2.5"/></g>
  <ellipse cx="26" cy="-182" rx="32" ry="5" fill="${c.edge}" stroke="${INK}" stroke-width="2.5"/>
  <g transform="translate(12 -186) scale(0.9) translate(0 0)"><ellipse cx="0" cy="-1" rx="13" ry="3.5" fill="${c.surface}" stroke="${INK}" stroke-width="2"/>
  <path d="M8 -12q8 0 7 5q-1 4 -8 3" fill="none" stroke="${INK}" stroke-width="2.2"/>
  <path d="M-8 -15H8V-9Q8 -3 0 -3Q-8 -3 -8 -9z" fill="${c.surface}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-15" rx="8" ry="2" fill="${tokens.coat.chocolate}" stroke="${INK}" stroke-width="1.5"/></g>
  <g transform="translate(40 -186) scale(0.9) translate(0 0)"><ellipse cx="0" cy="-1" rx="13" ry="3.5" fill="${c.surface}" stroke="${INK}" stroke-width="2"/>
  <path d="M8 -12q8 0 7 5q-1 4 -8 3" fill="none" stroke="${INK}" stroke-width="2.2"/>
  <path d="M-8 -15H8V-9Q8 -3 0 -3Q-8 -3 -8 -9z" fill="${c.surface}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-15" rx="8" ry="2" fill="${tokens.coat.chocolate}" stroke="${INK}" stroke-width="1.5"/></g>`);
// Camarero tropieza (error)
sym('waiter-trip', `
  <ellipse cx="0" cy="1" rx="34" ry="5" fill="${INK}" opacity="0.14"/>
  <g transform="rotate(14 0 0)">
  <g transform="translate(-2 -80) rotate(30)"><rect x="-7" y="0" width="14" height="80" rx="7" fill="${tokens.coat.negro}" stroke="${INK}" stroke-width="2.5"/><ellipse cx="4" cy="80" rx="11" ry="5" fill="${INK}"/></g>
  <g transform="translate(2 -80) rotate(-6)"><rect x="-7" y="0" width="14" height="80" rx="7" fill="${tokens.coat.negro}" stroke="${INK}" stroke-width="2.5"/><ellipse cx="4" cy="80" rx="11" ry="5" fill="${INK}"/></g>
  <g transform="translate(0 -76)">
  <rect x="-22" y="-66" width="44" height="70" rx="18" fill="${tokens.coat.blanco}" stroke="${INK}" stroke-width="2.5"/>
  <path d="M-20 -30H20V-8Q20 4 0 4Q-20 4 -20 -8z" fill="${tokens.coat.negro}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="2" cy="-84" r="17" fill="${tokens.coat.atigrado}" stroke="${INK}" stroke-width="2.5"/>
  <path d="M-15 -88C-14 -106 14 -108 18 -92C8 -98 -4 -96 -8 -86z" fill="${INK}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="10" cy="-86" r="3.4" fill="${INK}"/>
  <ellipse cx="14" cy="-74" rx="3" ry="4" fill="${INK}"/>
  </g>
  <g transform="translate(6 -130) rotate(-120)"><rect x="-6.5" y="-4" width="13" height="50" rx="6.5" fill="${tokens.coat.blanco}" stroke="${INK}" stroke-width="2.5"/><circle cx="0" cy="48" r="7" fill="${tokens.coat.atigrado}" stroke="${INK}" stroke-width="2.5"/></g>
  <g transform="translate(-4 -126) rotate(-150)"><rect x="-6.5" y="-4" width="13" height="50" rx="6.5" fill="${tokens.coat.blanco}" stroke="${INK}" stroke-width="2.5"/><circle cx="0" cy="48" r="7" fill="${tokens.coat.atigrado}" stroke="${INK}" stroke-width="2.5"/></g>
  </g>
  <g transform="translate(70 -170) rotate(-24)"><ellipse cx="0" cy="0" rx="32" ry="5" fill="${c.edge}" stroke="${INK}" stroke-width="2.5"/></g>
  <g transform="translate(84 -214) rotate(40) scale(0.9) translate(0 0)"><ellipse cx="0" cy="-1" rx="13" ry="3.5" fill="${c.surface}" stroke="${INK}" stroke-width="2"/>
  <path d="M8 -12q8 0 7 5q-1 4 -8 3" fill="none" stroke="${INK}" stroke-width="2.2"/>
  <path d="M-8 -15H8V-9Q8 -3 0 -3Q-8 -3 -8 -9z" fill="${c.surface}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-15" rx="8" ry="2" fill="${tokens.coat.chocolate}" stroke="${INK}" stroke-width="1.5"/></g>
  <g transform="translate(112 -192) rotate(80) scale(0.9) translate(0 0)"><ellipse cx="0" cy="-1" rx="13" ry="3.5" fill="${c.surface}" stroke="${INK}" stroke-width="2"/>
  <path d="M8 -12q8 0 7 5q-1 4 -8 3" fill="none" stroke="${INK}" stroke-width="2.2"/>
  <path d="M-8 -15H8V-9Q8 -3 0 -3Q-8 -3 -8 -9z" fill="${c.surface}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="0" cy="-15" rx="8" ry="2" fill="${tokens.coat.chocolate}" stroke="${INK}" stroke-width="1.5"/></g>`);
// Mordedor
sym('chew', `
  <rect x="-16" y="-6" width="32" height="10" rx="5" fill="${tokens.coat.canela}" stroke="${INK}" stroke-width="2"/>
  <circle cx="-16" cy="-6" r="5" fill="${tokens.coat.canela}" stroke="${INK}" stroke-width="2"/><circle cx="-16" cy="4" r="5" fill="${tokens.coat.canela}" stroke="${INK}" stroke-width="2"/>
  <circle cx="16" cy="-6" r="5" fill="${tokens.coat.canela}" stroke="${INK}" stroke-width="2"/><circle cx="16" cy="4" r="5" fill="${tokens.coat.canela}" stroke="${INK}" stroke-width="2"/>`);
// Sentado, en alerta
sym('dog-sit-alert', `
  <ellipse cx="2" cy="1" rx="50" ry="5" fill="${INK}" opacity="0.14"/>
  <g transform="translate(-30 -10) rotate(70) translate(0 0)"><path d="M0 0C-12 4 -18 14 -18 24" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0C-12 4 -18 14 -18 24" fill="none" stroke="${m.coatDark}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
  <ellipse cx="-16" cy="-16" rx="22" ry="16" fill="${m.coatDark}" stroke="${INK}" stroke-width="2.5"/>
  <g transform="translate(16 -46) scale(1 1.62) translate(0 0)"><rect x="-6" y="0" width="12" height="28" rx="6" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/></g>
  <g transform="translate(-2 -46) rotate(-42) translate(0 0)"><rect x="-40" y="-20" width="80" height="40" rx="20" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="-4" cy="12" rx="24" ry="4.5" fill="${m.coatLight}"/>
  <path d="M14 -20V19" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 -20V19" fill="none" stroke="${c.brand}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="14" cy="-22" r="5" fill="${c.accent}" stroke="${INK}" stroke-width="2"/></g>
  <g transform="translate(28 -46) scale(1 1.62) translate(0 0)"><rect x="-6" y="0" width="12" height="28" rx="6" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/></g>
  <g transform="translate(30 -92) translate(0 0)"><path d="M-8 -12L-2 -36L8 -13z" fill="${m.coatDark}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="0" cy="0" r="17" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <rect x="8" y="-2" width="26" height="17" rx="8.5" fill="${m.coatLight}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="31" cy="3" rx="4" ry="3.5" fill="${INK}"/>
  <circle cx="5" cy="-4" r="3.4" fill="${INK}"/>
  <path d="M16 13h9" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g>`);
// Tumbado, cabeza arriba
sym('dog-down-alert', `
  <ellipse cx="2" cy="1" rx="50" ry="5" fill="${INK}" opacity="0.14"/>
  <g transform="translate(-36 -14) rotate(60) translate(0 0)"><path d="M0 0C-12 4 -18 14 -18 24" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0C-12 4 -18 14 -18 24" fill="none" stroke="${m.coatDark}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
  <rect x="20" y="-11" width="40" height="11" rx="5.5" fill="${m.coatDark}" stroke="${INK}" stroke-width="2.5"/>
  <g transform="translate(0 -21) translate(0 0)"><rect x="-40" y="-20" width="80" height="40" rx="20" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="-4" cy="12" rx="24" ry="4.5" fill="${m.coatLight}"/>
  <path d="M14 -20V19" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 -20V19" fill="none" stroke="${c.brand}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="14" cy="-22" r="5" fill="${c.accent}" stroke="${INK}" stroke-width="2"/></g>
  <rect x="28" y="-11" width="40" height="11" rx="5.5" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <g transform="translate(46 -48) translate(0 0)"><path d="M-8 -12L-2 -36L8 -13z" fill="${m.coatDark}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="0" cy="0" r="17" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <rect x="8" y="-2" width="26" height="17" rx="8.5" fill="${m.coatLight}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="31" cy="3" rx="4" ry="3.5" fill="${INK}"/>
  <circle cx="5" cy="-4" r="3.4" fill="${INK}"/>
  <path d="M16 13h9" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g>`);
// Tumbado, te mira (check-in)
sym('dog-down-back', `
  <ellipse cx="2" cy="1" rx="50" ry="5" fill="${INK}" opacity="0.14"/>
  <g transform="translate(-36 -14) rotate(60) translate(0 0)"><path d="M0 0C-12 4 -18 14 -18 24" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0C-12 4 -18 14 -18 24" fill="none" stroke="${m.coatDark}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
  <rect x="20" y="-11" width="40" height="11" rx="5.5" fill="${m.coatDark}" stroke="${INK}" stroke-width="2.5"/>
  <g transform="translate(0 -21) translate(0 0)"><rect x="-40" y="-20" width="80" height="40" rx="20" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="-4" cy="12" rx="24" ry="4.5" fill="${m.coatLight}"/>
  <path d="M14 -20V19" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 -20V19" fill="none" stroke="${c.brand}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="14" cy="-22" r="5" fill="${c.accent}" stroke="${INK}" stroke-width="2"/></g>
  <rect x="28" y="-11" width="40" height="11" rx="5.5" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <g transform="translate(30 -48) scale(-1 1) translate(0 0)"><circle cx="0" cy="0" r="17" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <rect x="8" y="-2" width="26" height="17" rx="8.5" fill="${m.coatLight}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="31" cy="3" rx="4" ry="3.5" fill="${INK}"/>
  <path d="M2 -4q3 -3 6 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M15 13q6 6 12 0" fill="${c.coral}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M-10 -12C-22 -12 -24 8 -16 14C-6 10 -4 -4 -6 -10z" fill="${m.coatDark}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/></g>`);
// Tumbado, cabeza apoyada
sym('dog-rest', `
  <ellipse cx="2" cy="1" rx="50" ry="5" fill="${INK}" opacity="0.14"/>
  <g transform="translate(-36 -10) rotate(80) translate(0 0)"><path d="M0 0C-12 4 -18 14 -18 24" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0C-12 4 -18 14 -18 24" fill="none" stroke="${m.coatDark}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
  <rect x="20" y="-11" width="40" height="11" rx="5.5" fill="${m.coatDark}" stroke="${INK}" stroke-width="2.5"/>
  <g transform="translate(0 -20) rotate(4) translate(0 0)"><rect x="-40" y="-20" width="80" height="40" rx="20" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="-4" cy="12" rx="24" ry="4.5" fill="${m.coatLight}"/>
  <path d="M14 -20V19" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 -20V19" fill="none" stroke="${c.brand}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="14" cy="-22" r="5" fill="${c.accent}" stroke="${INK}" stroke-width="2"/></g>
  <rect x="28" y="-11" width="44" height="11" rx="5.5" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <g transform="translate(56 -26) rotate(16) translate(0 0)"><circle cx="0" cy="0" r="17" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <rect x="8" y="-2" width="26" height="17" rx="8.5" fill="${m.coatLight}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="31" cy="3" rx="4" ry="3.5" fill="${INK}"/>
  <path d="M2 -4q3 -3 6 0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M15 13q6 6 12 0" fill="${c.coral}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M-10 -12C-22 -12 -24 8 -16 14C-6 10 -4 -4 -6 -10z" fill="${m.coatDark}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/></g>`);
// Pide con las patas (error)
sym('dog-beg', `
  <ellipse cx="2" cy="1" rx="50" ry="5" fill="${INK}" opacity="0.14"/>
  <g transform="rotate(-38 -26 0)">
  <g transform="translate(-26 -28) rotate(6) translate(0 0)"><rect x="-6" y="0" width="12" height="28" rx="6" fill="${m.coatDark}" stroke="${INK}" stroke-width="2.5"/></g><g transform="translate(22 -28) rotate(-60) translate(0 0)"><rect x="-6" y="0" width="12" height="28" rx="6" fill="${m.coatDark}" stroke="${INK}" stroke-width="2.5"/></g>
  <g transform="translate(-18 -28) rotate(-6) translate(0 0)"><rect x="-6" y="0" width="12" height="28" rx="6" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/></g><g transform="translate(30 -28) rotate(-70) translate(0 0)"><rect x="-6" y="0" width="12" height="28" rx="6" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/></g>
  <g transform="translate(-36 -56) translate(0 0)"><path d="M0 0C-6 -10 -8 -22 -4 -32" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0C-6 -10 -8 -22 -4 -32" fill="none" stroke="${m.coatDark}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g transform="translate(0 -44) translate(0 0)"><rect x="-40" y="-20" width="80" height="40" rx="20" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="-4" cy="12" rx="24" ry="4.5" fill="${m.coatLight}"/>
  <path d="M14 -20V19" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 -20V19" fill="none" stroke="${c.brand}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="14" cy="-22" r="5" fill="${c.accent}" stroke="${INK}" stroke-width="2"/></g>
  <g transform="translate(46 -70) rotate(20) translate(0 0)"><path d="M-8 -12L-2 -36L8 -13z" fill="${m.coatDark}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="0" cy="0" r="17" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <rect x="8" y="-2" width="26" height="17" rx="8.5" fill="${m.coatLight}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="31" cy="3" rx="4" ry="3.5" fill="${INK}"/>
  <circle cx="5" cy="-4" r="3.4" fill="${INK}"/>
  <path d="M16 13h9" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g>
  </g>`);
// Premio cayendo
sym('treat-drop', `
  <path d="M0 -34v8M0 -20v6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  <circle cx="0" cy="0" r="6" fill="${c.accent}" stroke="${INK}" stroke-width="2.5"/>`);
// Mesa
sym('top-cafe-table', `
  <circle cx="0" cy="0" r="30" fill="${c.surface}" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="-8" cy="-6" r="7" fill="${c.surface}" stroke="${INK}" stroke-width="2"/><circle cx="-8" cy="-6" r="3.5" fill="${tokens.coat.chocolate}"/>
  <circle cx="10" cy="8" r="7" fill="${c.surface}" stroke="${INK}" stroke-width="2"/><circle cx="10" cy="8" r="3.5" fill="${tokens.coat.chocolate}"/>`);
// Silla
sym('top-cafe-chair', `
  <rect x="-15" y="-15" width="30" height="30" rx="6" fill="${c.brand}" stroke="${INK}" stroke-width="2.5"/>
  <rect x="-21" y="-15" width="8" height="30" rx="3" fill="${c.brandDeep}" stroke="${INK}" stroke-width="2"/>`);
// Camarero
sym('top-waiter', `
  <ellipse cx="0" cy="0" rx="13" ry="22" fill="${tokens.coat.blanco}" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="2" cy="0" r="11" fill="${INK}" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="12" cy="-24" r="14" fill="${c.edge}" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="8" cy="-26" r="4" fill="${c.surface}" stroke="${INK}" stroke-width="1.5"/><circle cx="17" cy="-20" r="4" fill="${c.surface}" stroke="${INK}" stroke-width="1.5"/>`);
// Manta
sym('top-mat', `
  <rect x="-38" y="-22" width="76" height="44" rx="8" fill="${c.accentSoft}" stroke="${INK}" stroke-width="2.5"/>
  <path d="M-20 -22v44M0 -22v44M20 -22v44" stroke="${c.accent}" stroke-width="4"/>`);
// Perro tumbado
sym('top-dog-down', `
  <path d="M-20 -4C-30 10 -12 20 6 16" fill="none" stroke="${m.coatDark}" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="-2" cy="0" rx="22" ry="14" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="20" cy="-4" r="11" fill="${m.coat}" stroke="${INK}" stroke-width="2.5"/>
  <ellipse cx="30" cy="-4" rx="6" ry="5" fill="${m.coatLight}" stroke="${INK}" stroke-width="2"/>
  <circle cx="6" cy="-2" r="3.5" fill="${c.accent}" stroke="${INK}" stroke-width="1.5"/>`);
// Jardinera
sym('top-planter', `
  <rect x="-40" y="-14" width="80" height="28" rx="5" fill="${tokens.world.home.deep}" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="-22" cy="0" r="11" fill="${c.brand}" stroke="${INK}" stroke-width="2"/><circle cx="0" cy="-1" r="12" fill="${c.brandDeep}" stroke="${INK}" stroke-width="2"/><circle cx="22" cy="0" r="11" fill="${c.brand}" stroke="${INK}" stroke-width="2"/>`);
// Fachada con toldo
sym('cafe-front', `
  <rect x="0" y="0" width="640" height="288" fill="${tokens.world.home.sky}"/>
  <rect x="-4" y="22" width="648" height="20" fill="${tokens.world.home.deep}" stroke="${INK}" stroke-width="3"/>
  <rect x="40" y="92" width="220" height="150" rx="6" fill="${c.sky}" stroke="${INK}" stroke-width="3.5"/>
  <path d="M150 92V242M40 150H260" stroke="${INK}" stroke-width="3"/>
  <path d="M60 110l30 26M180 110l30 26" stroke="${c.surface}" stroke-width="5" stroke-linecap="round"/>
  <rect x="300" y="100" width="90" height="188" rx="6" fill="${tokens.coat.chocolate}" stroke="${INK}" stroke-width="3.5"/>
  <rect x="314" y="116" width="62" height="70" rx="4" fill="${c.sky}" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="376" cy="210" r="4" fill="${c.accent}" stroke="${INK}" stroke-width="2"/>
  <rect x="440" y="92" width="200" height="150" rx="6" fill="${c.sky}" stroke="${INK}" stroke-width="3.5"/>
  <path d="M540 92V242M440 150H640" stroke="${INK}" stroke-width="3"/>
  <path d="M462 110l30 26M570 110l30 26" stroke="${c.surface}" stroke-width="5" stroke-linecap="round"/>
  <path d="M-4 42H644V70H-4z" fill="${c.surface}" stroke="${INK}" stroke-width="3"/>
  <path d="M0 42h40v28h-40zM80 42h40v28h-40zM160 42h40v28h-40zM240 42h40v28h-40zM320 42h40v28h-40zM400 42h40v28h-40zM480 42h40v28h-40zM560 42h40v28h-40z" fill="${c.coral}"/>
  <path d="M-4 70Q16 86 36 70Q56 86 76 70Q96 86 116 70Q136 86 156 70Q176 86 196 70Q216 86 236 70Q256 86 276 70Q296 86 316 70Q336 86 356 70Q376 86 396 70Q416 86 436 70Q456 86 476 70Q496 86 516 70Q536 86 556 70Q576 86 596 70Q616 86 636 70Q646 78 644 70" fill="${c.coral}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`);
// Suelo de terraza
sym('ground-terrace', `
  <rect x="-4" y="288" width="648" height="52" fill="${c.surfaceSunken}" stroke="${INK}" stroke-width="3.5"/>
  <path d="M64 288v52M160 288v52M256 288v52M352 288v52M448 288v52M544 288v52M-4 314H644" stroke="${c.edge}" stroke-width="3"/>
  <rect x="-4" y="340" width="648" height="24" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="3.5"/>`);
// Pared cenital
sym('top-wall', `
  <rect x="-4" y="-4" width="648" height="62" fill="${c.edge}" stroke="${INK}" stroke-width="3"/>
  <path d="M-4 40H644" stroke="${tokens.world.home.deep}" stroke-width="8"/>
  <rect x="300" y="40" width="80" height="22" fill="${tokens.coat.chocolate}" stroke="${INK}" stroke-width="2.5"/>`);
// Carril de camareros
sym('top-lane', `
  <rect x="-4" y="-36" width="648" height="72" fill="${c.surface}" fill-opacity="0.55"/>
  <path d="M0 0H640" fill="none" stroke="${INK}" stroke-width="3.5" stroke-dasharray="14 10" stroke-linecap="round"/>`);
// short breaths from an open mouth, fanning to the right: "panting", a Dog that is too warm or too wound up (the two breath marks the canvas scene drew by hand)
sym('pant', `<path d="M0 0q8 -4 14 0M2 10q8 -4 14 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`);

// -- Image Duel kit (Worlds 1-5 and the Home Stretch Nodes) -----------------------------------------------------------
// Dog poses and heads the duel pairs need, for the mascot coat only
const dogTrunk = (tail) => `<use href="#dog-${tail}" transform="translate(-36 -56)"/><use href="#dog-body" transform="translate(0 -44)"/>`;
// barking: ear up, mouth wide open
sym('dog-head-bark', `
  <path d="M-8 -12L-2 -36L8 -13z" fill="${m.coatDark}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/>
  <g transform="rotate(30 6 8)"><rect x="2" y="7" width="29" height="11" rx="5.5" fill="${m.coatLight}" stroke="${INK}" stroke-width="${S}"/></g>
  <path d="M8 4L32 -1L25 24z" fill="${c.coral}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="0" cy="0" r="17" fill="${m.coat}" stroke="${INK}" stroke-width="${S}"/>
  <g transform="rotate(-14 8 0)"><rect x="8" y="-9" width="28" height="14" rx="7" fill="${m.coatLight}" stroke="${INK}" stroke-width="${S}"/><ellipse cx="33" cy="-4" rx="4" ry="3.5" fill="${INK}"/></g>
  <circle cx="4" cy="-5" r="3.4" fill="${INK}"/>`);
// whining or panting with worry: floppy ear, raised brow, small open mouth
sym('dog-head-whine', `
  <circle cx="0" cy="0" r="17" fill="${m.coat}" stroke="${INK}" stroke-width="${S}"/>
  <rect x="8" y="-2" width="26" height="17" rx="8.5" fill="${m.coatLight}" stroke="${INK}" stroke-width="${S}"/>
  <ellipse cx="31" cy="3" rx="4" ry="3.5" fill="${INK}"/>
  <circle cx="5" cy="-3" r="3.2" fill="${INK}"/>
  <path d="M-1 -10L10 -13" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
  <ellipse cx="22" cy="14" rx="6" ry="5" fill="${c.coral}" stroke="${INK}" stroke-width="2"/>
  <path d="M-10 -12C-24 -10 -28 10 -20 18C-10 12 -6 -2 -6 -10z" fill="${m.coatDark}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/>`);
// standing at ease on all four paws
sym('dog-stand', `${dogShadow}${dogLegs('dog', [2, -2], [-2, 2])}${dogTrunk('tail')}<use href="#dog-head-calm" transform="translate(46 -66)"/>`);
sym('dog-bark', `${dogShadow}${dogLegs('dog', [12, -4], [6, -14])}${dogTrunk('tail-up')}<use href="#dog-head-bark" transform="translate(48 -72)"/>`);
sym('dog-whine', `${dogShadow}${dogLegs('dog', [4, 0], [0, -4])}${dogTrunk('tail-down')}<use href="#dog-head-whine" transform="translate(46 -74) rotate(-18)"/>`);
// galloping, all paws off the ground
sym('dog-run', `${dogShadow}<g transform="translate(0 -8)">${dogLegs('dog', [52, -42], [36, -58])}${dogTrunk('tail-up')}<use href="#dog-head-calm" transform="translate(48 -66)"/></g>`);
// a hind leg lifted: marking
sym('dog-mark', `${dogShadow}<use href="#dog-leg-back" transform="translate(-26 -28)"/><use href="#dog-leg-back" transform="translate(22 -28)"/><use href="#dog-leg" transform="translate(30 -28)"/>${dogTrunk('tail-up')}<use href="#dog-leg" transform="translate(-22 -40) rotate(112) scale(1 1.35)"/><use href="#dog-head-calm" transform="translate(46 -66)"/>`);
// up on the hind legs against something ahead, front paws scrabbling, mouth open
sym('dog-scratch', `${dogShadow}<g transform="rotate(-44 -26 0)">${dogLegs('dog', [34, -52], [24, -74])}${dogTrunk('tail-down')}<use href="#dog-head-whine" transform="translate(46 -68) rotate(14)"/></g>`);

// the Person: more poses (hands given as the point a prop or a leash attaches to)
const shadowAt = (rx) => `<ellipse cx="0" cy="1" rx="${rx}" ry="5" fill="${INK}" opacity="0.14"/>`;
const standingLegs = '<use href="#person-leg" transform="translate(-9 -80) rotate(3)"/><use href="#person-leg" transform="translate(9 -80) rotate(-3)"/>';
// standing, arm hanging by the side; hand at (3, -80)
sym('person-idle', `${shadowAt(30)}${standingLegs}<use href="#person-top" transform="translate(0 -76)"/><use href="#person-arm" transform="translate(0 -130) rotate(-3)"/>`);
// bent forward from the hips, reaching down; hand at (64, -80)
sym('person-bend', `${shadowAt(34)}${standingLegs}<g transform="rotate(28 0 -76)"><use href="#person-top" transform="translate(0 -76)"/></g><use href="#person-arm" transform="translate(28 -122) rotate(-40) scale(1 1.1)"/>`);
// holding something against the chest; hand at (32, -109)
sym('person-hold', `${shadowAt(30)}${standingLegs}<use href="#person-top" transform="translate(0 -76)"/><use href="#person-arm" transform="translate(0 -130) rotate(-4) scale(1 0.56)"/><use href="#person-forearm" transform="translate(4 -104) rotate(-100)"/>`);
// stepping after a pull, arm stretched out; hand at (72, -120)
sym('person-reach', `${shadowAt(40)}<use href="#person-leg" transform="translate(-4 -78) rotate(26)"/><use href="#person-leg" transform="translate(4 -78) rotate(-24)"/><g transform="rotate(12 0 -76)"><use href="#person-top" transform="translate(0 -76)"/></g><use href="#person-arm" transform="translate(15 -128) rotate(-82) scale(1 1.15)"/>`);
// standing, arm raised ahead (drawing a curtain); hand at (44, -163)
sym('person-reach-up', `${shadowAt(30)}${standingLegs}<use href="#person-top" transform="translate(0 -76)"/><use href="#person-arm" transform="translate(4 -130) rotate(-130)"/>`);
// running forward, arm stretched out: playing chase, or chasing; hand at (80, -116)
sym('person-chase', `${shadowAt(40)}<use href="#person-leg" transform="translate(-2 -78) rotate(40)"/><use href="#person-leg" transform="translate(2 -78) rotate(-34)"/><g transform="rotate(20 0 -76)"><use href="#person-top" transform="translate(0 -76)"/></g><use href="#person-arm" transform="translate(23 -124) rotate(-82) scale(1 1.15)"/>`);
// walking, the leash hand held at the waist (16, -100) or stretched out ahead (61, -124): the same walk, only the arm differs
const walkingLegs = '<use href="#person-leg" transform="translate(-2 -80) rotate(16)"/><use href="#person-leg" transform="translate(2 -80) rotate(-16)"/>';
sym('person-walk-waist', `${shadowAt(34)}${walkingLegs}<use href="#person-top" transform="translate(0 -76)"/><use href="#person-arm" transform="translate(2 -130) scale(1 0.5)"/><use href="#person-forearm" transform="translate(4 -106) rotate(-74)"/>`);
sym('person-walk-reach', `${shadowAt(34)}${walkingLegs}<use href="#person-top" transform="translate(0 -76)"/><use href="#person-arm" transform="translate(4 -130) rotate(-84) scale(1 1.15)"/>`);
// hand at (46, -58)
sym('person-kneel', `${kneel}<use href="#person-arm" transform="translate(8 -100) rotate(-42) scale(1 1.14)"/>`);
// stroking: a longer reach, hand at (72, -77)
sym('person-crouch-pet', `${kneel}<use href="#person-arm" transform="translate(8 -100) rotate(-70) scale(1 1.36)"/>`);
// seated sideways on a low seat (draw #pouf first): legs, then the body
const seatedLegs = `<rect x="30" y="-64" width="14" height="64" rx="7" fill="${trousers}" stroke="${INK}" stroke-width="${S}"/><ellipse cx="42" cy="0" rx="11" ry="5" fill="${INK}"/><rect x="-10" y="-76" width="56" height="16" rx="8" fill="${trousers}" stroke="${INK}" stroke-width="${S}"/>`;
// hands resting in the lap
sym('person-sit-lap', `${seatedLegs}<use href="#person-top" transform="translate(-4 -68)"/><use href="#person-arm" transform="translate(-4 -124) rotate(-6) scale(1 0.6)"/><use href="#person-forearm" transform="translate(-1 -96) rotate(-58)"/>`);
// leaning over to stroke; hand at (76, -86). The arm alone can be drawn again over whatever it strokes
sym('person-sit-pet-arm', `<use href="#person-arm" transform="translate(19 -119) rotate(-60) scale(1 1.32)"/>`);
sym('person-sit-pet', `${seatedLegs}<g transform="rotate(25 -4 -70)"><use href="#person-top" transform="translate(-4 -68)"/></g><use href="#person-sit-pet-arm"/>`);
sym('pouf', `<ellipse cx="0" cy="1" rx="46" ry="5" fill="${INK}" opacity="0.14"/><rect x="-40" y="-62" width="76" height="62" rx="18" fill="${c.brand}" stroke="${INK}" stroke-width="${S}"/><path d="M-40 -36H36" stroke="${c.brandDeep}" stroke-width="5"/>`);
// someone else, in a blue top: the visitor, standing; and a rider on a scooter (as #scooter, facing +x)
const otherTop = `<rect x="-22" y="-142" width="44" height="70" rx="18" fill="${c.info}" stroke="${INK}" stroke-width="${S}"/><circle cx="2" cy="-160" r="17" fill="${skin}" stroke="${INK}" stroke-width="${S}"/><path d="M-16 -158C-24 -184 22 -190 20 -166C10 -174 -4 -168 -8 -150z" fill="${hair}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/><circle cx="10" cy="-160" r="2.4" fill="${INK}"/>`;
const otherArm = `<rect x="-6.5" y="-4" width="13" height="52" rx="6.5" fill="${c.info}" stroke="${INK}" stroke-width="${S}"/><circle cx="0" cy="50" r="7" fill="${skin}" stroke="${INK}" stroke-width="${S}"/>`;
sym('visitor', `${shadowAt(30)}${standingLegs}${otherTop}<g transform="translate(4 -130) rotate(-12)">${otherArm}</g>`);
sym('scooter-rider', `<use href="#scooter"/><g transform="translate(-14 -22)"><use href="#person-leg" transform="translate(-4 -62) scale(1 0.74) rotate(8)"/><use href="#person-leg" transform="translate(6 -62) scale(1 0.74) rotate(-8)"/><g transform="translate(0 18)">${otherTop}<g transform="translate(4 -130) rotate(-46) scale(1 1.04)">${otherArm}</g></g></g>`);

// a cyclist riding towards +x, on #bike
sym('bike-rider', `<use href="#bike"/><g transform="translate(-12 -84)"><rect x="-2" y="-8" width="40" height="15" rx="7.5" fill="${trousers}" stroke="${INK}" stroke-width="${S}" transform="rotate(38)"/><rect x="26" y="18" width="14" height="48" rx="7" fill="${trousers}" stroke="${INK}" stroke-width="${S}" transform="rotate(12 33 22)"/><g transform="translate(0 74) rotate(38 0 -76)">${otherTop}</g><g transform="translate(27 -50) rotate(-60) scale(1 0.94)">${otherArm}</g></g>`);

// -- more props ------------------------------------------------------------------------------------------------------
// a handful of treats, centred on the origin
sym('handful', `${[[-11, 3], [0, 5], [11, 3], [-6, -6], [6, -6], [0, -15]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${c.accent}" stroke="${INK}" stroke-width="2"/>`).join('')}`);
sym('sock', `<path d="M-8 -24H8V-6C8 -2 12 0 18 2C28 6 24 18 12 16C0 14 -8 8 -8 -4z" fill="${c.info}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/><path d="M-8 -16H8" stroke="${c.surface}" stroke-width="5"/>`);
sym('shoe', `<path d="M-28 6V-12C-20 -18 -12 -16 -8 -10C0 -2 14 -6 22 -2C30 2 30 8 28 10H-28z" fill="${tokens.coat.chocolate}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/><path d="M-28 10H28" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-4 -8l-5 7M4 -6l-5 7" stroke="${c.surface}" stroke-width="3" stroke-linecap="round"/>`);
// drops falling from a mouth, from the origin down
sym('drool', `<path d="M0 0C-5 8 -6 14 0 14C6 14 5 8 0 0zM9 18C5 24 4 29 9 29C14 29 13 24 9 18zM-3 34C-6 39 -7 43 -3 43C1 43 0 39 -3 34z" fill="${c.sky}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`);
// claw marks on a door
sym('scratches', `<path d="M0 0l-8 34M12 2l-8 34M24 6l-8 34" fill="none" stroke="${c.surface}" stroke-width="4" stroke-linecap="round"/>`);
// a window 170 wide and 150 tall, its sill centred on the origin; a curtain 60 wide and 180 tall hanging from the origin (scale x to draw it across)
sym('window', `<rect x="-85" y="-150" width="170" height="150" rx="4" fill="${c.sky}" stroke="${INK}" stroke-width="3.5"/><path d="M0 -150V0M-85 -75H85" stroke="${INK}" stroke-width="3"/><rect x="-95" y="-4" width="190" height="14" rx="4" fill="${c.surface}" stroke="${INK}" stroke-width="${S}"/>`);
sym('curtain', `<path d="M-30 0H30C24 30 36 60 28 90C36 120 24 150 30 180C20 172 10 186 0 178C-10 186 -20 172 -30 180C-24 150 -36 120 -28 90C-36 60 -24 30 -30 0z" fill="${c.coral}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/><path d="M-10 6C-16 60 -4 120 -10 172M12 6C6 60 18 120 12 172" fill="none" stroke="${INK}" stroke-width="2"/>`);
// the spare leash gathered in folds, hanging from a hand at the origin
sym('leash-folds', `${duo('M0 0C-22 10 -24 46 -8 46C6 46 6 16 0 0', c.brand, 4.5)}${duo('M0 0C-10 16 -8 58 8 56C22 54 14 18 0 0', c.brand, 4.5)}<circle cx="0" cy="0" r="8" fill="${skin}" stroke="${INK}" stroke-width="${S}"/>`);
// the leash wound round and round a clenched hand at the origin
sym('leash-coils', `<circle cx="0" cy="0" r="15" fill="${skin}" stroke="${INK}" stroke-width="${S}"/>${[-8, 1, 10].map((x) => duo(`M${x - 4} -16C${x + 2} -9 ${x + 2} 9 ${x - 4} 16`, c.brand, 2.5)).join('')}`);
// a door seen edge-on in a wall cut through, standing on y = 0: closed, and swung open towards +x (knob at (52, -109))
sym('door-side', `<rect x="-11" y="-188" width="22" height="188" rx="3" fill="${tokens.world.home.deep}" stroke="${INK}" stroke-width="${S}"/><circle cx="-15" cy="-90" r="6" fill="${c.accent}" stroke="${INK}" stroke-width="2"/><circle cx="15" cy="-90" r="6" fill="${c.accent}" stroke="${INK}" stroke-width="2"/>`);
sym('door-side-open', `<path d="M0 -188L62 -175V13L0 0z" fill="${tokens.world.home.deep}" stroke="${INK}" stroke-width="${S}" stroke-linejoin="round"/><path d="M12 -164L50 -156V-124L12 -130z" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="52" cy="-109" r="6" fill="${c.accent}" stroke="${INK}" stroke-width="2"/>`);

// -- duel stages: scenery both pictures of a pair share ----------------------------------------------------------------
// the wall cut through: the room on the left, the landing on the right, the doorway at x = 360
sym('house-cut', `<rect x="0" y="0" width="360" height="360" fill="${c.accentSoft}"/><rect x="360" y="0" width="280" height="360" fill="${c.sky}"/><path d="M-4 292H644V364H-4z" fill="${c.edge}" stroke="${INK}" stroke-width="3"/><rect x="344" y="-4" width="32" height="100" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="3"/>`);
// house fronts close behind a narrow pavement
sym('street-front', `<use href="#sky"/><path d="M-4 -4H644V292H-4z" fill="${c.surfaceSunken}"/><path d="M40 40H170V190H40zM470 40H600V190H470z" fill="${c.sky}" stroke="${INK}" stroke-width="3.5"/><path d="M105 40V190M40 115H170M535 40V190M470 115H600" stroke="${INK}" stroke-width="3"/><use href="#ground-street"/>`);
// park lawn with a gravel path across the front: stand the cast at y = 290 on the grass, at y = 338 on the path
sym('ground-lawn', `<path d="M0 234C120 222 240 240 360 230S560 222 640 232V360H0z" fill="${c.brand}" stroke="${INK}" stroke-width="3.5"/><path d="M-4 308C160 302 480 302 644 308V352C480 346 160 346 -4 352z" fill="${c.surfaceSunken}" stroke="${INK}" stroke-width="3.5"/><path d="M60 322h10M190 338h8M300 320h12M420 340h9M540 324h10" stroke="${c.edge}" stroke-width="4" stroke-linecap="round"/>`);
// from above: a pavement between two grass verges, or between two kerbed roads
sym('top-verges', `<use href="#top-ground"/><path d="M-4 -4H644V50H-4zM-4 310H644V364H-4z" fill="${c.brand}" stroke="${INK}" stroke-width="3.5"/>`);
sym('top-kerbs', `<use href="#top-ground"/><path d="M-4 -4H644V30H-4zM-4 330H644V364H-4z" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="3.5"/>`);
// a street corner from above: the building in the top left, the road down the right
sym('top-block', `<use href="#top-ground"/><path d="M520 -4H644V364H-4V330H520z" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="3.5"/><path d="M-4 -4H330V168H-4z" fill="${tokens.world.home.deep}" stroke="${INK}" stroke-width="4"/><path d="M18 18H308V146H18z" fill="none" stroke="${INK}" stroke-width="3"/><path d="M18 82H308" stroke="${INK}" stroke-width="3"/>`);
// a few drops: where a Dog is marking
sym('mark-drops', `<path d="M0 0q8 6 11 15M5 20q5 6 6 13" fill="none" stroke="${c.accent}" stroke-width="5" stroke-linecap="round"/>`);

// -- more top-down pieces ---------------------------------------------------------------------------------------------
// a street from above: the road across the top, the kerb at y = 172, the pavement below
sym('top-street', `<rect x="0" y="0" width="640" height="360" fill="${c.surfaceSunken}"/><rect x="-4" y="-4" width="648" height="176" fill="${tokens.coat.grisAzulado}"/><path d="M20 62H620" stroke="${c.surface}" stroke-width="7" stroke-dasharray="40 30" stroke-linecap="round"/><path d="M-4 172H644" stroke="${INK}" stroke-width="3.5"/><path d="M-4 184H644" stroke="${c.edge}" stroke-width="12"/><path d="M80 192V360M200 192V360M320 192V360M440 192V360M560 192V360M0 276H640" stroke="${c.edge}" stroke-width="3"/>`);
// a parked car from above, facing -x: wheels, mirrors, front and rear glass
sym('top-parked-car', `${[[-40, -31], [30, -31], [-40, 21], [30, 21]].map(([x, y]) => `<rect x="${x}" y="${y}" width="20" height="10" rx="4" fill="${INK}"/>`).join('')}<path d="M-26 -27l-4 -9M-26 27l-4 9" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><rect x="-62" y="-27" width="124" height="54" rx="17" fill="${tokens.coat.grisAzulado}" stroke="${INK}" stroke-width="${S}"/><path d="M-30 -21L-14 -17V17L-30 21zM38 -21L26 -17V17L38 21z" fill="${c.sky}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><rect x="-14" y="-19" width="40" height="38" rx="7" fill="${c.surfaceSunken}" stroke="${INK}" stroke-width="2"/>`);
// a skateboarder from above, rolling towards +x: the board, its wheels and the rider standing across it
sym('top-skater', `${[[-36, -14], [26, -14], [-36, 7], [26, 7]].map(([x, y]) => `<rect x="${x}" y="${y}" width="10" height="7" rx="3" fill="${INK}"/>`).join('')}<rect x="-46" y="-10" width="92" height="20" rx="10" fill="${tokens.coat.canela}" stroke="${INK}" stroke-width="${S}"/><ellipse cx="0" cy="0" rx="17" ry="13" fill="${c.info}" stroke="${INK}" stroke-width="${S}"/><circle cx="3" cy="0" r="10" fill="${hair}" stroke="${INK}" stroke-width="${S}"/>`);
// a street lamp from above: the post, its arm and the lantern at the end
sym('top-lamp', `<g transform="rotate(-18)">${duo('M0 0H36', c.inkMuted, 6)}<rect x="32" y="-13" width="30" height="26" rx="10" fill="${c.accentSoft}" stroke="${INK}" stroke-width="${S}"/></g><circle cx="0" cy="0" r="13" fill="${c.inkMuted}" stroke="${INK}" stroke-width="${S}"/>`);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">\n<!-- generated by kit.mjs; do not edit -->\n<defs>\n${symbols.join('\n')}\n</defs>\n</svg>\n`;
writeFileSync(join(here, 'kit.svg'), svg);
console.log(`wrote kit.svg: ${symbols.length} symbols`);
