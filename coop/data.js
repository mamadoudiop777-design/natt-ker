/* Données fictives de la démo « Coopérative d'habitat Kër Jàmm ».
   Tous les chiffres affichés par les pages sont calculés ici à partir de ces listes,
   pour qu'ils restent cohérents entre l'espace bureau et l'espace membre. */
(function () {
  const COOP = {
    nom: "Kër Jàmm",
    nomLong: "Coopérative d'habitat Kër Jàmm",
    siege: "Pikine, Dakar",
    cotisation: 50000,          // F CFA par membre et par mois
    echeanceJour: 10,           // échéance le 10 de chaque mois
    dureeMois: 30,              // janv. 2026 → juin 2028
    moisCourant: 12,            // décembre 2026 = 12e mois
    aujourdhui: "mercredi 9 décembre 2026",
    compte: "Compte bancaire de la coopérative n° •••• 4821",
    wave: "Wave Business « Coop Kër Jàmm » · 77 000 00 00",
    om: "Orange Money marchand · code 000000",
    rib: "SN000 00000 000000000000 48 (RIB fictif)"
  };
  COOP.objectifMembre = COOP.cotisation * COOP.dureeMois; // 1 500 000 F

  // n° · nom · quartier · nombre de mensualités payées depuis janvier · moyen habituel
  const M = [
    ["Ousmane Faye","Pikine Nord",12,"wave"],["Aïda Ndiaye","Thiaroye",12,"om"],["Moussa Diop","Guinaw Rails",11,"wave"],
    ["Fatou Sarr","Pikine Est",12,"wave"],["Cheikh Mbaye","Guédiawaye",12,"vir"],["Mariama Diallo","Keur Massar",12,"om"],
    ["Ibrahima Fall","Pikine Nord",12,"wave"],["Ndèye Seck","Thiaroye",12,"wave"],["Abdoulaye Sow","Yeumbeul",11,"om"],
    ["Coumba Gueye","Diamaguène",12,"wave"],["Mamadou Ba","Guédiawaye",14,"vir"],["Awa Thiam","Pikine Ouest",11,"wave"],
    ["Babacar Ndour","Keur Massar",10,"vir"],["Khadija Cissé","Thiaroye",12,"wave"],["Pape Diouf","Malika",11,"om"],
    ["Rokhaya Kane","Pikine Est",12,"vir"],["Modou Sène","Yeumbeul",12,"wave"],["Seynabou Lo","Guinaw Rails",12,"wave"],
    ["Alioune Camara","Guédiawaye",12,"om"],["Astou Wade","Diamaguène",11,"wave"],["Serigne Touré","Pikine Nord",12,"cash"],
    ["Binta Sy","Keur Massar",10,"wave"],["Lamine Kâ","Thiaroye",12,"om"],["Dieynaba Mbengue","Malika",11,"wave"],
    ["El Hadji Niang","Pikine Ouest",12,"cash"],["Mame Fatou Diagne","Guédiawaye",12,"wave"],["Assane Dieng","Yeumbeul",11,"om"],
    ["Ramatoulaye Faye","Pikine Est",12,"wave"],["Omar Badji","Keur Massar",9,"om"],["Nafissatou Sall","Thiaroye",12,"wave"],
    ["Daouda Sarr","Diamaguène",11,"cash"],["Adji Gaye","Guinaw Rails",12,"wave"],["Malick Diallo","Malika",10,"om"],
    ["Sokhna Mbaye","Pikine Nord",12,"wave"],["Youssou Ndiaye","Guédiawaye",12,"vir"],["Penda Ba","Pikine Ouest",11,"wave"],
    ["Souleymane Diop","Yeumbeul",12,"om"],["Maïmouna Fall","Keur Massar",12,"wave"],["Thierno Sow","Thiaroye",12,"wave"],
    ["Arame Diouf","Pikine Est",11,"om"],["Mansour Seck","Diamaguène",9,"cash"],["Yacine Thiam","Malika",12,"wave"],
    ["Boubacar Cissé","Guédiawaye",12,"vir"],["Fama Ndour","Pikine Nord",11,"wave"],["Ismaïla Gueye","Yeumbeul",10,"om"],
    ["Oumy Sène","Guinaw Rails",12,"wave"],["Aliou Kane","Keur Massar",8,"om"],["Marème Touré","Thiaroye",12,"wave"]
  ].map(([nom, quartier, mois, moyen], i) => ({ n: i + 1, nom, quartier, mois, moyen }));

  const BUREAU = { 5: "Président", 2: "Trésorière", 7: "Secrétaire général", 16: "Commissaire aux comptes" };

  const MOYENS = { wave: "Wave", om: "Orange Money", vir: "Virement", cash: "Espèces" };

  // Déclarations de paiement faites par les membres, pas encore validées par la trésorière.
  // L'argent est déjà arrivé sur le compte de la coopérative : il reste à le pointer.
  const DECLARATIONS = [
    { id: "d1", n: 12, montant: 50000, moyen: "wave", ref: "WV-8K2Q-77LM", date: "9 déc.", preuve: "Capture Wave" },
    { id: "d2", n: 15, montant: 50000, moyen: "om", ref: "OM2612.0918.C44871", date: "8 déc.", preuve: "SMS de confirmation" },
    { id: "d3", n: 13, montant: 100000, moyen: "vir", ref: "VIR 0812-55120", date: "8 déc.", preuve: "Avis de virement (PDF)" }
  ];

  // Derniers reçus émis (paiements validés de décembre), du plus récent au plus ancien.
  const RECUS = [
    { no: 549, date: "8 déc.", n: 46, montant: 50000, moyen: "wave" },
    { no: 548, date: "7 déc.", n: 25, montant: 50000, moyen: "cash" },
    { no: 547, date: "7 déc.", n: 42, montant: 50000, moyen: "wave" },
    { no: 546, date: "6 déc.", n: 21, montant: 50000, moyen: "cash" },
    { no: 545, date: "6 déc.", n: 35, montant: 50000, moyen: "vir" },
    { no: 544, date: "5 déc.", n: 23, montant: 50000, moyen: "om" },
    { no: 543, date: "5 déc.", n: 1, montant: 50000, moyen: "wave" },
    { no: 542, date: "4 déc.", n: 11, montant: 100000, moyen: "vir" }
  ];

  // Dépenses de l'année, payées depuis le compte de la coopérative et approuvées par le bureau.
  const DEPENSES = [
    { date: "juil. → nov.", libelle: "Transport des 5 visites de terrain", montant: 175000 },
    { date: "2 oct.", libelle: "Géomètre : contrôle du bornage à Bayakh", montant: 150000 },
    { date: "janv. → déc.", libelle: "Frais de tenue de compte (12 × 3 000 F)", montant: 36000 }
  ];
  const CAISSE = 100000; // espèces reçues les 6 et 7 déc. (reçus 546 et 548), dépôt en banque prévu le 10 déc.

  const TERRAINS = [
    { lieu: "Bayakh (Rufisque)", date: "15 sept.", m2: 20000, prix: 68000000, statut: "Titre foncier", avis: "ok",
      note: "Bornage contrôlé par le géomètre le 2 oct. Vérification du titre à la Conservation foncière en cours. Contre-visite le 13 déc." },
    { lieu: "Kayar", date: "22 nov.", m2: 30000, prix: 75000000, statut: "Délibération communale", avis: "wait",
      note: "Prix bas, mais pas de titre foncier. Documents demandés au vendeur, pas encore reçus." },
    { lieu: "Déni Biram Ndao (Diamniadio)", date: "18 oct.", m2: 10000, prix: 150000000, statut: "Titre foncier", avis: "no",
      note: "Bien situé, mais le double de l'enveloppe de la coopérative." },
    { lieu: "Sangalkam", date: "30 août", m2: 20000, prix: 70000000, statut: "Bail", avis: "no",
      note: "Une partie du terrain est inondée en hivernage (constat sur place)." },
    { lieu: "Keur Ndiaye Lo", date: "26 juil.", m2: 15000, prix: 105000000, statut: "Délibération communale", avis: "no",
      note: "Pas de titre, et deux personnes revendiquent la même parcelle." }
  ];

  const EVENEMENTS = [
    { date: "Sam. 13 déc.", heure: "8 h", titre: "Contre-visite du terrain de Bayakh", lieu: "Départ devant la mairie de Pikine Nord", inscrits: 21, places: 30 },
    { date: "Sam. 20 déc.", heure: "16 h", titre: "Assemblée générale ordinaire", lieu: "Salle de réunion, Pikine Nord",
      odj: "Vote sur l'offre d'achat à Bayakh · comptes de l'année 2026 · règlement des retards", inscrits: 34, places: 48 },
    { date: "Sam. 10 janv.", heure: "", titre: "Échéance de janvier", lieu: "50 000 F par membre", inscrits: null }
  ];

  const ANNONCES = [
    { date: "4 déc.", titre: "Contre-visite à Bayakh le 13 décembre", texte: "Le géomètre et le notaire viennent avec nous. Inscrivez-vous dans l'application, 30 places dans le car.", canal: "SMS + application", lus: 41 },
    { date: "1er déc.", titre: "Rappel : échéance du 10 décembre", texte: "La cotisation de décembre est de 50 000 F. Payez par Wave, Orange Money, virement ou en espèces auprès de la trésorière.", canal: "SMS", lus: 48 },
    { date: "25 nov.", titre: "Compte rendu de la visite de Kayar", texte: "Le prix est intéressant, mais le terrain n'a pas de titre foncier. Le bureau attend les documents du vendeur avant tout avis.", canal: "Application", lus: 37 }
  ];

  const JOURNAL = [
    { date: "8 déc., 18 h 42", qui: "Aïda Ndiaye (trésorière)", quoi: "Reçu n° 549 validé · Oumy Sène · 50 000 F · Wave" },
    { date: "7 déc., 11 h 05", qui: "Aïda Ndiaye (trésorière)", quoi: "Espèces saisies · El Hadji Niang · 50 000 F · reçu n° 548" },
    { date: "4 déc., 20 h 10", qui: "Ibrahima Fall (secrétaire)", quoi: "Annonce envoyée à 48 membres : contre-visite à Bayakh" },
    { date: "2 déc., 09 h 30", qui: "Cheikh Mbaye (président)", quoi: "Visibilité confirmée : totaux agrégés seulement" }
  ];

  // ---- État de la démo, gardé dans ce navigateur seulement (si le navigateur le permet) ----
  const KEY = "coop-demo-v1";
  let S = { valides: [], rejetes: [], cash: [], declMembre: [], annonces: [], journal: [], prochainRecu: 550 };
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
  // Relit l'état enregistré (utile quand l'espace membre et l'espace bureau sont ouverts dans deux onglets).
  function sync() { try { const raw = localStorage.getItem(KEY); if (raw) Object.assign(S, JSON.parse(raw)); } catch (e) {} }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); }

  const fmt = (n) => Math.round(n).toLocaleString("fr-FR").replace(/[\u202f\u00a0 ]/g, "\u00a0") + "\u00a0F";
  const pct = (a, b) => (b ? (100 * a / b) : 0).toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + "\u00a0%";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const membre = (n) => M[n - 1];

  // Toutes les déclarations en attente : celles du jeu de données + celles faites dans l'espace membre.
  function enAttente() {
    return DECLARATIONS.concat(S.declMembre).filter((d) => !S.valides.includes(d.id) && !S.rejetes.includes(d.id));
  }
  function moisPayes(n) {
    let mois = membre(n).mois;
    DECLARATIONS.concat(S.declMembre).forEach((d) => { if (d.n === n && S.valides.includes(d.id)) mois += d.montant / COOP.cotisation; });
    S.cash.forEach((c) => { if (c.n === n) mois += c.montant / COOP.cotisation; });
    return mois;
  }
  // Indicateurs calculés, jamais écrits à la main.
  function stats() {
    const c = COOP.cotisation, mc = COOP.moisCourant;
    const rows = M.map((m) => ({ ...m, payes: moisPayes(m.n) }));
    const totalMois = rows.reduce((s, r) => s + r.payes, 0);
    const encaisse = totalMois * c;
    const aJour = rows.filter((r) => r.payes >= mc - 1).length;           // à jour = novembre payé
    const decPayes = rows.filter((r) => r.payes >= mc).length;            // décembre déjà payé
    const retards = rows.filter((r) => r.payes < mc - 1);
    const arrieres = retards.reduce((s, r) => s + (mc - 1 - r.payes) * c, 0);
    const echuesPayees = rows.reduce((s, r) => s + Math.min(r.payes, mc - 1), 0);
    const depenses = DEPENSES.reduce((s, d) => s + d.montant, 0);
    const caisse = CAISSE + S.cash.reduce((s, x) => s + x.montant, 0);
    const attente = enAttente().reduce((s, d) => s + d.montant, 0);
    // Le relevé bancaire contient déjà les paiements déclarés en attente (ils sont arrivés sur le compte).
    const encaisseInitial = M.reduce((s, m) => s + m.mois, 0) * c;
    const releve = encaisseInitial - CAISSE - depenses
      + DECLARATIONS.reduce((s, d) => s + d.montant, 0) + S.declMembre.reduce((s, d) => s + d.montant, 0);
    const solde = encaisse - depenses - caisse + attente;                  // solde attendu d'après les reçus
    return { rows, totalMois, echuesPayees, encaisse, aJour, decPayes, retards, arrieres, depenses, caisse, attente, releve, solde,
      objectif: M.length * COOP.objectifMembre, attenduFinNov: M.length * (mc - 1) * c, attenduDec: M.length * c };
  }
  function log(qui, quoi) {
    const d = new Date();
    const h = d.getHours() + " h " + String(d.getMinutes()).padStart(2, "0");
    S.journal.unshift({ date: "aujourd'hui, " + h, qui, quoi }); save();
  }

  window.COOPDEMO = { COOP, M, BUREAU, MOYENS, DECLARATIONS, RECUS, DEPENSES, TERRAINS, EVENEMENTS, ANNONCES, JOURNAL,
    S, sync, save, reset, fmt, pct, esc, membre, enAttente, moisPayes, stats, log };
})();
