# 🧾 Ton assistant comptable IA, gratuit — la feuille de route

*Par @dupflodev. Ce que j'ai mis en place pour ma propre société, dans l'ordre où je le referais. Mise à jour le 29 novembre 2026.*

L'idée : un agent IA qui fait **la saisie et les copier-coller** de ta compta. Il va chercher tes factures, les dépose chez ton comptable, prépare ta TVA. Il ne remplace pas ton expert-comptable : il remplace les heures que tu passes avant lui.

**Il n'y a pas de skill magique.** Tu ne télécharges pas une compta automatique : tu la construis. Chaque passage raté devient une ligne dans la fiche de l'agent, et c'est ça qui, à force, te permet de lui déléguer toute la procédure. Chez moi, la TVA d'octobre s'est terminée à la main ; la prochaine, je compte la lui laisser entière.

Mon installation : **Mistral Vibe** (agent) avec le modèle **GLM 5.3 Flash**, un expert-comptable en ligne (**Dougs**) et un compte pro (**Shine**). Les étapes marchent avec d'autres outils : un agent qui sait lire des fichiers et lancer des commandes, et les sites de ta banque et de ton comptable.

> **Avant de commencer, 3 règles**
>
> 1. L'agent **prépare**, toi tu **valides** : rien n'est envoyé aux impôts sans un contrôle ligne par ligne.
> 2. Il ne touche **jamais** aux coordonnées bancaires.
> 3. Il **s'arrête et te demande** dès qu'un chiffre ne colle pas.

---

## Le prompt « magique » à copier-coller

Il ne fait pas ta compta tout seul : il fait avancer ton agent **étape par étape**, et te dit à chaque fois ce que tu dois faire de ton côté. Remplace ce qui est entre crochets, colle-le dans ton agent (Mistral Vibe, Claude Code, Codex…), et réponds-lui « ok » pour passer à l'étape suivante.

```text
Tu vas devenir mon assistant comptable. Tu prépares, je valide : tu n'envoies rien,
ne paies rien et ne modifies aucune coordonnée bancaire sans mon accord explicite.

Mes outils :
- Logiciel comptable / expert-comptable en ligne : [TON LOGICIEL, ex. Dougs, Pennylane, Indy]
- Compte pro : [TA BANQUE, ex. Shine, Qonto]
- Boîte mail où arrivent les factures : [TA BOÎTE MAIL, ex. Gmail]
- Régime de TVA : [mensuel / trimestriel / franchise en base]

On avance étape par étape. À chaque étape, dis-moi ce que tu as fait, ce qui bloque
et ce que JE dois faire, puis attends mon « ok » avant la suivante.

1. Le dossier : crée un dossier compta/ dans mon second cerveau, avec un registre
   fournisseurs.md et un dossier de travail temporaire pour les pièces.
2. Le navigateur : vérifie que tu peux piloter un navigateur (Playwright).
   Sinon, dis-moi quoi installer et comment.
3. Les accès : explique-moi comment ranger mes mots de passe dans le trousseau de mon
   ordinateur, et écris un petit script pour les lire au moment de la connexion.
   C'est moi qui saisis chaque mot de passe : ne me le demande jamais dans la conversation.
4. L'inventaire : connecte-toi à mon logiciel comptable (et à mon compte pro si besoin),
   liste les opérations des 2 derniers mois qui n'ont pas de justificatif,
   et regroupe-les par fournisseur.
5. Pour chaque fournisseur, trouve où est la facture : dans mes mails (pièce jointe
   ou lien) ou dans son espace client. Note dans le registre : où la trouver, l'adresse
   du site, ce qui bloque (captcha, double authentification) et l'accès à ranger.
6. Donne-moi la liste des accès qu'il me reste à ranger dans le trousseau,
   fournisseur par fournisseur, et attends que je les aie ajoutés.
7. Le test : sur UN seul fournisseur, télécharge la facture, vérifie fournisseur, date
   et montant, dépose-la dans mon logiciel comptable et associe-la au bon paiement
   (montant de la facture = montant de l'opération). Montre-moi une capture comme preuve.
8. La fiche : écris ce qui a marché et ce qui a raté dans une fiche réutilisable
   (une skill par tâche : télécharger les factures, les déposer).
9. Ensuite seulement, étends aux autres fournisseurs, puis propose-moi une passe
   automatique chaque semaine, avec un rapport : ✅ déposée, 📥 récupérée non déposée,
   ⚠️ échec + raison, et la liste des décisions qui me reviennent.
10. La TVA, en dernier, quand tout le reste tourne : reprends les chiffres dans mon
    logiciel comptable (jamais recalculés à la main), remplis la déclaration, compare
    chaque ligne avec le logiciel et arrête-toi avant l'envoi pour que je valide.

Règles permanentes : aucune pièce gardée après le dépôt, aucun mot de passe écrit dans
un fichier ou dans la conversation, et tu t'arrêtes pour me demander dès qu'un chiffre
ne colle pas.
```

La suite détaille chaque étape : l'objectif, l'outil gratuit et le piège que j'ai rencontré.

---

## 1. Le second cerveau — là où vivent ses procédures

