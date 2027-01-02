// X-Ray sends one small picture of the video to the X-Ray server, which says who is in it and throws the picture away.
// It keeps which names were at which second, not who asked. Whoever stops there next sees them at once, and the picture of their own video is
// checked while they look at the cards. While the page is open, moments close by add more people.
// A face it isn't sure about comes back as a small picture with a "?" on it, and with the likeliest names. Holding OK on anybody says that's not them.
// In a true story it also shows the real person next to the actor. For that the TV asks Wikidata itself.
// A skin can show the cards in its own player: RunScript(xray.here), Addon.Info(xray.over), RunScript(xray.done).

const WORDS = {
  en: {
    scene: "In this scene", all: "Whole cast", people: "people", maybe: "maybe",
    doubt: "{name}?", or: "Or {names}", unsure: "X-Ray isn't sure", wrong: "That's not them", who: "Who's that?", none: "None of them", noted: "Thanks. It won't say that again.",
    looking: "Looking who's there…", more: "Looking around this moment…",
    nobody: "I can't see a face well enough here.",
    stranger: "There's a face, but I don't know whose. It may not be in the cast list.",
    off: "The X-Ray server doesn't answer. Try again in a minute.",
    address: "First type the address of your X-Ray server into X-Ray's settings.",
    nophotos: "There are no cast photos for this title.",
    nopicture: "This video doesn't give pictures.",
    help: "I got no picture. Check GitHub for help.",
    nothing: "There's nothing else with them on your server.",
    hint: "Press X-Ray while a video plays.",
    tv: "Cast: TVmaze", film: "Cast: Wikidata, photos: TVmaze", tmdb: "Cast: TMDB, TVmaze",
    voices: "The actors only lend their voices here.", drawn: "I don't recognise anybody here.", anilist: "Characters: AniList",
    born: "Born {day} (age {age})", died: "{from} to {to} (age {age})", day: "{month} {d}, {y}",
    months: "January February March April May June July August September October November December",
    real: "The real one", reals: "Real people", year: "Born {y}", bc: "{y} BC", by: "Played by {name}", how: "What happened next?",
    wiki: "Wikidata, photos: Wikimedia", text: "Text: Wikipedia", photo: "Photo: {by}",
  },
  de: {
    scene: "In dieser Szene", all: "Alle Darsteller", people: "Personen", maybe: "vielleicht",
    doubt: "{name}?", or: "Oder {names}", unsure: "X-Ray ist nicht sicher", wrong: "Das ist jemand anderes", who: "Wer ist das?", none: "Keiner davon", noted: "Danke, das kommt nicht noch mal vor.",
    looking: "Mal sehen, wer da ist…", more: "Suche kurz davor und danach…",
    nobody: "Hier ist kein Gesicht gut genug zu sehen.",
    stranger: "Da ist ein Gesicht, aber ich weiß nicht, wem es gehört.",
    off: "Der X-Ray-Server antwortet nicht. Versuch es gleich noch mal.",
    address: "Trag zuerst in den X-Ray-Einstellungen die Adresse deines X-Ray-Servers ein.",
    nophotos: "Zu diesem Titel gibt es keine Fotos der Besetzung.",
    nopicture: "Dieses Video liefert keine Bilder.",
    help: "Ich habe kein Bild bekommen. Hilfe gibt es auf GitHub.",
    nothing: "Auf deinem Server gibt es sonst nichts mit dieser Person.",
    hint: "Drück X-Ray, während ein Video läuft.",
    tv: "Besetzung: TVmaze", film: "Besetzung: Wikidata, Fotos: TVmaze", tmdb: "Besetzung: TMDB, TVmaze",
    voices: "Hier leihen die Schauspieler nur ihre Stimmen.", drawn: "Hier erkenne ich niemanden.", anilist: "Figuren: AniList",
    born: "Geboren am {day} ({age} Jahre)", brief: "{day} ({age} Jahre)", died: "{from} – {to} ({age} Jahre)", day: "{d}. {month} {y}",
    months: "Januar Februar März April Mai Juni Juli August September Oktober November Dezember",
    real: "In echt", reals: "Echte Personen", year: "Geboren {y}", bc: "{y} v. Chr.", by: "Gespielt von {name}", how: "Wie ging es weiter?",
    wiki: "Wikidata, Fotos: Wikimedia", text: "Text: Wikipedia", photo: "Foto: {by}",
  },
  es: {
    scene: "En esta escena", all: "Todo el reparto", people: "personas", maybe: "quizá",
    doubt: "¿{name}?", or: "O {names}", unsure: "X-Ray no está seguro", wrong: "No es esta persona", who: "¿Quién es?", none: "Ninguno de ellos", noted: "Gracias. No volverá a decirlo.",
    looking: "Mirando quién aparece…", more: "Mirando los segundos cercanos…",
    nobody: "Aquí no se ve bien ninguna cara.",
    stranger: "Hay una cara, pero no sé de quién es. Quizá no esté en el reparto.",
    off: "El servidor X-Ray no responde. Prueba otra vez en un minuto.",
    address: "Escribe primero la dirección de tu servidor X-Ray en los ajustes de X-Ray.",
    nophotos: "Este título no tiene fotos del reparto.",
    nopicture: "Este vídeo no da imágenes.",
    help: "No he recibido ninguna imagen. Hay ayuda en GitHub.",
    nothing: "No hay nada más con esta persona en tu servidor.",
    hint: "Pulsa X-Ray mientras se reproduce un vídeo.",
    tv: "Reparto: TVmaze", film: "Reparto: Wikidata, fotos: TVmaze", tmdb: "Reparto: TMDB, TVmaze",
    voices: "Aquí los actores solo ponen la voz.", drawn: "Aquí no reconozco a nadie.", anilist: "Personajes: AniList",
    born: "{day} ({age} años)", died: "{from} – {to} ({age} años)", day: "{d} de {month} de {y}",
    months: "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre",
    real: "En la vida real", reals: "Personas reales", year: "Nació en {y}", bc: "{y} a. C.", by: "Interpretación: {name}", how: "¿Qué pasó después?",
    wiki: "Wikidata, fotos: Wikimedia", text: "Texto: Wikipedia", photo: "Foto: {by}",
  },
  fr: {
    scene: "Dans cette scène", all: "Distribution", people: "personnes", maybe: "peut-être",
    doubt: "{name} ?", or: "Ou {names}", unsure: "X-Ray n’est pas sûr", wrong: "Ce n’est pas cette personne", who: "Qui est-ce ?", none: "Aucun d’eux", noted: "Merci. Il ne le redira plus.",
    looking: "Recherche des acteurs…", more: "Recherche autour de ce moment…",
    nobody: "Aucun visage n’est assez visible ici.",
    stranger: "Il y a un visage, mais je ne sais pas qui c’est.",
    off: "Le serveur X-Ray ne répond pas. Réessayez dans une minute.",
    address: "Indiquez d’abord l’adresse de votre serveur X-Ray dans les réglages de X-Ray.",
    nophotos: "Il n’y a pas de photos des acteurs pour ce titre.",
    nopicture: "Cette vidéo ne donne pas d’images.",
    help: "Je n’ai pas reçu d’image. De l’aide se trouve sur GitHub.",
    nothing: "Il n’y a rien d’autre avec cette personne sur votre serveur.",
    hint: "Appuyez sur X-Ray pendant une vidéo.",
    tv: "Distribution : TVmaze", film: "Distribution : Wikidata, photos : TVmaze", tmdb: "Distribution : TMDB, TVmaze",
    voices: "Ici, les acteurs ne prêtent que leur voix.", drawn: "Je ne reconnais personne ici.", anilist: "Personnages : AniList",
    born: "{day} ({age} ans)", died: "{from} – {to} ({age} ans)", day: "{d} {month} {y}", first: "1er",
    months: "janvier février mars avril mai juin juillet août septembre octobre novembre décembre",
    real: "En vrai", reals: "Personnes réelles", year: "Naissance : {y}", bc: "{y} av. J.-C.", by: "Interprétation : {name}", how: "Et ensuite ?",
    wiki: "Wikidata, photos : Wikimedia", text: "Texte : Wikipédia", photo: "Photo : {by}",
  },
  it: {
    scene: "In questa scena", all: "Cast completo", people: "persone", maybe: "forse",
    doubt: "{name}?", or: "O {names}", unsure: "X-Ray non è sicuro", wrong: "Non è questa persona", who: "Chi è?", none: "Nessuno di loro", noted: "Grazie. Non lo dirà più.",
    looking: "Cerco chi c’è in scena…", more: "Cerco nei momenti vicini…",
    nobody: "Qui non si vede bene nessun volto.",
    stranger: "C’è un volto, ma non so di chi sia. Forse non è nel cast.",
    off: "Il server X-Ray non risponde. Riprova tra un minuto.",
    address: "Inserisci prima l’indirizzo del tuo server X-Ray nelle impostazioni di X-Ray.",
    nophotos: "Questo titolo non ha foto del cast.",
    nopicture: "Questo video non fornisce immagini.",
    help: "Non ho ricevuto immagini. Trovi aiuto su GitHub.",
    nothing: "Sul tuo server non c’è altro con questa persona.",
    hint: "Premi X-Ray durante un video.",
    tv: "Cast: TVmaze", film: "Cast: Wikidata, foto: TVmaze", tmdb: "Cast: TMDB, TVmaze",
    voices: "Qui gli attori prestano solo la voce.", drawn: "Qui non riconosco nessuno.", anilist: "Personaggi: AniList",
    born: "{day} ({age} anni)", died: "{from} – {to} ({age} anni)", day: "{d} {month} {y}", first: "1º",
    months: "gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre",
    real: "Nella realtà", reals: "Persone reali", year: "Nascita: {y}", bc: "{y} a.C.", by: "Interpretazione: {name}", how: "E poi cos’è successo?",
    wiki: "Wikidata, foto: Wikimedia", text: "Testo: Wikipedia", photo: "Foto: {by}",
  },
  pt: {
    scene: "Nesta cena", all: "Elenco completo", people: "pessoas", maybe: "talvez",
    doubt: "{name}?", or: "Ou {names}", unsure: "O X-Ray não tem a certeza", wrong: "Não é esta pessoa", who: "Quem é?", none: "Nenhum deles", noted: "Obrigado. Não volta a dizer isso.",
    looking: "À procura dos atores…", more: "À procura nos segundos próximos…",
    nobody: "Aqui não se vê bem nenhum rosto.",
    stranger: "Há um rosto, mas não sei de quem é. Pode não estar no elenco.",
    off: "O servidor X-Ray não responde. Tente daqui a um minuto.",
    address: "Primeiro, coloque o endereço do seu servidor X-Ray nas opções do X-Ray.",
    nophotos: "Este título não tem fotos do elenco.",
    nopicture: "Este vídeo não dá imagens.",
    help: "Não recebi nenhuma imagem. Há ajuda no GitHub.",
    nothing: "Não há mais nada com esta pessoa no seu servidor.",
    hint: "Use X-Ray durante um vídeo.",
    tv: "Elenco: TVmaze", film: "Elenco: Wikidata, fotos: TVmaze", tmdb: "Elenco: TMDB, TVmaze",
    voices: "Aqui os atores só emprestam a voz.", drawn: "Aqui não reconheço ninguém.", anilist: "Personagens: AniList",
    born: "{day} ({age} anos)", died: "{from} – {to} ({age} anos)", day: "{d} de {month} de {y}",
    months: "janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro",
    real: "Na vida real", reals: "Pessoas reais", year: "Nascimento: {y}", bc: "{y} a.C.", by: "Interpretação: {name}", how: "O que aconteceu depois?",
    wiki: "Wikidata, fotos: Wikimedia", text: "Texto: Wikipédia", photo: "Foto: {by}",
  },
  hi: {
    scene: "इस सीन में", all: "सभी कलाकार", people: "लोग", maybe: "शायद",
    doubt: "{name}?", or: "या {names}", unsure: "X-Ray को पक्का नहीं पता", wrong: "यह वे नहीं हैं", who: "यह कौन है?", none: "इनमें से कोई नहीं", noted: "धन्यवाद। यह दोबारा नहीं कहेगा।",
    looking: "देख रहे हैं कि कौन है…", more: "आसपास के पल देख रहे हैं…",
    nobody: "यहाँ कोई चेहरा साफ़ नहीं दिख रहा।",
    stranger: "एक चेहरा है, पर पता नहीं किसका।",
    off: "X-Ray सर्वर जवाब नहीं दे रहा। एक मिनट बाद फिर कोशिश करें।",
    address: "पहले X-Ray की सेटिंग में अपने X-Ray सर्वर का पता लिखें।",
    nophotos: "इस टाइटल के कलाकारों की फ़ोटो नहीं हैं।",
    nopicture: "इस वीडियो से तस्वीर नहीं मिल रही।",
    help: "मुझे तस्वीर नहीं मिली। मदद के लिए GitHub देखें।",
    nothing: "आपके सर्वर पर इनका और कुछ नहीं है।",
    hint: "वीडियो चलते समय X-Ray दबाएँ।",
    tv: "कलाकार: TVmaze", film: "कलाकार: Wikidata, फ़ोटो: TVmaze", tmdb: "कलाकार: TMDB, TVmaze",
    voices: "यहाँ कलाकारों की सिर्फ़ आवाज़ है।", drawn: "यहाँ कोई पहचान में नहीं आ रहा।", anilist: "पात्र: AniList",
    born: "जन्म {day} (उम्र {age})", died: "{from} – {to} (उम्र {age})", day: "{d} {month} {y}",
    months: "जनवरी फ़रवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर",
    real: "असली व्यक्ति", reals: "असली लोग", year: "जन्म {y}", bc: "{y} ईसा पूर्व", by: "कलाकार: {name}", how: "आगे क्या हुआ?",
    wiki: "Wikidata, फ़ोटो: Wikimedia", text: "टेक्स्ट: Wikipedia", photo: "फ़ोटो: {by}",
  },
};
const words = WORDS[app.language.slice(0, 2)] ?? WORDS.en; // changing the app's language starts the add-on again
const NOTICE = "This product uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB."; // their words
const put = (text, values) => text.replace(/\{(\w+)\}/g, (_, name) => values[name]);

