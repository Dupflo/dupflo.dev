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

- **Tes données passent par le modèle.** Factures, montants, pages des impôts : tout ce que l'agent lit part chez le fournisseur du modèle. Sur un plan gratuit, vérifie dans les conditions si tes conversations servent à l'entraîner, et désactive-le si c'est possible.
- **Commence petit.** Un seul fournisseur, puis la passe hebdo, puis seulement la TVA. La déclaration est le dernier étage, pas le premier.
- **Tu restes responsable.** Ce que l'agent dépose aux impôts, c'est toi qui le signes.

*Le tout a tourné sur ma vraie compta en novembre 2026 : une quinzaine de factures récupérées et déposées, et la TVA d'octobre déclarée et payée.*
