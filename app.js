/* L'application : navigation par ancre (#credit, #carte-credit…), pages, recherche, glossaire, favoris. */
{
const $ = (sel, dans = document) => dans.querySelector(sel);
const page = $('#page'), vueCarte = $('#vue-carte'), panneau = $('#panneau'), glossaire = $('#glossaire'), dialogue = $('#recherche'), champ = $('#champ-recherche'), resultats = $('#resultats');
const DONNEES = window.CARTE;

/* ---------- Glossaire : les notions des stations, plus quelques sigles ---------- */
const TERMES = [
  ...STATIONS.flatMap(s => s.notions.map(n => ({ ...n, station: s.id, exemple: s.exemple }))),
  ...DONNEES.glossaire
];
const rangTerme = (terme, station) => TERMES.findIndex(t => t.terme === terme && (!station || t.station === station));
const REPERES = DONNEES.reperes.map(([motif, terme]) => ({ re: new RegExp(`^(?:${motif})$`, 'iu'), rang: rangTerme(terme) }));
const RE_TERMES = new RegExp(`(?<![\\p{L}\\p{N}-])(?:${DONNEES.reperes.map(r => r[0]).join('|')})(?![\\p{L}\\p{N}-])`, 'giu');

/* Souligne les termes du glossaire, une seule fois chacun par page. */
function relier(texte, station, vus) {
  let sortie = '', fin = 0;
  for (const m of texte.matchAll(RE_TERMES)) {
    const { rang } = REPERES.find(r => r.re.test(m[0])), t = TERMES[rang];
    const definiIci = STATION[station]?.notions.some(n => n.terme === t.terme);
    if (vus.has(rang) || definiIci) continue;
    vus.add(rang);
    sortie += esc(texte.slice(fin, m.index)) + `<button type="button" class="mot" data-terme="${rang}" aria-haspopup="dialog">${esc(m[0])}</button>`;
    fin = m.index + m[0].length;
  }
  return sortie + esc(texte.slice(fin));
}

function ouvrirTerme(rang, ancre) {
  const t = TERMES[rang], s = STATION[t.station];
  const voisins = s.notions.map(n => rangTerme(n.terme, s.id)).filter(r => r !== rang).slice(0, 4);
  glossaire.innerHTML = `<div style="${couleurs(s.ligne)}">
    <button type="button" class="fermer" data-action="fermer-glossaire" aria-label="Fermer">${ICONE.croix}</button>
    <h2 id="glossaire-terme">${esc(t.terme)}</h2><p>${esc(t.definition)}</p>
    ${t.exemple ? `<p class="exemple"><b>Exemple.</b> ${esc(t.exemple)}</p>` : ''}
    <a class="lien-station" href="#${s.id}">${pastille(s)}<span>${esc(s.titre)}</span></a>
    <p class="voisins"><span>Notions voisines</span>${voisins.map(r => `<button type="button" class="puce" data-terme="${r}">${esc(TERMES[r].terme)}</button>`).join('')}</p></div>`;
  if (!glossaire.matches(':popover-open')) {
    glossaire.retour = ancre;
    glossaire.showPopover();
    const r = ancre.getBoundingClientRect(), l = glossaire.offsetWidth, h = glossaire.offsetHeight;
    if (innerWidth > 640) {
      glossaire.style.left = Math.min(innerWidth - l - 16, Math.max(16, r.left)) + 'px';
      glossaire.style.top = Math.max(16, r.bottom + h + 12 > innerHeight ? r.top - h - 8 : r.bottom + 8) + 'px';
    } else glossaire.style.left = glossaire.style.top = '';
  }
  glossaire.focus({ preventScroll: true });
}

/* ---------- Favoris : gardés dans ce navigateur, sans compte ---------- */
const CLE = 'carte-finance.favoris';
const lireFavoris = () => { try { return JSON.parse(localStorage.getItem(CLE)).filter(i => STATION[i]); } catch { return memoire; } };
let memoire = [];
function basculerFavori(id) {
  const f = lireFavoris();
  memoire = f.includes(id) ? f.filter(x => x !== id) : [...f, id];
  try { localStorage.setItem(CLE, JSON.stringify(memoire)); } catch { /* stockage refusé : valable jusqu'à la fermeture */ }
  majFavoris();
}
function majFavoris() {
  const f = lireFavoris(), c = $('#compte-favoris');
  c.hidden = !f.length; c.textContent = f.length;
  document.querySelectorAll('[data-favori]').forEach(b => {
    const oui = f.includes(b.dataset.favori);
    b.setAttribute('aria-pressed', oui);
    b.querySelector('span').textContent = oui ? 'Dans vos favoris' : 'Ajouter aux favoris';
  });
}

/* ---------- Petits composants ---------- */
const svgIcone = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICONE = {
  croix: svgIcone('<path d="M6 6l12 12M18 6L6 18"/>'),
  fleche: svgIcone('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  retour: svgIcone('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  carte: svgIcone('<path d="M3 17h5l8-10h5"/><circle cx="12" cy="12" r="3"/>'),
  favori: svgIcone('<path d="M6 3.5h12v17l-6-4.5-6 4.5z"/>'),
  des: svgIcone('<path d="M3 7h4l10 10h4M3 17h4L17 7h4M18 4l3 3-3 3M18 14l3 3-3 3"/>')
};
const pastille = s => `<span class="pastille" style="${couleurs(s.ligne)}">${s.numero}</span>`;
const pastilleLigne = l => `<span class="pastille ronde" style="${couleurs(l.id)}">${l.numero}</span>`;
const boutonFavori = id => `<button type="button" class="bouton discret" data-favori="${id}" aria-pressed="false">${ICONE.favori}<span>Ajouter aux favoris</span></button>`;
const listeCorrespondances = (id, prefixe = '') => `<ul class="corr">${correspondancesDe(id).map(c => `<li><a href="#${prefixe}${c.station.id}">${pastille(c.station)}<span><b>${esc(c.station.titre)}</b>${esc(c.raison)}</span></a></li>`).join('')}</ul>`;
const nb = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;

/* ---------- Schémas ---------- */
const SCHEMAS = {
  etapes: f => `<ol class="etapes n${f.etapes.length}">${f.etapes.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>`,
  barres(f) {
    const max = Math.max(...f.lignes.map(l => l.valeur));
    return `<ul class="barres">${f.lignes.map(l => `<li><span class="nom">${esc(l.nom)}</span><span class="piste"><i style="width:${l.valeur / max * 100}%">${l.part ? `<i style="width:${l.part / l.valeur * 100}%"></i>` : ''}</i></span><b>${esc(l.affiche)}</b></li>`).join('')}</ul>
      ${f.legende ? `<p class="legende"><span class="fonce"></span>${esc(f.legende[0])} <span></span>${esc(f.legende[1])}</p>` : ''}`;
  },
  calcul: f => `<dl class="calcul">${f.lignes.map(([v, n]) => `<div><dt>${esc(n)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`,
  colonnes: f => `<div class="colonnes">${f.colonnes.map(c => `<div><h4>${esc(c.titre)}</h4><ul>${c.lignes.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ul></div>`).join('')}</div>`,
  chemins: f => `<div class="chemins"><p><b>${esc(f.depart[0])}</b><span>${esc(f.depart[1])}</span></p><ul>${f.voies.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ul><p><b>${esc(f.arrivee[0])}</b><span>${esc(f.arrivee[1])}</span></p></div>`,
  courbe: () => `<svg class="courbe" viewBox="0 0 520 300" role="img" aria-label="La satisfaction monte lentement avec les gains. La douleur descend environ deux fois plus vite avec les pertes.">
    <path class="axe" d="M20 130H500M260 14V286"/><path class="trait" d="M40 272C90 262 180 236 260 130C320 88 400 74 480 70"/>
    <text x="500" y="152" text-anchor="end">Gain</text><text x="20" y="120">Perte</text><text x="270" y="28">Satisfaction</text><text x="270" y="282">Douleur</text></svg>`
};
const schema = f => `<figure><figcaption><h3>${esc(f.titre)}</h3><p>${esc(f.sous)}</p></figcaption>${SCHEMAS[f.type](f)}${f.note ? `<p class="note">${esc(f.note)}</p>` : ''}</figure>`;
const tableau = t => `<figure><figcaption><h3>${esc(t.titre)}</h3></figcaption><table><thead><tr>${t.colonnes.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
  <tbody>${t.lignes.map(l => `<tr>${l.map((c, i) => i ? `<td data-l="${esc(t.colonnes[i])}">${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table>${t.note ? `<p class="note">${esc(t.note)}</p>` : ''}</figure>`;

/* ---------- Pages ---------- */
const ligneEnStations = (l, courante) => `<ol class="ligne" style="${couleurs(l.id)}">${stationsDe(l.id).map(s => `<li><a href="#${s.id}" ${s.id === courante ? 'aria-current="page"' : ''}>${esc(s.titre)}</a></li>`).join('')}</ol>`;

let hasard = STATIONS[Math.floor(Math.random() * 36)];
const carteHasard = () => `<div class="hasard" style="${couleurs(hasard.ligne)}"><p class="titre-hasard">${pastille(hasard)} ${esc(hasard.titre)}</p><p class="question">${esc(hasard.question)}</p>
  <p class="actions"><a class="bouton plein" href="#${hasard.id}">Découvrir la réponse</a><button type="button" class="bouton" data-action="hasard">${ICONE.des}<span>Une autre notion</span></button></p></div>`;

function pageAccueil() {
  return `<section class="hero"><div class="intro">
      <p class="chapeau">Votre atlas financier</p>
      <h1 tabindex="-1">La finance est un territoire. Explorez-le.</h1>
      <p class="appel">36 stations, 6 lignes et ${LIENS.length} correspondances pour comprendre comment l’argent circule.</p>
      <p class="actions"><a class="bouton plein grand" href="#carte">Explorer la carte</a><span>Sans inscription</span></p>
      <button type="button" class="faux-champ" data-action="recherche">${svgIcone('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>')}Crédit, inflation, VAN…</button>
    </div>
    <a class="apercu" href="#carte" aria-label="Ouvrir la carte interactive">${dessinerCarte({ vue: { x: 262, y: -5, l: 1190, h: 1005 }, taille: 23, classe: 'majeures', cadrage: 'xMinYMid' })}</a></section>
  <section class="bande"><h2>Les six lignes</h2>
    <ul class="lignes">${LIGNES.map(l => `<li><h3><a href="#carte-${l.id}">${pastilleLigne(l)}${esc(l.nom)}</a></h3><p>${esc(l.question)}</p>${ligneEnStations(l)}</li>`).join('')}</ul></section>
  <section class="bande surprise"><div><h2>Laissez-vous surprendre</h2><p>Une station au hasard, une question. Il n’y a pas d’ordre à suivre.</p><p><a href="#decouvrir">Voir les découvertes thématiques</a></p></div><div data-hasard>${carteHasard()}</div></section>`;
}

function pageStation(s) {
  const l = LIGNE[s.ligne], vus = new Set(), i = STATIONS.indexOf(s), avant = STATIONS[i - 1], apres = STATIONS[i + 1];
  const { x, y } = s.carte;
  const saut = (v, mot) => !v ? '<span></span>' : `<a href="#${v.id}" class="${mot}" style="${couleurs(v.ligne)}">${mot === 'avant' ? ICONE.retour : ''}<span><small>${v.ligne === s.ligne ? 'Station ' : 'Ligne '}${mot === 'avant' ? 'précédente' : 'suivante'}</small><b>${esc(v.titre)}</b></span>${mot === 'apres' ? ICONE.fleche : ''}</a>`;
  return `<article class="fiche" style="${couleurs(s.ligne)}">
    <nav class="fil" aria-label="Stations de la ligne ${l.numero}"><a class="nom-ligne" href="#carte-${l.id}">${pastilleLigne(l)}${esc(l.nom)}</a>${ligneEnStations(l, s.id)}</nav>
    <div class="deux">
      <header><p class="numero">Station ${s.numero}</p><h1 tabindex="-1">${esc(s.titre)}</h1>
        <p class="question">${esc(s.question)}</p><p class="definition">${relier(s.definition, s.id, vus)}</p>
        <p class="actions">${boutonFavori(s.id)}</p></header>
      <aside><a class="vignette" href="#carte-${s.id}">${dessinerCarte({ vue: { x: x - 250, y: y - 165, l: 500, h: 330 }, choisie: s.id, taille: 19 })}<span class="legende-vignette">${ICONE.carte}Voir sur la carte</span></a>
        <h2>Correspondances</h2>${listeCorrespondances(s.id)}</aside>
      <div class="corps">
        <section><h2>Les notions importantes</h2><dl class="notions">${s.notions.map(n => `<div><dt><button type="button" class="mot" data-terme="${rangTerme(n.terme, s.id)}" aria-haspopup="dialog">${esc(n.terme)}</button></dt><dd>${relier(n.definition, s.id, vus)}</dd></div>`).join('')}</dl></section>
        <p class="concret"><b>Concrètement</b>${relier(s.exemple, s.id, vus)}</p>
        ${(s.schemas || []).map(schema).join('')}${s.tableau ? tableau(s.tableau) : ''}
        ${s.piege ? `<section class="piege"><h2>Le piège fréquent</h2><p><b>${esc(s.piege.titre)}.</b> ${relier(s.piege.texte, s.id, vus)}</p></section>` : ''}
        ${s.montreal ? `<section class="montreal"><h2>À Montréal</h2><p>${relier(s.montreal, s.id, vus)}</p></section>` : ''}
        <p class="sources">${esc(l.sources)}</p>
      </div>
    </div>
    <nav class="sauts" aria-label="Stations voisines">${saut(avant, 'avant')}${saut(apres, 'apres')}</nav></article>
    <a class="bouton plein flottant" href="#carte-${s.id}">${ICONE.carte}<span>Voir sur la carte</span></a>`;
}

const pageDecouvrir = () => `<section class="bande tete"><h1 tabindex="-1">Découvrir</h1><p class="appel">Des suggestions, jamais des obligations. Entrez où vous voulez, sortez quand vous voulez.</p><div data-hasard>${carteHasard()}</div></section>
  <section class="bande"><h2>Découvertes thématiques</h2><ul class="parcours">${PARCOURS.map(p => `<li><h3>${esc(p.titre)}</h3><p>${esc(p.texte)}</p>
    <ol>${p.etapes.map(([id, t]) => `<li style="${couleurs(STATION[id].ligne)}"><a href="#${id}">${esc(STATION[id].titre)}</a><span>${esc(t)}</span></li>`).join('')}</ol>
    <a class="bouton" href="#trajet-${p.id}">${ICONE.carte}<span>Voir ce trajet sur la carte</span></a></li>`).join('')}</ul></section>`;

function pageFavoris() {
  const f = lireFavoris().map(i => STATION[i]);
  return `<section class="bande tete"><h1 tabindex="-1">Mes favoris</h1><p class="appel">${f.length ? `${nb(f.length, 'station')} dans ce navigateur, sans compte.` : 'Aucune station pour l’instant. Le bouton « Ajouter aux favoris » se trouve sur chaque station. Rien à créer, tout reste dans ce navigateur.'}</p>
    ${f.length ? `<ul class="favoris">${f.map(s => `<li style="${couleurs(s.ligne)}"><a href="#${s.id}">${pastille(s)}<span><b>${esc(s.titre)}</b>${esc(s.definition)}</span></a><button type="button" class="bouton discret" data-retirer="${s.id}" aria-label="Retirer ${esc(s.titre)} des favoris">${ICONE.croix}</button></li>`).join('')}</ul>` : `<p class="actions"><a class="bouton plein" href="#carte">Explorer la carte</a></p>`}</section>`;
}

/* ---------- La vue Explorer et son panneau ---------- */
const petit = matchMedia('(max-width: 760px)');
let minuterie = 0;
const explorateur = creerExplorateur({
  plan: $('#plan'), bulle: $('#bulle'),
  margeDroite: () => !petit.matches && !panneau.hidden ? panneau.offsetWidth + 16 : 0,
  margeBas: () => petit.matches && !panneau.hidden ? panneau.offsetHeight : 0,
  surStation: (id, clavier) => { versPanneau = clavier; aller('carte-' + id); },
  surOuvrir: id => aller(id),
  surLien: montrerLien,
  surVide: () => { if (!panneau.hidden) aller('carte'); }
});
let versPanneau = false;

$('#filtres').innerHTML = `<a href="#carte" data-filtre="">Toutes les lignes</a>` + LIGNES.map(l => `<a href="#carte-${l.id}" data-filtre="${l.id}">${pastilleLigne(l)}${esc(l.nom)}</a>`).join('');

const fermerPanneau = '<a class="fermer" href="#carte" aria-label="Fermer le panneau">' + ICONE.croix + '</a>';
function ouvrirPanneau(html, ligne) {
  panneau.innerHTML = fermerPanneau + html;
  panneau.style.cssText = ligne ? couleurs(ligne) : '';
  panneau.hidden = false;
  panneau.scrollTop = 0;
  majFavoris();
}
const panneauStation = s => `<p class="numero">Station ${s.numero}, ${esc(LIGNE[s.ligne].nom)}</p><h2 tabindex="-1">${esc(s.titre)}</h2><p class="definition">${esc(s.definition)}</p>
  <p class="puces">${s.notions.map(n => `<button type="button" class="puce" data-terme="${rangTerme(n.terme, s.id)}" aria-haspopup="dialog">${esc(n.terme)}</button>`).join('')}</p>
  <p class="actions"><a class="bouton plein" href="#${s.id}">Ouvrir la station</a>${boutonFavori(s.id)}</p>
  <h3>${nb(correspondancesDe(s.id).length, 'correspondance')}</h3>${listeCorrespondances(s.id, 'carte-')}`;
const panneauLigne = l => `<p class="numero">Ligne ${l.numero}</p><h2 tabindex="-1">${esc(l.nom)}</h2><p class="question">${esc(l.question)}</p><p>${esc(l.resume)}</p>
  <ol class="ligne debout">${stationsDe(l.id).map(s => `<li><a href="#carte-${s.id}">${esc(s.titre)}</a><span>${esc(s.motsCles)}</span></li>`).join('')}</ol>`;
const panneauTrajet = p => `<p class="numero">Découverte thématique</p><h2 tabindex="-1">${esc(p.titre)}</h2><p>${esc(p.texte)}</p>
  <ol class="etapes-trajet">${p.etapes.map(([id, t]) => `<li style="${couleurs(STATION[id].ligne)}"><a href="#carte-${id}">${pastille(STATION[id])}<span><b>${esc(STATION[id].titre)}</b>${esc(t)}</span></a></li>`).join('')}</ol>`;

function montrerLien(i) {
  const l = LIENS[i], [a, b] = l.entre.map(e => STATION[e]);
  ouvrirPanneau(`<p class="numero">Correspondance</p><h2 tabindex="-1">${esc(a.titre)} et ${esc(b.titre)}</h2><p class="definition">${esc(l.raison)}</p>
    <ul class="corr">${[a, b].map(s => `<li><a href="#carte-${s.id}">${pastille(s)}<span><b>${esc(s.titre)}</b>${esc(LIGNE[s.ligne].nom)}</span></a></li>`).join('')}</ul>`);
  explorateur.montrer({ lien: i });
}

function vueExplorer(cle) {
  const station = STATION[cle], ligne = LIGNE[cle], parcours = cle.startsWith('trajet-') && PARCOURS.find(p => p.id === cle.slice(7));
  const premiere = explorateur.afficher();
  document.querySelectorAll('[data-filtre]').forEach(a => a.dataset.filtre === (ligne ? cle : station || parcours ? null : '') ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  if (station) ouvrirPanneau(panneauStation(station), station.ligne);
  else if (ligne) ouvrirPanneau(panneauLigne(ligne), ligne.id);
  else if (parcours) ouvrirPanneau(panneauTrajet(parcours));
  else panneau.hidden = true;
  explorateur.montrer({ station: station?.id, ligne: ligne?.id, parcours });
  /* Un court délai laisse le temps au double-clic d'arriver avant que la carte bouge. */
  clearTimeout(minuterie);
  minuterie = setTimeout(() => {
    if (vueCarte.hidden) return;
    const douceur = { doux: !premiere };
    if (station) explorateur.cadrer([station, ...correspondancesDe(station.id).map(c => c.station)].map(s => s.carte), petit.matches ? { ...douceur, kMin: .62, kMax: .62 } : { ...douceur, kMin: .6 });
    /* Sur téléphone, on montre le début de la ligne à une taille lisible plutôt que la ligne entière. */
    else if (ligne) explorateur.cadrer(stationsDe(ligne.id).slice(0, petit.matches ? 3 : 6).map(s => s.carte), petit.matches ? { ...douceur, kMin: .62, kMax: .62 } : douceur);
    else if (parcours) explorateur.cadrer(parcours.etapes.map(e => STATION[e[0]].carte), douceur);
    if (station && petit.matches) explorateur.garderVisible(station.id);
  }, premiere ? 0 : 260);
  return station ? `${station.titre} sur la carte` : ligne ? ligne.nom : parcours ? parcours.titre : 'La carte';
}

/* ---------- Recherche ---------- */
const simple = t => t.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’']/g, ' ').toLowerCase();
const INDEX = [
  ...STATIONS.map(s => ({ genre: 'station', s, href: s.id, titre: s.titre, sous: s.definition, n: simple(s.titre), reste: simple([s.definition, s.question, s.motsCles].join(' ')) })),
  ...TERMES.map((t, i) => ({ genre: 'notion', s: STATION[t.station], href: t.station, terme: i, titre: t.terme, sous: t.definition, n: simple(t.terme), reste: simple(t.definition) })),
  ...PARCOURS.map(p => ({ genre: 'parcours', href: 'trajet-' + p.id, titre: p.titre, sous: p.texte, n: simple(p.titre), reste: simple(p.etapes.map(e => e[1]).join(' ')) }))
];
function chercher(q) {
  const mots = simple(q).split(/\s+/).filter(m => m.length > 1 || /\d/.test(m));
  if (!mots.length) return [];
  const debut = (texte, m) => (' ' + texte.replace(/[^a-z0-9]+/g, ' ')).includes(' ' + m);
  return INDEX.map(e => {
    let note = 0;
    for (const m of mots) { const p = debut(e.n, m) ? 10 : e.n.includes(m) ? 5 : debut(e.reste, m) ? 2 : 0; if (!p) return null; note += p; }
    if (e.n === simple(q).trim()) note += 20;
    if (e.genre === 'station') note += 1;
    return { ...e, note };
  }).filter(Boolean).sort((a, b) => b.note - a.note).slice(0, 14);
}
const option = (e, i) => `<a role="option" id="opt-${i}" aria-selected="false" href="#${e.href}" ${e.terme != null ? `data-resultat-terme="${e.terme}"` : ''}>${e.s ? pastille(e.s) : `<span class="pastille neutre">${ICONE.carte}</span>`}<span><b>${esc(e.titre)}</b>${esc(e.sous)}</span></a>`;
let choix = -1;
function majRecherche() {
  const q = champ.value.trim(), r = chercher(q);
  let html = '', i = 0;
  if (!q) {
    html = `<p class="groupe">Pour commencer</p>` + ['credit', 'politique-monetaire', 'actifs', 'budget-public'].map(id => INDEX.find(e => e.genre === 'station' && e.href === id)).map(e => option(e, i++)).join('');
  } else if (!r.length) {
    html = `<p class="vide">Rien pour « ${esc(q)} ». Essayez un mot plus court, comme « taux » ou « dette ».</p>`;
  } else {
    const groupes = [['station', 'Stations'], ['notion', 'Notions'], ['parcours', 'Découvertes thématiques']];
    /* Les relations : ce qui est relié à la station la plus proche de la recherche. */
    const pivot = r[0].s, reliees = pivot ? correspondancesDe(pivot.id) : [];
    html = groupes.map(([g, nom]) => { const x = r.filter(e => e.genre === g); return x.length ? `<p class="groupe">${nom}</p>` + x.map(e => option(e, i++)).join('') : ''; })
      .sort((a, b) => (b.includes(`>${esc(r[0].titre)}<`) ? 1 : 0) - (a.includes(`>${esc(r[0].titre)}<`) ? 1 : 0)).join('');
    if (pivot) html += `<p class="groupe">Relié à ${esc(pivot.titre)}</p>` + reliees.map(c => option({ href: c.station.id, s: c.station, titre: c.station.titre, sous: c.raison }, i++)).join('');
  }
  resultats.innerHTML = html;
  resultats.scrollTop = 0;
  /* Les identifiants suivent l'ordre affiché. */
  resultats.querySelectorAll('[role=option]').forEach((o, n) => { o.id = 'opt-' + n; });
  $('#annonce').textContent = q ? nb(r.length, 'résultat') : '';
  choisir(q && r.length ? 0 : -1);
}
function choisir(i) {
  const o = [...resultats.querySelectorAll('[role=option]')];
  choix = o.length ? Math.max(-1, Math.min(o.length - 1, i)) : -1;
  o.forEach((x, n) => x.setAttribute('aria-selected', n === choix));
  if (choix >= 0) { champ.setAttribute('aria-activedescendant', o[choix].id); o[choix].scrollIntoView({ block: 'nearest' }); } else champ.removeAttribute('aria-activedescendant');
}
function ouvrirRecherche() {
  if (dialogue.open) return;
  if (glossaire.matches(':popover-open')) glossaire.hidePopover();
  dialogue.showModal();
  champ.value = '';
  majRecherche();
  champ.focus();
}
champ.addEventListener('input', majRecherche);
champ.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); choisir(choix + (e.key === 'ArrowDown' ? 1 : -1)); }
  if (e.key === 'Enter') { e.preventDefault(); resultats.querySelectorAll('[role=option]')[Math.max(0, choix)]?.click(); }
});
dialogue.addEventListener('click', e => { if (e.target === dialogue) dialogue.close(); });

/* ---------- Aiguillage ---------- */
let premierAffichage = true, termeEnAttente = null;
function aller(cle) { if (decodeURIComponent(location.hash.slice(1)) === cle) aiguiller(); else location.hash = cle; }

function aiguiller() {
  let cle = decodeURIComponent(location.hash.slice(1));
  /* Les anciennes adresses (#personnelles, #personnelles-3) mènent au bon endroit. */
  const ancienne = cle.match(/^(\w+?)(?:-([1-6]))?$/);
  if (ancienne && LIGNE[ancienne[1]]) cle = ancienne[2] ? stationsDe(ancienne[1])[ancienne[2] - 1].id : 'carte-' + ancienne[1];

  const surCarte = cle === 'carte' || cle.startsWith('carte-') || cle.startsWith('trajet-');
  const s = STATION[cle];
  if (glossaire.matches(':popover-open')) glossaire.hidePopover();
  if (dialogue.open) dialogue.close();
  vueCarte.hidden = !surCarte;
  page.hidden = surCarte;
  document.body.classList.toggle('mode-carte', surCarte);
  $('#bulle').hidden = true;

  let titre;
  if (surCarte) titre = vueExplorer(cle.replace(/^carte-?/, ''));
  else {
    page.innerHTML = s ? pageStation(s) : cle === 'decouvrir' ? pageDecouvrir() : cle === 'favoris' ? pageFavoris() : pageAccueil();
    titre = s ? s.titre : { decouvrir: 'Découvrir', favoris: 'Mes favoris' }[cle];
    scrollTo({ top: 0, behavior: 'instant' });
    const ici = $('.fil [aria-current]', page);
    if (ici) { const bande = ici.closest('ol'); bande.scrollLeft = ici.offsetLeft - bande.clientWidth / 2 + ici.offsetWidth / 2; }
  }
  document.title = titre ? `${titre} · Carte Finance` : 'Carte Finance';
  document.querySelectorAll('[data-onglet]').forEach(a => a.dataset.onglet === (surCarte ? 'carte' : cle) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  majFavoris();

  /* Le focus suit la page, sauf quand on clique dans la carte : il y reste. */
  if (!premierAffichage) {
    if (!surCarte) $('h1', page)?.focus({ preventScroll: true });
    else if (versPanneau || !vueCarte.contains(document.activeElement)) (panneau.hidden ? $('#titre-carte') : $('h2', panneau)).focus({ preventScroll: true });
  }
  versPanneau = premierAffichage = false;
  if (termeEnAttente != null) { const t = termeEnAttente; termeEnAttente = null; const n = page.querySelector(`dt [data-terme="${t}"]`) || $('h1', page); n?.scrollIntoView({ block: 'center' }); if (n) ouvrirTerme(t, n); }
}

document.addEventListener('click', e => {
  const t = e.target;
  const terme = t.closest('[data-terme]'), action = t.closest('[data-action]')?.dataset.action, favori = t.closest('[data-favori]'), retirer = t.closest('[data-retirer]'), resultat = t.closest('#resultats a'), zoom = t.closest('[data-zoom]');
  /* Un lien vers l'adresse courante ne déclenche pas hashchange : on rafraîchit la vue nous-mêmes. */
  const interne = t.closest('a[href^="#"]');
  if (interne && !resultat && !e.ctrlKey && !e.metaKey && interne.getAttribute('href') === (location.hash || '#accueil')) { e.preventDefault(); aiguiller(); }
  if (terme) ouvrirTerme(+terme.dataset.terme, terme);
  if (action === 'recherche') ouvrirRecherche();
  if (action === 'fermer-glossaire') { glossaire.hidePopover(); glossaire.retour?.focus({ preventScroll: true }); }
  if (action === 'hasard') {
    const autres = STATIONS.filter(s => s !== hasard); hasard = autres[Math.floor(Math.random() * autres.length)];
    const zone = t.closest('[data-hasard]'); zone.innerHTML = carteHasard(); $('[data-action=hasard]', zone).focus();
  }
  if (favori) basculerFavori(favori.dataset.favori);
  if (retirer) { basculerFavori(retirer.dataset.retirer); page.innerHTML = pageFavoris(); $('h1', page).focus(); }
  if (resultat) { e.preventDefault(); if (resultat.dataset.resultatTerme) termeEnAttente = +resultat.dataset.resultatTerme; dialogue.close(); aller(resultat.getAttribute('href').slice(1)); }
  if (zoom) explorateur.zoomer(+zoom.dataset.zoom);
  if (t.closest('[data-saut]')) { e.preventDefault(); $('#contenu').focus(); }
  if (t.closest('#toutes')) { const b = $('#toutes'), oui = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', oui); explorateur.basculerTout(oui); }
});
document.addEventListener('keydown', e => {
  const saisie = e.target.closest('input, textarea');
  if ((e.key === '/' && !saisie && !e.ctrlKey && !e.metaKey) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); ouvrirRecherche(); }
  if (e.key === 'Escape' && !vueCarte.hidden && !panneau.hidden && !dialogue.open && !glossaire.matches(':popover-open')) {
    const id = decodeURIComponent(location.hash.slice(7));
    aller('carte');
    if (STATION[id]) explorateur.focus(id);
  }
});
addEventListener('hashchange', aiguiller);
aiguiller();
}