const EVERY = 4700; // the app gives one picture every 5 seconds
const NEAR = 4.2, FAR = 8.4, OLDEST = 17.5; // where to look next, in seconds from here: ahead, further ahead, and not longer ago than that
const BEFORE = 10.5, AFTER = 5; // whoever was found so many seconds from here is in this scene. The app's own picture can be ten seconds old, too
const AGREED = 4, AGAIN = 0.1; // so many homes looked at this very picture: nothing left to check. Except sometimes, because a newer server may know more

let video = null;          // what is playing
let scene = [];
let doubts = [];           // faces in this picture that it isn't sure about
const denied = [];         // {id, name, second}: somebody said that's not them
let asked = 0;             // when we last got a picture
let ahead = null;          // the picture of a paused video, before anybody presses
let begun = "";            // the video that has been playing: the app calls it paused before it starts, too
let paused = false;        // by us
let turn = 0;              // changes with every press and when the page closes
let step = { longest: 0 };  // how long this video went without a new whole picture, as far as we know
let over = false;          // the skin shows the cards itself
let opened = 0;            // when
let last = null;           // the scene that was open last
let helped = "";           // the video for which we said where to find help
let server = "";           // the one that answered last
let drawnBy = "", missed = 0; // the server that knows this video as an anime, and how often in a row only another one answered
const casts = new Map();   // the last titles' casts
const read = new Map();    // those that have arrived

const wait = ms => new Promise(done => setTimeout(done, ms));
const within = (ms, job) => Promise.race([job, wait(ms).then(() => { throw new Error("too slow"); })]);

const setting = id => (app.settings.get(id) ?? "").trim().replace(/\/+$/, "");
// Whoever runs an X-Ray server types it into the settings, and then only that one is asked. These two are only for RealFin: another app needs one of its own, https://github.com/xraydb/xraydb
const servers = () => (setting("address") ? [setting("address")] : ["https://xray.slokker.cc/api/0HfKmzbk5bJwbCtmrVTVOsxq6r01l6cV", "https://xray-backup.slokker.cc/api/0HfKmzbk5bJwbCtmrVTVOsxq6r01l6cV"]);
const send = async (address, path, json) => (await fetch(address + path, { json })).json();

// The backup is asked when the first server doesn't answer, is busy or doesn't know our key.
async function ask(path, json) {
  const all = servers(), best = all.includes(drawnBy) ? drawnBy : server; // not every server knows anime
  let why = new Error("no server");
  for (const address of [...all.filter(one => one === best), ...all.filter(one => one !== best)]) {
    let told;
    try {
      told = await within(path === "/look" && all.length > 1 ? 10000 : 20000, send(address, path, json)); // a new film's cast takes a while
    } catch (e) {
      why = e;
      continue;
    }
    why = new Error(told.error);
    if (told.error === "busy" || told.error === "wrong key") continue; // the other one may already know a new key
    if (address !== server) console.log(`server ${all.indexOf(address) + 1} answers`);
    server = address;
    if (told.error) throw why;
    told.from = address;
    if (told.anime) drawnBy = address;
    return told;
  }
  throw why;
}

