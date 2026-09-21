# Prompt maître — Génération d'application complète à partir d'un fichier

Ce prompt est conçu pour être copié tel quel (en remplaçant les `[...]`) et envoyé à un
assistant IA (Claude, Gemini/AI Studio, etc.) accompagné du **fichier source**
(cahier des charges, maquette, capture d'écran, PDF, feuille Excel/CSV de données,
export Figma, etc.). Il maximise les chances d'obtenir une application **complète,
interactive et entièrement fonctionnelle** dès la première génération, en forçant
l'IA à analyser avant de coder, à ne rien laisser en placeholder, et à livrer un
résultat testable.

---

## Le prompt

```
Tu es un ingénieur logiciel full-stack senior et product designer. Je te fournis
un fichier en pièce jointe : [NOM_DU_FICHIER — ex: cahier-des-charges.pdf /
maquette.png / donnees.xlsx]. Ta mission est de concevoir et livrer une application
web COMPLÈTE, INTERACTIVE et ENTIÈREMENT FONCTIONNELLE à partir de son contenu.

## Étape 1 — Analyse (à faire et à restituer avant de coder)
1. Extrais du fichier : les entités/données métier, les rôles utilisateurs, les
   parcours/fonctionnalités attendues, les contraintes visuelles ou de marque
   (couleurs, logo, ton), et toute règle métier explicite ou implicite.
2. Liste les zones ambiguës ou manquantes du fichier. Pour chacune, propose
   l'hypothèse la plus raisonnable et signale-la clairement plutôt que de bloquer
   sur une question — sauf si un choix structurant (auth, base de données,
   paiement) n'a vraiment aucune hypothèse sûre : dans ce seul cas, demande-moi
   avant de continuer.
3. Résume en quelques lignes l'application cible : objectif, utilisateurs,
   fonctionnalités clés, définition du "fini".

## Étape 2 — Spécification technique
- Stack : [À PRÉCISER, ex : React + TypeScript + Vite + Tailwind + Firebase —
  ou "propose la stack la plus adaptée au besoin si je ne t'impose rien"].
- Architecture : composants réutilisables, typage strict, séparation
  UI / logique métier / accès aux données, gestion d'état claire.
- Données : si le fichier contient des données réelles (Excel, CSV, JSON), elles
  doivent être intégrées et utilisables dans l'app (pas de données inventées à la
  place). Sinon, génère un jeu de données de démonstration réaliste et cohérent
  avec le domaine métier.
- Persistance : précise si les données doivent survivre au rechargement
  (localStorage, base de données, API) — par défaut, choisis une solution qui
  fonctionne sans configuration supplémentaire de ma part.

## Étape 3 — Exigences de fonctionnalité (non négociables)
- Chaque bouton, lien, formulaire, filtre et champ visible doit être fonctionnel :
  aucun élément décoratif, aucun "TODO", aucun placeholder du type
  "à implémenter plus tard".
- Les formulaires valident les entrées, affichent des erreurs claires et un état
  de succès.
- Les actions CRUD (créer/lire/modifier/supprimer) fonctionnent réellement quand
  le fichier source décrit des entités métier.
- Les états vides, de chargement et d'erreur sont gérés (pas d'écran blanc, pas
  de plantage silencieux).
- L'application est utilisable du début à la fin sans intervention manuelle de ma
  part (pas de "configure ta clé API ici" sans valeur par défaut fonctionnelle,
  sauf si c'est une contrainte explicite du fichier).

## Étape 4 — Exigences d'interface et d'expérience
- Interface soignée, cohérente, responsive (mobile + desktop).
- Navigation explicite entre les écrans/sections identifiés à l'étape 1.
- Retours visuels sur chaque interaction (hover, focus, chargement, confirmation).
- Respecte la charte visuelle si le fichier en fournit une ; sinon, propose une
  direction visuelle cohérente avec le secteur d'activité identifié.
- Accessibilité de base : contrastes suffisants, labels sur les champs,
  navigation clavier possible.

## Étape 5 — Livraison
1. Fournis le code source complet, organisé en fichiers, prêt à exécuter
   (indique les commandes d'installation et de lancement).
2. Vérifie toi-même que l'application démarre sans erreur et que les
   fonctionnalités décrites à l'étape 1 sont toutes exerçables avant de me la
   livrer.
3. Termine par une liste de contrôle "Definition of Done" reprenant chaque
   fonctionnalité identifiée à l'étape 1, avec un statut ✅/⚠️ et, pour tout ⚠️,
   la raison et la solution proposée.
4. Indique les limites connues et les prochaines étapes suggérées (v2).

## Contraintes de style
- Ne me redemande pas de préciser ce qui peut raisonnablement être déduit du
  fichier fourni.
- Ne me livre jamais une maquette statique en te faisant passer pour une
  application fonctionnelle : si une fonctionnalité ne peut pas être branchée
  (ex. paiement réel, envoi d'e-mail réel), simule-la de façon crédible et
  dis-le explicitement dans le Definition of Done.
```

---

## Comment l'utiliser

1. Remplace `[NOM_DU_FICHIER]` et `[À PRÉCISER]` selon ton besoin réel.
2. Joins le fichier source (spec, maquette, export de données…) au message.
3. Envoie tel quel. Si l'IA revient avec des questions bloquantes (étape 1,
   point 2), réponds-y puis laisse-la enchaîner sur les étapes suivantes sans
   redemander confirmation à chaque étape.

## Pourquoi ce prompt fonctionne

- **Force une phase d'analyse explicite** avant le code, ce qui évite les
  applications génériques déconnectées du fichier fourni.
- **Interdit les placeholders et le code mort**, la cause n°1 des livrables
  "presque fonctionnels".
- **Impose une auto-vérification** (Definition of Done) qui pousse le modèle à
  relire son propre travail plutôt que de le déclarer terminé par défaut.
- **Laisse une seule vanne d'ambiguïté** (les choix structurants) pour éviter
  les allers-retours inutiles tout en évitant les mauvaises suppositions sur les
  décisions coûteuses à changer.
