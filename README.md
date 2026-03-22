# Njangi DApp — Épargne Rotative avec Traçabilité Blockchain

**Njangi** est une application décentralisée de gestion d'épargne rotative (Tontine/Rotating Savings) construite avec React, Node.js, MongoDB et la blockchain Solana.

> Une tontine est un système d'épargne collectif où les membres cotisent régulièrement et reçoivent la mise commune en rotation. Njangi apporte la transparence et la sécurité de la blockchain à ce modèle traditionnel.

---
## Team

- **Beaudouin Donald TCHOUMI** — Backend + Frontend - Blockchain Integration (Solana, treasury)
- **Ulrich TCHOKOUAHA** — Backend + Frontend - Group Logic 
- **Catherine NGANGO** — Backend + Frontend - Auth system

##  Aperçu Général 
[YOUTUBE VIDEO](https://youtu.be/xjNT5GrvxMw)
![alt text](image.png)

L'application permet aux utilisateurs de :
-  **Créer** une tontine avec leurs amis
-  **Rejoindre** une tontine en utilisant un code de groupe
-  **Contribuer** en envoyant des SOL
-  **Recevoir** leur payout quand tous les membres ont cotisé
-  **Suivre** toutes les transactions sur Solana blockchain

---

## Tour Guidé — Pages et Fonctionnalités

### 1 Page de Connexion (`/login`)

**Qu'est-ce que c'est :**
- Premier écran que voient les nouveaux utilisateurs
- Permet de se connecter avec email et mot de passe ceci pour des raison de simplicité et rapidité.
- Lien vers la page d'inscription

**Ce qui se passe :**
- Entrée email + mot de passe sécurisé
- Authentification JWT (token stocké localement)
- Redirection automatique vers le Dashboard si déjà loggé

**Capture d'écran :**
![alt text](image-2.png)

---

### 2 Page d'Inscription (`/register`)

**Qu'est-ce que c'est :**
- Formulaire de création de compte
- Nom complet + email + mot de passe
- Validation en temps réel

**Ce qui se passe :**
- Le mot de passe est hashé (bcrypt) côté serveur
- L'utilisateur est immédiatement loggé après inscription
- Redirection vers le Dashboard

**Capture d'écran :**
![alt text](image-1.png)

---

### 3 Tableau de Bord — Dashboard (`/`)

**Qu'est-ce que c'est :**
- Page d'accueil après connexion
- Affiche la liste de vos groupes (tontines)
- Offre un accès rapide aux actions principales

**Ce qui se passe :**

#### Section Portefeuille
- Bouton **"Connect Phantom Wallet"** pour lier votre portefeuille Solana
- Une fois connecté, affiche votre adresse Solana raccourcie
- Essentiellement pour pouvoir envoyer et recevoir des transactions

#### Actions Rapides
- **Create** — Créer une nouvelle tontine
- **Join Group** — Rejoindre une tontine existante
- **Refresh** — Actualiser la liste des groupes

#### Groupes Actifs
- Liste des tontines où vous êtes actuellement en cycle
- Statut, contribution requise, nombre de membres

#### Groupes en Attente
- Tontines créées mais pas encore lancées
- Attendent plus de membres avant de démarrer

**Capture d'écran :**
![alt text](image-3.png)

---

### 4 Créer une Tontine (`/groups/new`)

**Qu'est-ce que c'est :**
- Formulaire pour créer votre propre tontine
- Vous devenez automatiquement créateur (et premier membre)

**Champs à remplir :**
- **Nom du groupe** — ex. "Famille Njangi", "Tontine Travail"
- **Montant de contribution** — en SOL — ex. 0.5 SOL par personne par cycle

**Ce qui se passe :**
1. Un portefeuille trésorier (Treasury) est généré automatiquement
2. Le groupe entre en statut **PENDING** (en attente)
3. Un **Group ID** est créé pour inviter d'autres membres
4. Redirection automatique vers les détails du groupe

**Capture d'écran :**
![alt text](image-4.png)

---

### 5 Rejoindre une Tontine (`/groups/join`)

**Qu'est-ce que c'est :**
- Page dédiée pour rejoindre une tontine existante
- Deux méthodes : par ID ou par navigation

#### Méthode 1 — Rejoindre par ID
- Collez le **Group ID** qu'un ami a partagé
- Bouton "Join Group"
- Vous êtes ajouté à la liste des membres

#### Méthode 2 — Parcourir les Groupes Ouverts
- Liste de **toutes les tontines en attente** dans le système
- Chaque groupe affiche : nom, montant, membres
- Bouton "Join" direct sur chaque carte

**Ce qui se passe :**
- Vous rejoignez la rotation des payouts
- Votre ordre dans la rotation est à la fin de la liste
- Vous recevrez votre payout quand tous les autres ont reçu le leur

**Capture d'écran :**
![alt text](image-5.png)

---

### 6 Détails de la Tontine (`/groups/:id`)

**C'est LA page centrale.** Elle change complètement selon le statut du groupe.

#### **Statut PENDING (En Attente)**

**Affichage :**
- Banneau : "Waiting for members" avec instructions
- **Group ID** copie-clipboard pour partager
- Bouton **"Invite Members"** (partage natif du téléphone ou copie)
- Bouton **"Start Rotation Cycle"** (seulement si créateur + 2+ membres)

**Ce qui se passe :**
- En tant que créateur, vous partagez l'ID avec vos amis
- Quand ≥2 membres sont présents, le bouton "Start" devient actif
- Le créateur clique "Start" → Le groupe passe au statut **ACTIVE**

**Capture d'écran :**
![alt text](image-6.png)

---

#### **Statut ACTIVE (En Cycle)**

**Affichage :**

**Récipient du Cycle Actuel**
- Affiche le nom de la personne qui recevra le payout ce cycle
- Montant total : Contribution × Nombre de membres

**Barre de Progression des Contributions**
- Visuelle : combien de membres ont cotisé
- Texte : "3 / 5 contributeurs"
- Barre verte remplie progressivement

**Ordre de Rotation**
- Petit carousel horizontale montrant l'ordre
- Cercle vert = le prochain payout
- Cercle grisé = déjà reçu le payout
- Cercles blancs = prochains

**Liste des Membres**
- Chaque membre avec numéro d'ordre
- ✓ Vert si ont contribué ce cycle
- ⊘ Orange si encore à contribuer
- Mention "(you)" si c'est vous

**Ce qui se passe :**

1. **Pour les non-contributeurs :**
   - Bouton **"Contribute X SOL"** (X = montant du groupe)
   - En cliquant, formulaire 2 étapes :
     - Affichage du Treasury Wallet address
     - Instructions : "Send X SOL to this address"
     - Vous allez dans Phantom, envoyez les SOL
     - Vous revenez, collez le hash de transaction
   - Système vérifie la transaction sur Solana
   - Contribution est marquée ✓

2. **Quand TOUS les membres ont contribué :**
   - Payout automatique au récipient actuel
   - Rotation passe au membre suivant
   - Prochain cycle commence automatiquement

3. **Pour les contributeurs :**
   - Message "You have contributed for this cycle" ✓

**Capture d'écran :**
![alt text](image-7.png)
![alt text](image-8.png)
![alt text](image-9.png)

---

#### **Statut COMPLETED (Terminé)**

**Affichage :**
- Message : "Cycle Complete — All members have received their payout"
- ✓ Checkmark vert
- Groupe est archivé (pas de nouvelles actions)

**Capture d'écran :**
![Insérez votre capture d'écran du groupe complété ici]

---

### 7 Portefeuille & Compte (`/wallet`)

**Qu'est-ce que c'est :**
- Gestion du profil utilisateur
- Lien vers votre portefeuille Solana

**Sections :**

**Profil**
- Avatar (initiale du nom)
- Nom complet
- Email

**Portefeuille**
- Bouton de connexion Phantom
- Après connexion : affiche adresse publique
- Badge "Solana Devnet" (test network)

**Sécurité**
- Info : "All transactions verified on Solana"
- "Your wallet keys never leave your device"
- "This app runs on Devnet (test network)"

**Déconnexion**
- Bouton rouge "Sign Out"

**Capture d'écran :**
![alt text](image-10.png)

---

### 8 Historique des Transactions (`/transactions`)

**Qu'est-ce que c'est :**
- Vue centralisée de **tout ce que vous avez fait**
- Contributions + Payouts reçus

**Pour chaque transaction :**
- 🟢 **Icône entrante** = Payout reçu (vert)
- 🔴 **Icône sortante** = Contribution envoyée (rouge)
- 🟠 **Icône en attente** = Transaction en cours (orange)

**Informations affichées :**
- Description : "Contribution — Cycle 1"
- Hash de transaction (raccourci) : `ab12cd…xy34`
- Lien vers **Solana Explorer** (devnet)
- Montant + SOL

**Ce qui se passe :**
- Vous pouvez consulter l'historique complet
- Cliquer sur le lien explorer pour vérifier sur blockchain
- Toutes les transactions sont enregistrées à jamais

**Capture d'écran :**
![alt text](image-11.png)

---