// What your own server says about a title. Read when a video starts, so the first press is quicker.
const items = new Map();
function itemOf(id) {
  if (!items.has(id)) {
    if (items.size > 6) items.delete(items.keys().next().value);
    const reading = (async () => {
      const item = await app.jellyfin("/Items/" + id, { fields: "People,ProviderIds" });
      return { item, series: item.Type === "Episode" && item.SeriesId ? await app.jellyfin("/Items/" + item.SeriesId, { fields: "People,ProviderIds" }) : null };
    })();
    items.set(id, reading);
    reading.catch(() => items.delete(id));
  }
  return items.get(id);
}

// The same person is written in different ways: with or without an accent, a comma or a full stop.
const plain = name => (name ?? "").normalize("NFD").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();

async function readCast(id, now) {
  const { item, series } = await itemOf(id);
  const own = new Map(); // what your own server knows
  const collect = people => {
    for (const p of people ?? []) {
      if (own.has(plain(p.Name)) || (p.Type && p.Type !== "Actor" && p.Type !== "GuestStar")) continue;
      own.set(plain(p.Name), { name: p.Name, role: p.Role ?? "", photo: p.PrimaryImageTag ? app.image({ Id: p.Id, ImageTags: { Primary: p.PrimaryImageTag } }, "Primary") : "", person: p.Id });
    }
  };
  collect(item.People);
  const here = new Set(own.keys());
  collect(series?.People); // for photos and pages, not all are in this episode
  let told = null;
  try {
    told = await ask("/cast", {
      ids: (series ?? item).ProviderIds ?? {},
      ...(series ? { season: item.ParentIndexNumber, episode: item.IndexNumber } : { people: [...own.values()].map(p => p.name), roles: Object.fromEntries([...own.values()].map(p => [p.name, p.role])) }),
      ...(now ? { now } : {}),
      ...(video?.id === id && video.duration > 60 ? { length: video.duration } : {}),
    });
  } catch (e) {
    console.warn("no cast from the X-Ray server: " + e.message);
  }
  const cast = (told?.people ?? []).map(p => {
    const mine = own.get(plain(p.name));
    return { ...p, role: (!series && mine?.role) || p.role || mine?.role || "", photo: mine?.photo || p.photo || "", person: mine?.person };
  });
  const names = new Set(cast.map(p => plain(p.name))), order = [...own.keys()], place = p => (own.has(plain(p.name)) ? order.indexOf(plain(p.name)) : order.length);
  cast.sort((a, b) => place(a) - place(b)); // the best-known first
  return {
    at: Date.now(), key: told?.title, more: told?.more,
    spots: (told?.spots ?? told?.moments ?? []).map(([length, second, names, homes = 2]) => ({ length, second, names, homes })), // moments: servers before 1.0
    title: (series ?? item).Name,
    cast: [...cast, ...[...own.values()].filter(p => !names.has(plain(p.name)) && (here.has(plain(p.name)) || !told))],
    from: !told ? "" : told.tmdb ? words.tmdb : series ? words.tv : words.film, notice: told?.tmdb ? NOTICE : "",
  };
}

function forget(id) {
  casts.delete(id);
  read.delete(id);
}

function castOf(id, now) {
  if (!casts.has(id)) {
    if (casts.size > 6) forget(casts.keys().next().value);
    const cast = readCast(id, now);
    casts.set(id, cast);
    cast.then(c => c.key ? read.set(id, c) : forget(id), () => forget(id));
  }
  return casts.get(id);
}

// For a new film the server first answers with the main people. The others are there a little later.
async function complete(id) {
  if (!read.get(id)?.more) return;
  const cast = await readCast(id).catch(() => null);
  if (!cast?.key) return;
  casts.set(id, Promise.resolve(cast));
  read.set(id, cast);
  app.set({ credit: creditOf(cast.from), notice: cast.notice });
  for (const p of scene) p.photo ||= cast.cast.find(q => q.name === p.name)?.photo ?? "";
  app.refresh("cast");
  draw();
}

// progress tells the page how large the name can be, watched that the small card needs two lines for it.
// In an anime the card is the character, with who speaks them below. OK still opens the actor.
function row(p) {
  const name = p.character?.name ?? p.name, line = !p.character ? p.role : p.name === name ? "" : p.name;
  const wide = widthOf(name), word = Math.max(...name.split(" ").map(widthOf));
  return {
    id: p.name, title: name, label2: [line, p.sure === false ? words.maybe : ""].filter(Boolean).join(" · "), thumb: p.character?.picture || p.photo, onSelect: () => actor(p),
    progress: word > 8.6 ? 0.5 : wide < 8.9 ? 0.1 : wide < 11 ? 0.2 : wide < 12.5 ? 0.3 : 0.4, watched: wide > 8.6,
  };
}

// RealFin crops a picture in the middle, but a head is at the top. So the ID also tells the pages how tall a real person's photo is: "#t1" to "#t3"
// where it's the first of the card and "#f1" to "#f3" where it's the second, from 1.2 to 1.5 times as tall as wide.
const shape = tall => (tall >= 1.49 ? 3 : tall >= 1.33 ? 2 : tall >= 1.2 ? 1 : 0);
const mark = (which, r) => (r.tall ? which + r.tall : "");

// The selected card opens wide and also shows a line about their life and four of their titles. For that, fanart, logo, meta and
// badge are pictures. The number in the ID tells a skin which pictures belong to the card, see draw().
function card(p, i) {
  const { life = "", bio = "" } = facts.get(p.name) ?? {}, [a = "", b = "", c = "", d = ""] = filmsOf(p), real = realFor(p);
  // In a true story the card is wider, with the real person's photo as fanart and three of the films. The fourth is fifth1, see draw().
  if (real) return { ...row(p), id: `${i + 1}.@${p.name}${mark("#f", real)}`, plot: lineOf(real), fanart: photo(photoOf(real)), logo: a, meta: a ? b : bio, badge: c, menu: notThem(p) };
  return { ...row(p), id: `${i + 1}.${p.name}`, plot: life, fanart: a, logo: b, meta: a ? c : bio, badge: d, menu: notThem(p) };
}

const filmsOf = p => (facts.get(p.name)?.films ?? []).filter(t => t.name !== read.get(video?.id)?.title).slice(0, 4).map(t => t.poster); // not the one that's playing
const others = () => (read.get(video?.id)?.cast ?? []).filter(p => p.photo && !scene.some(q => q.name === p.name)).slice(0, 4).map(p => p.photo);

// A face it isn't sure about: with a "?" on it, and the likeliest name. The open card shows everybody it could be, and OK the page to compare them.
function doubtful(d, i) {
  const [a = "", b = "", c = ""] = d.options.map(p => p.photo), names = d.options.slice(1).map(p => p.name).join(", ");
  return { ...row({ ...d.options[0], name: put(words.doubt, { name: d.options[0].name }), photo: d.photo, sure: true }), id: `${scene.length + i + 1}.?`, plot: names ? put(words.or, { names }) : words.unsure, fanart: a, logo: b, meta: c, badge: "", menu: notThem(d), onSelect: () => choose(d) };
}

// The face from the scene next to big photos of whoever it could be: people compare faces, they don't know every name.
let doubt = null; // the one on that page
const large = photo => photo.replace("/medium_portrait/", "/original_untouched/"); // TVmaze's
function choose(d) {
  doubt = d;
  app.set({ who: words.who, unsure: words.unsure, inscene: words.scene, face: d.face, faded: d.photo });
  app.refresh("options");
  app.open("doubt");
}
app.list("options", () => (doubt ? [
  ...doubt.options.map((p, i) => ({ id: `${i + 1}.${p.name}`, title: p.name, label2: p.role ?? "", thumb: large(p.photo), onSelect: () => actor(p) })),
  { id: "none", title: doubt.options.length > 1 ? words.none : words.wrong, favorite: true, onSelect: () => { report(doubt); app.back(); } },
] : []));

// Somebody says that's not them. The server never calls that face that again, and the name leaves the list if somebody else says so, too.
const notThem = p => (p.report ? [{ title: words.wrong, onSelect: () => report(p) }] : []);
const isDenied = (id, name, second) => denied.some(d => d.id === id && d.name === name && Math.abs(d.second - second) < 20);
async function report(p) {
  denied.push({ id: p.video, name: p.character ? called(p) : p.name ?? p.options[0].name, second: p.second });
  scene = scene.filter(q => q !== p && q.report !== p.report);
  doubts = doubts.filter(d => d !== p);
  if (last) Object.assign(last, { scene, doubts });
  draw();
  app.toast(words.noted);
  for (let again = false; ; again = true) {
    try {
      const { key } = await castOf(p.video);
      return await within(20000, send(p.from, "/look", { title: key, at: p.second, length: p.duration, maybe: true, report: p.report }));
    } catch (e) {
      if (again) return console.warn("not reported: " + e.message);
    }
  }
}