- **Objectif :** un dossier où chaque tâche réussie devient une fiche (une *skill*) que l'agent relit la fois suivante.
- **Outil gratuit :** un dossier de fichiers Markdown sur ton ordinateur ([Obsidian](https://obsidian.md) pour les lire confortablement). Une fiche par tâche : `telecharger-factures`, `deposer-compta`, `declaration-tva`, plus un registre des fournisseurs (où se trouve chaque facture).
- **Piège :** écrire les fiches à l'avance. Fais d'abord la tâche avec l'agent, **puis** demande-lui d'écrire ce qui a marché et ce qui a raté. Une fiche vient d'un vrai passage.

## 2. Le navigateur piloté — ses mains

- **Objectif :** que l'agent ouvre des sites, se connecte, clique, télécharge et envoie des fichiers.
- **Outil gratuit :** [Playwright](https://playwright.dev) (open source). J'ai fait écrire par l'agent un petit outil en ligne de commande au-dessus : ouvrir, lire la page, cliquer, remplir, télécharger, déposer un fichier, capturer. Les sessions restent ouvertes entre deux lancements.
- **Piège :** les sites changent. Demande-lui de vérifier une capture d'écran après chaque étape importante, plutôt que de cliquer à l'aveugle.

## 3. Le trousseau — les mots de passe hors des conversations

- **Objectif :** que l'agent se connecte sans que tes mots de passe traînent dans un fichier ou une conversation.
- **Outil gratuit :** le trousseau de ton système (Trousseau d'accès sur Mac). Un seul script `get / set / del`, appelé **au moment de la connexion uniquement**.
- **Piège :** coller un mot de passe dans le chat « juste une fois ». Ajoute-le toi-même au trousseau, avec une saisie masquée. Et active la double authentification partout où c'est possible.

## 4. Le téléchargement des factures — le plus gros gain

- **Objectif :** récupérer chaque mois la facture de chaque fournisseur.
- **Outil gratuit :** ta boîte mail (pièces jointes, liens de reçus) + le navigateur piloté pour les espaces clients (hébergeur, box, téléphone, logiciels).
- **Piège :** les doublons et les mauvaises factures. Pour chaque PDF, l'agent vérifie le fournisseur, la date, le montant et qu'il ne l'a pas déjà. Note dans le registre le mode de chaque fournisseur, et ce qui bloque (captcha, double authentification, espace client qui n'a plus l'historique).

## 5. Le dépôt chez le comptable — au bon endroit

- **Objectif :** déposer chaque facture et l'associer au bon paiement.
- **Outil gratuit :** ton logiciel comptable en ligne, piloté par le navigateur (chez moi Dougs, puis Shine pour rattacher la pièce à la ligne bancaire).
- **Piège :** l'association automatique. Chez moi, une facture s'est accrochée toute seule au paiement d'un autre fournisseur, d'un montant bien différent. Règle : **montant de la facture = montant de l'opération**, sinon on détache. Et une capture comme preuve de chaque dépôt.

## 6. La passe hebdo — qu'il le fasse sans toi

- **Objectif :** chaque semaine, la chaîne complète : récupérer → contrôler → déposer → rapport.
- **Outil gratuit :** la tâche programmée de ton agent (chez moi, une routine Vibe le lundi à 9 h).
- **Piège :** un rapport flou. Exige un tableau : ✅ déposée, 📥 récupérée non déposée, ⚠️ échec + raison, puis la liste des décisions qui te reviennent. Et **ne garde aucune pièce** sur ton disque après le dépôt.

## 7. La déclaration de TVA — sous contrôle

- **Objectif :** reprendre les chiffres du logiciel comptable, remplir la déclaration, payer, ranger les justificatifs.
- **Outil gratuit :** ton espace professionnel impots.gouv.fr, piloté par le navigateur. Les chiffres viennent **du logiciel comptable**, jamais recalculés à la main depuis les factures.
- **Piège :** la mauvaise case. Mon agent a mis un montant dans une ligne voisine ; la comparaison ligne par ligne avec Dougs l'a rattrapé avant l'envoi. Autre piège : **télécharge l'accusé de réception dès la page de confirmation**. Après, il peut mettre des heures à réapparaître.

## 8. La veille — quand une pièce n'est pas encore là

- **Objectif :** que l'agent revienne vérifier tout seul et termine quand la pièce arrive.
- **Outil gratuit :** une tâche programmée temporaire (chez moi toutes les 45 minutes), qui s'arrête dès que c'est fait.
- **Piège :** croire qu'elle trouvera toujours. Mon accusé de réception n'est jamais revenu après 2 heures de veille, et j'ai fini moi-même. Fixe une limite, puis l'agent te passe la main.

---

## Ce qu'il faut savoir avant de te lancer

- **Tes données passent par le modèle.** Factures, montants, pages des impôts : tout ce que l'agent lit part chez le fournisseur du modèle. Sur le plan gratuit de Mistral, tes conversations servent **par défaut** à entraîner ses modèles, et sont gardées tant que tu ne les supprimes pas. Ce que je fais :
  1. **Couper l'entraînement** : Settings → Data & Account Controls → décocher « Enable data sharing ».
  2. **Supprimer la conversation** après chaque passe (elle est effacée après un court délai de grâce, selon Mistral).
  3. Savoir que **la rétention zéro n'existe pas en gratuit** : chez Mistral, elle est réservée aux appels d'API payants à l'usage, sur demande, et Mistral garde de toute façon de quoi surveiller les abus et répondre à la loi.
- **Commence petit.** Un seul fournisseur, puis la passe hebdo, puis seulement la TVA. La déclaration est le dernier étage, pas le premier.
- **Tu restes responsable.** Ce que l'agent dépose aux impôts, c'est toi qui le signes.

*Le tout a tourné sur ma vraie compta en novembre 2026 : une quinzaine de factures récupérées et déposées, et la TVA d'octobre déclarée et payée.*