// What the server says about the picture of a video. Its unsure people are doubts now, unless it is an older one.
// In an anime somebody comes with the characters they speak in this picture, and each character gets a card. Its picture is on the X-Ray server.
function sorted(told, id, parts) {
  const mark = p => (p.report ? { report: p.report, from: told.from, video: id, second: told.position, duration: video?.duration } : {});
  const drawn = p => p.characters.map(c => ({ ...p, role: c.name === p.name ? "" : c.name, report: c.report ?? p.report, character: { ...c, picture: c.picture?.startsWith("/") ? told.from + c.picture : c.picture ?? "" } }));
  const people = told.people.filter(p => p.sure !== false || !told.maybe).flatMap(p => (p.characters?.length ? drawn(p) : [p])).map(p => ({ ...known(p, parts.get(p.name)), ...mark(p) }));
  return { people, unsure: (told.maybe ?? []).map(m => ({ ...mark(m), photo: told.from + m.photo, face: told.from + m.face, options: m.options.map(p => known(p, parts.get(p.name))) })) };
}

// The last card, for the whole cast, with four of the others' photos. favorite tells the page which card it is.
// The other ID lets the first person be selected as soon as there is one.
function everybody() {
  const cast = read.get(video?.id)?.cast ?? [], [a = "", b = "", c = "", d = ""] = others();
  return {
    id: anybody() ? "all" : "only", title: words.all, label2: cast.length ? `${cast.length} ${words.people}` : "", favorite: true, progress: 0.1,
    fanart: a, logo: b, meta: c, badge: d, onSelect: () => { show("cast"); complete(video.id).then(findPhotos); },
  };
}

// About how wide a name is in bold letters, measured in their own height.
const LETTERS = [[/[ijlI.' -]/, 0.3], [/[frt]/, 0.4], [/[mwMW]/, 0.9], [/[\u2e80-\ud7ff]/, 1], [/\p{Lu}/u, 0.7], [/[^]/, 0.61]];
const widthOf = text => [...text].reduce((sum, letter) => sum + LETTERS.find(([kind]) => kind.test(letter))[1], 0);

const anybody = () => scene.length + doubts.length > 0;
const known = (p, listed) => ({ ...p, ...listed, photo: listed?.photo || p.photo || "", ...(p.character ? { role: p.role } : {}) }); // a character's card says who that is, not the part the cast list has
// In an anime a card is a character, and one actor can speak two of them.
const called = p => (p.character ? "#" + p.character.id : p.name);
app.list("scene", () => (video ? [...scene.map(card), ...doubts.map(doubtful), everybody(), ...allReal()] : []));

// Draws the row again. The page takes the third and fourth picture of a card from its texts, but a skin can't: it gets them as
// third1 and fourth1 for the first person and so on, up to eight people, and as third0 and fourth0 for the last card.
function draw() {
  const pictures = { wide: scene.some(realFor) ? "yes" : "" };
  [null, ...scene, ...doubts].slice(0, 9).forEach((p, i) => {
    const [, b = "", c = "", d = ""] = !p ? others() : p.options ? p.options.map(q => q.photo) : filmsOf(p), real = p && !p.options && realFor(p);
    pictures["third" + i] = real ? b : c;
    pictures["fourth" + i] = real ? c : d;
    pictures["fifth" + i] = real ? d : "";
  });
  const there = everyReal().filter(r => r.photo), tall = there.filter(r => r.tall > 1).slice(0, 4), enough = tall.length >= Math.min(4, there.length);
  const faces = enough ? [...tall, ...there.filter(r => !tall.includes(r))] : there; // the first four are shown in a square
  pictures.tallfaces = enough ? "yes" : "";
  scene.forEach(p => photo(photoOf(realFor(p) ?? { photo: "" }))); // those first
  for (let i = 0; i < 8; i++) pictures["face" + (i + 1)] = faces[i] ? photo(photoOf(faces[i])) : "";
  app.set(pictures);
  app.refresh("scene");
}
app.list("cast", async () => (video?.id ? (await castOf(video.id)).cast : []).map(p => {
  const real = realFor(p);
  return real?.photo ? { ...row(p), id: `.@${p.name}${mark("#f", real)}`, fanart: photo(photoOf(real)) } : row(p);
}));

// ---- True stories: the real people behind the parts. The TV asks Wikidata itself, once for each title, and keeps the answer.
// ".@" in an ID tells the pages that a card has a second photo, "#real" is the card that leads to all of them.

const KEEP = 45 * 86400000;
const truth = new Map();   // by the video's ID: {list, show}
const answers = new Map(); // by IMDb number

const question = (imdb, own, languages) => `SELECT ?actor ?r ?rLabel ?rDescription (SAMPLE(?p) AS ?photo) (SAMPLE(?b) AS ?born) (SAMPLE(?d) AS ?died) (GROUP_CONCAT(DISTINCT ?work; separator="|") AS ?works) WHERE {
  ?f wdt:P345 "${imdb}"; p:P161 ?s. ?s ps:P161 ?a; pq:P453 ?r. ?r wdt:P31 wd:Q5. FILTER(?a != ?r)
  OPTIONAL { ?a rdfs:label ?ae. FILTER(LANG(?ae) = "en") } OPTIONAL { ?a rdfs:label ?am. FILTER(LANG(?am) = "mul") } BIND(COALESCE(?ae, ?am) AS ?actor)
  OPTIONAL { ?r wdt:P18 ?p } OPTIONAL { ?r wdt:P569 ?b } OPTIONAL { ?r wdt:P570 ?d }
  OPTIONAL { ?r wdt:P106/rdfs:label ?o. FILTER(LANG(?o) IN ("${own}", "en")) BIND(CONCAT(LANG(?o), ":", STR(?o)) AS ?work) }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "${languages}" }
} GROUP BY ?actor ?r ?rLabel ?rDescription LIMIT 400`;

// Who gives the end away in one line is only described by their work, until the film is over or somebody asks.
const SPOILS = /surviv|victim|\bdie[ds]?\b|\bdead|death|kill|murder|execut|assassin|sink|sank|disaster|suicid|hanged|perish|überleb|opfer|gestorben|getötet|ermord|hingericht|untergang|katastroph|selbstmord|sobreviv|superviv|v[ií]cti|vítima|vittim|\bmuri|\bmorr|\bmort|muert|ases|assas|ejecut|exécut|naufr|hundim|afund|desastr|disastr|catástrof|catastroph|rescap|\btué|sopravv|ucciso|giustiz|मृत्यु|मौत|हत्या|शिकार|जीवित|आपदा|फाँसी|आत्महत्या/iu;
const upper = text => text.charAt(0).toUpperCase() + text.slice(1);

const getJson = async (address, options) => {
  const answer = await fetch(address, options);
  if (answer.status >= 400) throw new Error("answer " + answer.status);
  return answer.json();
};

async function askWikidata(imdb) {
  const own = app.language.slice(0, 2), languages = [...new Set([app.language.toLowerCase(), own, "en", "mul"])].join(",");
  const told = await getJson("https://query.wikidata.org/sparql?format=json&query=" + encodeURIComponent(question(imdb, own, languages)), { headers: { Accept: "application/sparql-results+json" } });
  const list = told.results.bindings.map(b => Object.fromEntries(Object.entries(b).map(([name, { value }]) => [name, value])))
    .filter(b => b.actor && b.rLabel && !/^Q\d+$/.test(b.rLabel))
    .map(b => {
      const about = (b.rDescription ?? "").replace(/\s*\([^()]*\d{3,4}[^()]*\)/g, "").trim(), work = (b.works ?? "").split("|").map(w => [w.slice(0, 2), w.slice(3)]), mine = work.filter(([language]) => language === own);
      const jobs = (mine.length ? mine : work).slice(0, 2).map(([, job]) => job).join(", ");
      return { actor: b.actor, name: b.rLabel, id: b.r.split("/").pop(), about: upper(about), safe: upper(about && !SPOILS.test(about) ? about : jobs), born: b.born ?? "", died: b.died ?? "", photo: (b.photo ?? "").split("/").pop() };
    });
  await findAddresses(list).catch(e => console.warn("no photo addresses: " + e.message));
  return list;
}

// Where the photos are in a small size, and who took them: one question for up to forty. An original that is smaller than that comes from
// another machine there, which refuses the app, so those are asked for again in the next smaller size.
async function findAddresses(list) {
  let files = [...new Set(list.map(r => r.photo).filter(Boolean))];
  const found = new Map(), clean = part => (part?.value ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().replace(/^(.{3,}) \1$/, "$1").slice(0, 60);
  for (const width of [330, 250, 120]) {
    const small = [];
    for (let i = 0; i < files.length; i += 40) {
      const { query } = await getJson(`https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&prop=imageinfo&iiprop=url%7Csize%7Cextmetadata&iiurlwidth=${width}&iiextmetadatafilter=Artist%7CLicenseShortName&titles=` + files.slice(i, i + 40).map(file => "File:" + file).join("%7C"));
      const asked = new Map((query.normalized ?? []).map(n => [n.to, n.from]));
      for (const { title, imageinfo: [info] = [] } of query.pages) {
        if (!info?.thumburl) continue;
        const file = (asked.get(title) ?? title).slice(5), { Artist, LicenseShortName } = info.extmetadata ?? {};
        if (info.width <= width) small.push(encodeURIComponent(file));
        found.set(file, { photo: info.thumburl, by: [clean(Artist), clean(LicenseShortName)].filter(Boolean).join(", "), wide: info.width > info.height, tall: shape(info.height / info.width) });
      }
    }
    if (!small.length) break;
    files = small;
  }
  for (const r of list) {
    const file = decodeURIComponent(r.photo), there = found.get(file);
    if (there) Object.assign(r, there.wide && !named(file, r.name) ? { photo: "" } : { photo: there.photo, by: there.by, tall: there.tall });
  }
}

// For a few people Wikidata has a park or a monument. Such pictures are wide, and the person's name isn't in the file's.
function named(file, name) {
  const words = text => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(), latin = text => /[a-z]{3}/.test(words(text));
  return !latin(file.replace(/\.\w+$/, "")) || !latin(name) || words(name).split(/[^\p{L}]+/u).some(word => word.length > 3 && words(file).includes(word));
}

async function realsOf(id) {
  const { item, series } = await itemOf(id), imdb = (series ?? item).ProviderIds?.Imdb ?? "";
  if (!/^tt\d+$/.test(imdb)) return { list: [] };
  if (!answers.has(imdb)) {
    const key = `true ${app.language} ${imdb}`;
    const reading = (async () => {
      const kept = await app.storage.get(key);
      if (kept && Date.now() - kept.at < KEEP) return kept.list;
      const list = await within(30000, askWikidata(imdb)); // a long show with hundreds of people takes nine seconds
      const old = (await app.storage.keys()).filter(k => k.startsWith("true "));
      if (old.length > 80) old.slice(0, 20).forEach(k => app.storage.remove(k));
      app.storage.set(key, { at: Date.now(), list });
      return list;
    })();
    answers.set(imdb, reading);
    reading.catch(() => answers.delete(imdb));
  }
  return { list: await answers.get(imdb), show: Boolean(series) };
}

function findReals(id) {
  if (truth.has(id)) return;
  realsOf(id).then(found => {
    if (truth.size > 12) truth.clear();
    truth.set(id, found);
    if (found.list.length) console.log(`${found.list.length} real people, ${found.list.filter(r => r.photo).length} with a photo`);
    if (!found.list.length || video?.id !== id || !app.get("view")) return;
    draw();
    ["cast", "real"].forEach(list => app.refresh(list));
  }, e => console.warn("no real people: " + e.message));
}

const photoOf = r => (!r.photo || r.photo.startsWith("https:") ? r.photo : `https://commons.wikimedia.org/wiki/Special:FilePath/${r.photo}?width=330`);

// Wikimedia refuses many photos at once, so the pages get three at a time. The app keeps those it had.
const given = new Set(), waiting = [];
let giving = false;
function photo(address) {
  if (!address || given.has(address)) return address;
  if (!waiting.includes(address)) waiting.push(address);
  give();
  return "";
}

async function give() {
  if (giving) return;
  giving = true;
  await wait(10); // whoever asks is still drawing
  while (waiting.length && app.get("view")) {
    waiting.splice(0, 3).forEach(address => given.add(address));
    draw();
    if (app.get("view") !== "scene") app.refresh(app.get("view"));
    await wait(550);
  }
  waiting.length = 0;
  giving = false;
}

// Whom somebody plays: found by the actor's name, or by the part if it is written the same.
function realFor(p) {
  const { list = [] } = truth.get(video?.id) ?? {}, name = plain(p.name), part = plain(p.role), mine = list.filter(r => plain(r.actor) === name);
  return mine.find(r => plain(r.name) === part) ?? mine[0] ?? (part ? list.find(r => plain(r.name) === part) : undefined);
}

// All of them, in the order of the cast, and everybody once: the Queen in The Crown has three actresses. A show has only those of this episode.
function everyReal() {
  const { list = [], show } = truth.get(video?.id) ?? {}, order = new Map((read.get(video?.id)?.cast ?? []).map((p, i) => [plain(p.name), i]));
  const place = r => (order.get(plain(r.actor)) ?? 500) + (r.photo ? 0 : 1000), people = new Map();
  (show && order.size ? list.filter(r => order.has(plain(r.actor))) : list).slice().sort((a, b) => place(a) - place(b)).forEach(r => {
    const there = people.get(r.id);
    if (there) there.actor += ", " + r.actor;
    else people.set(r.id, { ...r, first: r.actor });
  });
  return [...people.values()];
}

const yearOf = time => {
  const [, before, y] = /^(-?)0*(\d+)-/.exec(time) ?? [];
  return y ? (before ? put(words.bc, { y }) : y) : "";
};
// A show isn't over after one episode, so there only a press tells.
const ended = () => Boolean(video) && !truth.get(video.id)?.show && video.position > video.duration * 0.96;
const lineOf = (r, all = ended()) => [
  all && r.died ? `${yearOf(r.born) || "?"} – ${yearOf(r.died)}` : r.born ? put(words.year, { y: yearOf(r.born) }) : "",
  all ? r.about || r.safe : r.safe,
].filter(Boolean).join(" · ");

function allReal() {
  const all = everyReal();
  return all.length > 1 ? [{ id: "#real", title: words.reals, label2: `${all.length} ${words.people}`, favorite: true, progress: 0.1, onSelect: () => { app.refresh("real"); show("real"); } }] : [];
}

app.list("real", () => everyReal().map(r => {
  const actor = (read.get(video?.id)?.cast ?? []).find(p => plain(p.name) === plain(r.first));
  return { ...row({ name: r.name, role: r.actor, photo: photo(photoOf(r)) }), id: `.@${r.id}${mark("#t", r)}`, fanart: actor?.photo ?? "", onSelect: () => realPerson(r) };
}));

// The page about a real person: first without the end, and a card that tells the rest.
async function realPerson(r) {
  const open = () => profile === r.id;
  const tell = async () => {
    fillTitles([]);
    app.set({ life: lineOf(r, true), reading: "yes" });
    const [text, source] = await within(20000, story(r)).catch(e => (console.warn("no text: " + e.message), ["", ""]));
    if (open()) app.set({ reading: "", story: text, source });
  };
  profile = r.id;
  app.set({ name: r.name, role: put(words.by, { name: r.actor }), photo: photoOf(r), life: lineOf(r), bio: "", nothing: "", story: "", source: "", reading: "" });
  fillTitles(ended() ? [] : [{ id: "how", title: words.how, onSelect: tell }]);
  app.open("person");
  if (ended()) await tell();
}

// A long text keeps its beginning and its end: what became of them is told last. The page has room for 21 lines.
const LINES = 21, LINE = 82; // about how many letters a line has
const linesOf = text => text.split("\n\n").reduce((sum, part) => sum + Math.ceil(part.length / LINE) + 1, -1);

function fit(text) {
  if (linesOf(text) <= LINES) return text;
  const left = text.replace(/([\p{L}\p{M}\d)\]"”»%]{3}[.!?।]["”»]?)(?=\s+["“«¿¡]?[\p{Lu}\p{Lo}\d])/gu, "$1\u0001").split("\u0001"); // sentences
  let head = left.shift(), tail = "";
  while (left.length && linesOf(head + left[0]) <= 9) head += left.shift();
  const all = () => [head, "…", tail.trim()].filter(Boolean).join("\n\n");
  for (let more; left.length; tail = more) {
    more = left[left.length - 1] + tail;
    if (linesOf(`${head}\n\n…\n\n${more.trim()}`) > LINES) return all();
    left.pop();
  }
  return head + tail;
}

// The introduction of their page in Wikipedia, in the app's language if it says enough there, and whose text and photo it is.
async function story(r) {
  const sites = [...new Set([app.language.slice(0, 2), "en"])];
  const { entities } = await getJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=sitelinks&sitefilter=${sites.map(site => site + "wiki").join("%7C")}&ids=${r.id}`);
  let best = "";
  for (const site of sites) {
    const title = entities?.[r.id]?.sitelinks?.[site + "wiki"]?.title;
    if (!title || best.length > 350) continue;
    const { query } = await getJson(`https://${site}.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&prop=extracts&exintro=1&explaintext=1&redirects=1&titles=${encodeURIComponent(title)}`);
    const text = readable((query?.pages?.[0]?.extract ?? "").replace(/\s*\n\s*/g, "\n\n"));
    if (text.length > best.length) best = text;
  }
  return [fit(best), [best ? words.text : "", r.by ? put(words.photo, { by: r.by }) : ""].filter(Boolean).join("  ·  ")];
}

// On the page with the whole cast: photos from your own server for those the X-Ray server has none to show of.
async function findPhotos() {
  const { cast = [], title } = read.get(video?.id) ?? {}, left = cast.filter(p => !p.photo && !p.sought).slice(0, 30);
  const work = async () => {
    for (let p; (p = left.shift()) && app.get("view") === "cast"; ) {
      p.sought = true;
      const there = await find(p, title).catch(() => null);
      if (!there?.ImageTags?.Primary) continue;
      p.photo = app.image(there, "Primary");
      app.refresh("cast");
    }
  };
  await Promise.all([work(), work(), work()]);
}

// An actor's page over the video, with what your own server knows.
let profile = ""; // whose is open
let titles = [];
app.list("titles", () => titles);
app.list("movies", () => titles.filter(t => t.Type === "Movie"));
app.list("shows", () => titles.filter(t => t.Type === "Series"));

const titlesWith = async (id, limit) => (await app.jellyfin("/Items", { personIds: id, recursive: true, includeItemTypes: "Movie,Series", sortBy: "PremiereDate", sortOrder: "Descending", limit })).Items ?? [];

// Somebody as your own server has them, if it does.
async function find(p, title) {
  if (p.person) return { Id: p.person };
  let same = [];
  for (const searchTerm of new Set([p.name, p.name.replace(/[^\p{L}\p{N}\s]/gu, "")])) { // again without commas and full stops
    const { Items = [] } = await app.jellyfin("/Persons", { searchTerm, limit: 5 });
    same = Items.filter(q => plain(q.Name) === plain(p.name));
    if (same.length) break;
  }
  if (same.length > 1) { // two people can have the same name
    for (const q of same) if ((await titlesWith(q.Id, 100)).some(t => t.Name === title)) return q;
  }
  return same[0];
}

// When they were born. brief is for the card: no place, and only the years of somebody who died.
function life(item, brief) {
  const [from, to] = [item.PremiereDate, item.EndDate].map(t => /^(\d{4})-(\d\d)-(\d\d)/.exec(t ?? "")?.slice(1).map(Number));
  const place = item.ProductionLocations?.[0] ?? "";
  if (!from) return brief ? "" : place;
  const now = new Date(), end = to ?? [now.getFullYear(), now.getMonth() + 1, now.getDate()];
  const age = end[0] - from[0] - (end[1] < from[1] || (end[1] === from[1] && end[2] < from[2]) ? 1 : 0);
  const day = ([y, m, d]) => put(words.day, { d: d === 1 ? words.first ?? 1 : d, month: words.months.split(" ")[m - 1], y });
  if (brief) return to ? put(words.died, { from: from[0], to: to[0], age }) : put(words.brief ?? words.born, { day: day(from), age });
  return [to ? put(words.died, { from: day(from), to: day(to), age }) : put(words.born, { day: day(from), age }), place].filter(Boolean).join(" · ");
}

// The app has no letters for Japanese, Chinese and Korean and shows empty boxes instead. Biographies often have a name in them in brackets, so that one
// goes, with what belongs to it. A text that is mostly written that way isn't shown at all.
const EAST = "\\u1100-\\u11ff\\u3000-\\u318f\\u31f0-\\u31ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff\\uff00-\\uffef";
const EASTERN = new RegExp(`[${EAST}](?:[${EAST}\\s·]*[${EAST}])?`, "g");
function readable(text) {
  const whole = (text ?? "").trim(), rest = whole.replace(EASTERN, "");
  if (rest === whole) return whole;
  if (rest.replace(/[^\p{L}]/gu, "").length < whole.length / 2) return "";
  return rest.replace(/\([^()]*\)/g, part => part.replace(/[\p{L} ]+:\s*(?=[,;/)])/gu, "").replace(/(?:[,;/]\s*)+(?=[,;/)])/g, "").replace(/\(\s*[,;/]\s*/, "(").replace(/\(\s+|\s+(?=\))/g, m => m.trim()))
    .replace(/\s*\(\s*\)/g, "").replace(/ {2,}/g, " ").replace(/ +(?=[,.;)])/g, "").trim();
}

// What the open card shows about somebody: {life, bio, films: [{name, poster}]}. bio only if there are no films.
const facts = new Map();

// The programmes people are only guests in say little about them.
const GUEST = /\b(late night|(tonight|late|daily|late late) show|talk show|live!|live with|saturday night live|awards?|ceremony|making of|behind the scenes|tribute to|national theatre|actors on actors|top gear|family feud|jimmy kimmel|graham norton|ellen degeneres|kelly clarkson|jennifer hudson|drag race)\b/i;

// Where you may know them from: what was last watched here, then what their biography names, then the best known.
function pick(found, bio) {
  const today = new Date().toISOString(), text = bio.toLowerCase(), names = new Set();
  const known = t => (t.CommunityRating ?? 0) + (t.ImageTags.Logo ? 2 : 0), last = t => t.UserData.LastPlayedDate ?? "";
  const rank = t => (t.UserData?.Played ? 2 : t.Name.length > 3 && text.includes(t.Name.toLowerCase()) ? 1 : 0);
  return found.filter(t => t.ImageTags?.Primary && !names.has(t.Name) && names.add(t.Name) && !(t.PremiereDate > today) && !GUEST.test(t.Name))
    .map(t => ({ t, rank: rank(t) }))
    .sort((a, b) => b.rank - a.rank || (a.rank === 2 ? last(b.t).localeCompare(last(a.t)) : known(b.t) - known(a.t)))
    .slice(0, 5).map(({ t }) => ({ name: t.Name, poster: app.image(t, "Primary") }));
}

// Reads that for everybody in the scene, two at a time.
async function learnAbout(people) {
  const now = read.get(video?.id)?.title, left = people.filter(p => !facts.has(p.name)).slice(0, 10);
  if (facts.size > 100) facts.clear();
  for (const p of left) facts.set(p.name, {});
  const know = (p, more) => {
    facts.set(p.name, more);
    if (scene.some(q => q.name === p.name)) draw();
  };
  const work = async () => {
    for (let p; (p = left.shift()); ) {
      try {
        const id = (await find(p, now))?.Id;
        if (!id) continue;
        const item = await app.jellyfin("/Items/" + id), bio = readable(item.Overview), about = { life: life(item, true) };
        if (!p.photo && item.ImageTags?.Primary) p.photo = app.image(item, "Primary");
        know(p, about);
        const films = pick(await titlesWith(id, 200), bio);
        know(p, films.length ? { ...about, films } : { ...about, bio });
      } catch (e) {
        facts.delete(p.name); // another time
      }
    }
  };
  await Promise.all([work(), work()]);
}

function fillTitles(found) {
  titles = found;
  ["titles", "movies", "shows"].forEach(list => app.refresh(list));
}

async function actor(p) {
  const open = () => profile === p.name;
  profile = p.name;
  const face = p.photo || (p.character && !p.role ? p.character.picture : "") || ""; // a character nobody speaks has only its own picture
  app.set({ name: p.name, role: p.role ?? "", photo: face, life: "", bio: "", nothing: "", story: "", source: "", reading: "yes" });
  fillTitles([]);
  app.open("person");
  try {
    const id = (await find(p, read.get(video?.id)?.title))?.Id;
    if (id) {
      const some = titlesWith(id, 20); // all of them take longer
      some.catch(() => {});
      const item = await app.jellyfin("/Items/" + id);
      if (open()) app.set({ photo: item.ImageTags?.Primary ? app.image(item, "Primary") : face, life: life(item), bio: readable(item.Overview) });
      for (let found = await some; open(); found = await titlesWith(id, 100)) {
        app.set("reading", "");
        fillTitles(found);
        if (found.length !== 20) break;
      }
    }
  } catch (e) {
    console.warn("no page for " + p.name + ": " + e.message);
  }
  if (open()) app.set({ reading: "", nothing: titles.length ? "" : words.nothing });
}

app.on("playback", now => {
  const started = now.state !== "stopped" && video?.id !== now.id;
  video = now.state === "stopped" ? null : now;
  if (!video || started || (over && now.state === "playing" && Date.now() - opened > 1500)) finish();
  app.set("ready", video?.id ? "yes" : "");
  if (now.state === "playing") begun = now.id;
  if (now.state === "paused" && begun === now.id && !paused) pictureAhead(now);
  if (!started || !video?.id) return;
  server = drawnBy = "";
  missed = 0;
  if (Date.now() - (read.get(now.id)?.at ?? Infinity) > 600000) forget(now.id);
  itemOf(now.id).catch(() => {});
  if (app.settings.get("early") !== false) findReals(now.id);
  if (app.settings.get("early") !== false) castOf(now.id).then(c => console.log(`${now.title}: ${c.cast.length} people, ${c.spots.length} spots known`)).catch(e => console.warn("no cast yet: " + e.message));
});

async function picture(second, wanted = () => true) {
  await wait(Math.max(0, asked + EVERY - Date.now()));
  if (!wanted()) return null;
  asked = Date.now();
  return second === undefined ? app.player.picture() : app.player.picture(second);
}

// The app needs a while for a picture, so it is asked as soon as the video is paused. Nothing is sent before somebody presses X-Ray.
async function pictureAhead({ id, position }) {
  const still = () => video?.id === id && video.state === "paused" && video.position === position;
  await wait(400); // not while somebody jumps to another place
  if (!still() || paused || (ahead?.id === id && ahead.at === position) || Date.now() - asked < EVERY) return;
  ahead = { id, at: position, shown: picture() };
  ahead.shown.catch(() => {});
}

async function who(id, { image, position }) {
  for (let again = false; ; again = true) {
    const { key } = await castOf(id, true);
    if (!key) throw new Error("no server");
    try {
      const told = await ask("/look", { title: key, image, at: position, length: video?.duration, soon: true, maybe: true });
      if (told.anime || !drawnBy || told.from === drawnBy) missed = 0;
      else if (++missed < 3) return { position, from: told.from, people: [], faces: 0, known: 0, anime: true, more: true, voices: true }; // the one that knows this anime was only busy: it is asked again
      else drawnBy = "";
      return { position, ...told };
    } catch (e) {
      if (again || e.message !== "unknown title") throw e;
      forget(id);
    }
  }
}

// Where somebody was found around here, in a video of the same length, the closest first.
function spotsAt(id, at, before, after = before) {
  const far = s => Math.abs(s.second - at);
  return (read.get(id)?.spots ?? []).filter(s => Math.abs(s.length - video?.duration) <= 2 && far(s) <= (s.second < at ? before : after)).sort((a, b) => far(a) - far(b));
}

// Who that was. at: the seconds they were found at, the closest first.
function listed(id, at) {
  const cast = new Map((read.get(id)?.cast ?? []).map(p => [p.name, p])), people = new Map();
  for (const { second, names } of spotsAt(id, at, BEFORE, AFTER)) {
    for (const name of names.filter(n => !isDenied(id, n, second))) {
      if (people.has(name)) people.get(name).at.push(second);
      else people.set(name, known({ name, at: [second] }, cast.get(name)));
    }
  }
  return [...people.values()];
}

// The check is done: those on the screen go first. Whoever the list only had for this very picture but isn't in it leaves, the rest of the
// scene stays. If the cards have been there for a while, nobody changes places any more.
function corrected(found, { more, faces, position }, since) {
  const here = second => Math.abs(second - position) <= 1;
  const names = new Set(found.map(called)), place = p => scene.findIndex(q => called(q) === called(p));
  for (const p of found) if (scene[place(p)]?.at?.some(here)) p.sure = true; // two saw them
  const stays = p => names.has(called(p)) || more || faces === undefined || !p.at?.every(here);
  if (Date.now() - since > 1500) return [...scene.filter(stays).map(p => found.find(q => called(q) === called(p)) ?? p), ...found.filter(p => place(p) < 0)];
  const order = p => (place(p) < 0 ? scene.length : place(p));
  return [...found.sort((a, b) => order(a) - order(b)), ...scene.filter(p => !names.has(called(p)) && stays(p))];
}

// Adds people from a moment close by. If the likeliest one of a doubt is among them, it was them.
async function join(id, people) {
  const { cast } = await castOf(id), listed = new Map(cast.map(p => [p.name, p])), open = doubts.filter(d => !people.some(p => p.sure !== false && p.name === d.options[0].name));
  let news = doubts.length - open.length;
  doubts = open;
  for (const p of people) {
    if (p.sure === false || isDenied(id, p.name, video?.position)) continue;
    const there = scene.find(q => q.name === p.name);
    if (there?.sure === false) there.sure = true;
    else if (!there) scene.push(known(p, listed.get(p.name)));
    else continue;
    news++;
  }
  if (!news) return;
  app.set({ title: words.scene, busy: "" });
  draw();
  learnAbout(scene);
}

// A cartoon: there is nobody to see, so looking further is no use.
function onlyVoices() {
  if (last?.scene === scene) last.done = true;
  app.set({ busy: "", more: "", title: anybody() ? words.scene : words.voices });
}

// The server may still be learning who plays in a new title. Then it gets the same picture again.
async function askAgain(id, shown, mine) {
  const open = () => turn === mine && video?.id === id && video.state !== "playing";
  try {
    for (let i = 0, told; i < 4 && (!told || (told.more && told.people.length < told.faces)); i++) {
      await wait(i ? 2500 : 1200);
      if (!open()) return;
      told = await within(20000, who(id, shown));
      if (!open()) return;
      console.log(`again: ${told.people.length} of ${told.faces} faces, ${told.known} people known`);
      if (turnsDrawn(id, mine, told) || last?.drawn) return;
      if (told.voices) return onlyVoices();
      await join(id, told.people);
    }
  } catch (e) {
    console.warn("not again: " + e.message);
  }
  if (open() && !last?.drawn) app.set({ busy: "", title: anybody() ? words.scene : words.stranger });
}

// An anime: the server knows some characters by name at once and the main ones by their faces a little later, when it has read their pictures. Until
// then it gets the same picture again, and each answer has everybody it found so far.
const creditOf = from => (scene.some(p => p.character) ? [read.get(video?.id)?.cast?.length ? from : "", words.anilist].filter(Boolean).join(" · ") : from); // a show nobody has a cast list for has only AniList to thank
async function drawnAgain(id, shown, mine, first) {
  const open = () => turn === mine && video?.id === id && video.state !== "playing";
  const soon = seconds => Math.min(20, Math.max(2, Number(seconds) || 3)) * 1000; // the server says when asking again is worth it
  let finished = false;
  for (let i = 0, pause = soon(first); i < 8 && !finished; i++) { // it reads up to forty pictures first, that takes it about a minute
    await wait(pause);
    if (!open()) return;
    let told;
    try {
      told = await within(20000, who(id, shown));
    } catch (e) {
      console.warn("not again: " + e.message);
      pause = 5000; // an answer that didn't come costs one round, not the rest of them
      continue;
    }
    if (!open()) return;
    if (!told.anime && told.voices) return onlyVoices(); // AniList doesn't have it after all, or a server without anime answered
    const { cast, from: source } = await castOf(id), { people } = told.anime ? sorted(told, id, new Map(cast.map(p => [p.name, p]))) : { people: [] };
    const news = people.filter(p => !scene.some(q => called(q) === called(p)) && !isDenied(id, called(p), told.position));
    console.log(`again: ${told.people.length} people, ${news.length} new, ${told.more ? `more to come, in ${told.again ?? "?"} s` : "that's all"}`);
    if (news.length) {
      scene.push(...news);
      if (last?.scene === scene) last.credit = creditOf(source);
      app.set({ title: words.scene, busy: "", credit: creditOf(source) });
      draw();
      learnAbout(scene);
    }
    finished = !told.anime || !told.more;
    pause = soon(told.again);
  }
  if (!open()) return;
  if (finished && last?.scene === scene) last.done = true; // else opening X-Ray here again goes on asking
  app.set({ busy: "", title: anybody() ? words.scene : words.drawn });
}

// The server only found out after its first answer that this is an anime (a film, mostly): from here on the characters of the paused picture come. Whom
// it took for a real face in a drawing until then goes.
function turnsDrawn(id, mine, told) {
  if (!told.anime) return false;
  if (last?.id === id && !last.drawn && last.shown) {
    scene = scene.filter(p => p.character);
    doubts = [];
    Object.assign(last, { scene, doubts, drawn: last.shown, done: false });
    if (!anybody()) app.set({ title: words.looking, busy: "yes" });
    draw();
    drawnAgain(id, last.shown, mine, 2);
  }
  return true;
}

// From this second back to the picture the app gave there is no other whole one. So we get to know how far apart they are in this video.
function went(id, second, position) {
  if (step.id !== id) step = { id, longest: 0 };
  step.longest = Math.max(step.longest, Math.min(10, second - position));
}

// Looks at a few moments around this one, so the others in the scene get a card, too. The app gives the last whole picture before the second it is
// asked for, and in some videos those are eight seconds apart. So each look goes further than the pictures there are already.
async function lookAround(id, at, first, mine) {
  const open = () => turn === mine && video?.id === id && video.state !== "playing";
  const looked = new Set([first]);
  went(id, at, first);
  const next = first + step.longest + 0.5; // probably no new picture before that
  const earlier = away => Math.min(at - away, Math.min(...looked) - 0.1);
  const places = [
    () => Math.max(at + NEAR, Math.min(at + FAR, next)),
    () => (looked.size === 1 && next < at + FAR ? at + FAR : -1), // that was the same picture again
    () => earlier(5),
    () => earlier(10),
  ];
  app.set("more", words.more);
  try {
    for (const place of places) {
      const second = place(), away = Math.round((second - at) * 10) / 10;
      if (second < Math.max(0, at - OLDEST) || second > video.duration) continue;
      const others = spotsAt(id, second, 1).find(s => ![...looked].some(l => Math.abs(l - s.second) < 0.5)); // not what we just found ourselves
      if (others) {
        looked.add(others.second);
        await join(id, others.names.map(name => ({ name })));
        continue;
      }
      const shown = await picture(second, open);
      if (!open()) return;
      went(id, second, shown.position);
      if (looked.has(shown.position)) {
        console.log(`${away} s: picture ${shown.position} again`);
        continue;
      }
      looked.add(shown.position);
      const { people, voices, anime } = await within(20000, who(id, shown));
      if (!open()) return;
      if (turnsDrawn(id, mine, { anime }) || last?.drawn) return;
      if (voices) return onlyVoices();
      console.log(`${away} s: picture ${shown.position}, ${people.map(p => p.name + " " + p.chance).join(", ") || "nobody"}`);
      await join(id, people);
    }
    if (last?.scene === scene) last.done = true;
  } catch (e) {
    console.warn("no more: " + e.message);
  } finally {
    if (turn === mine) app.set("more", "");
  }
}

function show(view) {
  app.set({ view, over: over ? view : "" });
}

async function look(inSkin) {
  if (!video?.id) return;
  const from = Date.now(), id = video.id, mine = ++turn;
  over = inSkin;
  opened = from;
  show("wait");
  const playing = video.state === "playing", early = playing ? picture() : null; // the app takes longer than the pause
  early?.catch(() => {});
  if (playing) {
    paused = true;
    app.player.pause().catch(() => {});
    for (let i = 0; i < 10 && video?.state === "playing"; i++) await wait(40);
  }
  app.set("paused", paused ? "yes" : "");
  const at = video?.position, same = last?.id === id && last.at === at && last.scene.length + last.doubts.length ? last : null; // opened again at the same spot
  if (!same) castOf(id, true).catch(() => {}); // while the picture is taken
  if (turn !== mine) return;
  scene = same?.scene ?? [];
  doubts = same?.doubts ?? [];
  app.set({ title: same ? words.scene : words.looking, all: words.all, reals: words.reals, real: words.real, wiki: words.wiki, credit: same?.credit ?? "", notice: same?.notice ?? "", busy: same ? "" : "yes", more: "" });
  let since = 0, checked = Boolean(same); // when the cards from the list came, and whether the picture is checked
  const fromList = () => {
    if (turn !== mine || since || checked) return;
    const people = listed(id, at), { from: source, notice } = read.get(id) ?? {};
    if (!people.length) return;
    since = Date.now();
    scene = people;
    app.set({ title: words.scene, busy: "", credit: source, notice });
    console.log(`from the list in ${since - from} ms: ${people.map(p => `${p.name} (${Math.abs(p.at[0] - at).toFixed(1)} s away)`).join(", ")}`);
    draw();
    learnAbout(scene);
  };
  fromList();
  if (!since) draw();
  show("scene");
  findReals(id);
  if (!over) app.open("main");
  if (same) {
    learnAbout(scene); // whoever is still missing
    if (!same.done) same.drawn ? drawnAgain(id, same.drawn, mine) : lookAround(id, at, same.position, mine);
    return;
  }
  castOf(id, true).then(fromList, () => {});
  let told, blind = true; // until the app has given its picture
  try {
    told = await within(25000, firstLook(id, early ?? (ahead?.id === id && ahead.at === at ? ahead.shown : picture()), () => { blind = false; }));
    const { cast, from: source, notice } = await castOf(id), parts = new Map(cast.map(p => [p.name, p]));
    if (turn !== mine) return;
    const { people, faces = people.length, known: photos } = told;
    told.late = told.anime ? Boolean(told.more) : told.more && people.length < faces && !told.voices; // an anime has voices only, but its characters can still come
    checked = true;
    const { people: sure, unsure } = sorted(told, id, parts);
    scene = corrected(sure, told, since);
    doubts = unsure.filter(d => !scene.some(p => p.name === d.options[0].name)); // whoever is in this scene anyway
    if (told.anime) scene = scene.filter(p => p.character); // the list can only have real people
    const credit = creditOf(source);
    last = { id, at, scene, doubts, credit, notice, position: told.position, done: Boolean(told.voices) && !told.late, drawn: told.anime ? told.shown : null, shown: told.shown };
    app.set({ credit, notice, title: anybody() ? words.scene : told.anime ? (told.late ? words.looking : words.drawn) : told.voices ? words.voices : told.late ? words.looking : photos === 0 && !told.more ? words.nophotos : faces ? words.stranger : words.nobody });
    console.log(`${people.length} of ${faces} faces in ${Date.now() - from} ms, ${told.agreed ? "all agree on the picture" : "picture"} ${told.position} at ${video?.position}: ${people.map(p => p.name + " " + (p.chance ?? "")).join(", ")}`);
  } catch (e) {
    console.warn("no answer: " + e.message);
    if (turn !== mine) return;
    told = null;
    checked = true;
    if (!scene.length) { // else the list's people stay
      const none = /has no pictures/.test(e.message); // that is how this video is, nobody can help there
      app.set("title", none ? words.nopicture : blind ? words.help : servers().length ? words.off : words.address);
      if (blind && !none) help(id);
    }
  }
  app.set("busy", told?.late && !anybody() ? "yes" : "");
  draw();
  app.refresh("cast");
  learnAbout(scene);
  if (told) wait(4000).then(() => turn === mine && complete(id));
  if (told?.late) told.anime ? drawnAgain(id, told.shown, mine, told.again) : askAgain(id, told.shown, mine);
  if (told && !told.voices && (told.known !== 0 || told.more)) lookAround(id, at, told.position, mine);
}

// A skin that shows the cards itself may show nothing at all without any. So it gets a short message, once for each video. The app puts "X-Ray:" in front.
function help(id) {
  if (!over || helped === id) return;
  helped = id;
  app.toast(words.help);
}

async function firstLook(id, picture, came) {
  const shown = await picture;
  came();
  await castOf(id, true);
  const same = spotsAt(id, shown.position, 0.3).find(s => s.homes >= AGREED && !s.names.some(name => isDenied(id, name, s.second))); // this very picture
  if (same && Math.random() >= AGAIN) return { people: same.names.map(name => ({ name, sure: true })), faces: same.names.length, more: false, position: shown.position, shown, agreed: true };
  return { ...(await who(id, shown)), shown };
}

function finish() {
  turn++;
  profile = "";
  doubt = null;
  show("");
  over = false;
  if (paused && video?.state === "paused") app.player.resume().catch(() => {});
  paused = false;
}

app.on("xray", () => look(false)); // the button in the player
app.on("show", () => look(false)); // the same, from a skin
app.on("here", () => look(true));  // the skin shows the cards itself
app.on("open", page => {
  if (page !== "main") return;
  profile = "";
  if (video) return;
  app.set({ view: "scene", title: words.hint, busy: "", more: "" }); // opened from the settings
  app.refresh("scene");
});
app.on("close", () => {
  if (profile) profile = ""; // only the actor's page
  else if (doubt) doubt = null; // or the one to compare faces
  else finish();
});
app.on("done", finish);
app.on("whole", () => show(["cast", "real"].includes(app.get("view")) ? "scene" : "cast")); // Back, too
app.set("skins", "yes"); // this version knows "here"
