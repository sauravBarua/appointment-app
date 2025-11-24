# 🏥 Système de Gestion des Rendez-vous

Un système complet de gestion de rendez-vous médicaux full-stack construit avec des technologies modernes. Ce système permet aux patients de prendre rendez-vous avec des médecins tout en offrant des capacités administratives pour gérer l'ensemble du flux de travail de soins de santé.

![Diagramme ERD](appointment-app-erd.png)

## 🚀 Aperçu du Projet

Il s'agit d'une solution complète de gestion de rendez-vous composée de :

- **API Backend** : API RESTful construite avec Node.js, Express, TypeScript et Prisma ORM
- **Application Web Frontend** : Interface moderne basée sur React construite avec Next.js et TypeScript
- **Base de données** : PostgreSQL avec une conception relationnelle bien structurée

## 📊 Architecture de la Base de Données

Le système suit une conception de base de données relationnelle robuste avec les entités principales suivantes :

### Gestion des Utilisateurs

- **Users** : Table d'authentification principale avec accès basé sur les rôles
- **Admins** : Utilisateurs administratifs avec des capacités de gestion du système
- **Doctors** : Fournisseurs de soins de santé avec profils, spécialités et horaires
- **Patients** : Utilisateurs finaux qui réservent des rendez-vous

### Système de Rendez-vous

- **Appointments** : Enregistrements centraux de rendez-vous reliant les patients aux médecins
- **Schedules** : Gestion des créneaux horaires pour les rendez-vous
- **DoctorSchedules** : Disponibilité des médecins et statut de réservation
- **Specialities** : Spécialisations médicales pour les médecins

### Relations Clés

- Un-à-Un : User ↔ Admin/Doctor/Patient
- Plusieurs-à-Plusieurs : Doctor ↔ Speciality (via DoctorSpecialities)
- Un-à-Plusieurs : Doctor → Appointments, Patient → Appointments
- Système de planification complexe reliant Schedules, DoctorSchedules et Appointments

## 🛠️ Stack Technique

### Backend

- **Runtime** : Node.js
- **Framework** : Express.js
- **Langage** : TypeScript
- **Base de données** : PostgreSQL
- **ORM** : Prisma
- **Authentification** : JWT
- **Stockage de fichiers** : Cloudinary
- **Journalisation** : Winston
- **Validation** : Zod

### Frontend

- **Framework** : Next.js 14+ (App Router)
- **Langage** : TypeScript
- **Style** : Tailwind CSS
- **Gestion d'état** : Redux Toolkit
- **Client HTTP** : Axios
- **Composants UI** : Bibliothèque de composants personnalisée

## 🏗️ Structure du Projet

```
appointment-app/
├── appointment-backend/          # Serveur API
│   ├── prisma/                  # Schéma de base de données et migrations
│   ├── src/
│   │   ├── app/                 # Logique d'application
│   │   │   ├── middlewares/     # Auth, validation, gestion d'erreurs
│   │   │   ├── modules/         # Modules de fonctionnalités (Auth, Doctor, Patient, etc.)
│   │   │   └── routes/          # Définitions des routes API
│   │   ├── config/              # Fichiers de configuration
│   │   ├── errors/              # Utilitaires de gestion d'erreurs
│   │   ├── helpers/             # Fonctions utilitaires
│   │   ├── interfaces/          # Interfaces TypeScript
│   │   └── shared/              # Utilitaires partagés
│   └── logs/                    # Journaux d'application
└── appointment-frontend/         # Application Web Next.js
    ├── src/
    │   ├── app/                 # Pages App Router
    │   ├── components/          # Composants UI réutilisables
    │   ├── redux/               # Gestion d'état
    │   ├── services/            # Services API
    │   ├── types/               # Définitions de types TypeScript
    │   └── utils/               # Fonctions utilitaires
    └── public/                  # Ressources statiques
```

## 🔐 Rôles d'Utilisateur et Permissions

Le système implémente un contrôle d'accès hiérarchique basé sur les rôles :

1. **Super Admin** : Accès complet au système et gestion des utilisateurs
2. **Admin** : Gestion des utilisateurs et supervision du système
3. **Docteur** : Gestion de profil, gestion d'horaires, traitement des rendez-vous
4. **Patient** : Gestion de profil, prise de rendez-vous, historique des rendez-vous

## 🌟 Fonctionnalités Clés

### Authentification et Sécurité

- Authentification basée sur JWT avec jetons de rafraîchissement
- Autorisation basée sur les rôles
- Chiffrement de mot de passe et fonctionnalité de réinitialisation sécurisée
- Routes protégées et validation middleware

### Gestion des Médecins

- Profils de médecins complets avec spécialisations
- Suivi de l'enregistrement médical et des qualifications
- Structure flexible des frais de consultation
- Gestion des horaires et de la disponibilité

### Expérience Patient

- Inscription et gestion de profil faciles
- Navigation des médecins par spécialité
- Prise de rendez-vous en temps réel
- Historique des rendez-vous et suivi des statuts

### Système de Rendez-vous

- Génération dynamique d'horaires avec créneaux
- Système de réservation sans conflits
- Gestion des statuts de rendez-vous (En attente, Confirmé, Annulé, Terminé)
- Suivi de la disponibilité des médecins

### Fonctionnalités Administratives

- Gestion des rôles d'utilisateur
- Supervision des rendez-vous à l'échelle du système
- Journalisation complète et pistes d'audit
- Téléchargement de fichiers et gestion d'images

## 🚀 Démarrage

### Prérequis

- Node.js (v18+ recommandé)
- PostgreSQL (v12+)
- Yarn ou npm
- Compte Cloudinary (pour les téléchargements d'images)

### Installation

1. **Cloner le dépôt**

   ```bash
   git clone <repository-url>
   cd appointment-app
   ```

2. **Configuration Backend**

   ```bash
   cd appointment-backend
   yarn install

   # Configurer les variables d'environnement
   cp .env.example .env
   # Modifier .env avec vos identifiants de base de données et Cloudinary

   # Exécuter les migrations de base de données
   yarn prisma migrate dev

   # Démarrer le serveur de développement
   yarn dev
   ```

3. **Configuration Frontend**

   ```bash
   cd appointment-frontend
   yarn install

   # Configurer les variables d'environnement
   cp .env.local.example .env.local
   # Modifier .env.local avec vos endpoints API

   # Démarrer le serveur de développement
   yarn dev
   ```

### Variables d'Environnement

**Backend (.env)**

```env
DATABASE_URL="postgresql://user:password@localhost:5432/appointment_db"
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your_jwt_refresh_secret
JWT_REFRESH_EXPIRES_IN=365d

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

NODE_ENV=development
PORT=5000
```

**Frontend (.env.local)**

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 📱 Endpoints API

### Authentification

- `POST /api/v1/auth/login` - Connexion utilisateur
- `POST /api/v1/auth/refresh-token` - Rafraîchir le jeton d'accès
- `POST /api/v1/auth/change-password` - Changer le mot de passe
- `POST /api/v1/auth/forgot-password` - Demander la réinitialisation du mot de passe

### Gestion des Utilisateurs

- `POST /api/v1/user/create-admin` - Créer un utilisateur admin
- `POST /api/v1/user/create-doctor` - Créer un utilisateur médecin
- `POST /api/v1/user/create-patient` - Créer un utilisateur patient
- `GET /api/v1/user/me` - Obtenir le profil de l'utilisateur actuel

### Médecins

- `GET /api/v1/doctor` - Lister les médecins avec filtrage
- `GET /api/v1/doctor/:id` - Obtenir les détails du médecin
- `PATCH /api/v1/doctor/:id` - Mettre à jour le profil du médecin
- `DELETE /api/v1/doctor/:id` - Suppression douce du médecin

### Rendez-vous

- `POST /api/v1/appointment` - Créer un nouveau rendez-vous
- `GET /api/v1/appointment` - Obtenir les rendez-vous (filtrés par rôle utilisateur)
- `GET /api/v1/appointment/:id` - Obtenir les détails du rendez-vous
- `PATCH /api/v1/appointment/:id` - Mettre à jour le statut du rendez-vous

### Horaires

- `POST /api/v1/schedule` - Créer des créneaux d'horaires
- `GET /api/v1/schedule` - Obtenir les horaires disponibles
- `GET /api/v1/doctor-schedule` - Obtenir les horaires des médecins

Pour la documentation complète de l'API, consultez le README backend ou vérifiez les fichiers de routes.

## 🧪 Développement

### Opérations de Base de Données

```bash
# Générer le client Prisma
yarn prisma generate

# Réinitialiser la base de données
yarn prisma migrate reset

# Voir les données dans Prisma Studio
yarn prisma studio

# Déployer les migrations en production
yarn prisma migrate deploy
```

### Tests

```bash
# Exécuter les tests backend
cd appointment-backend
yarn test

# Exécuter les tests frontend
cd appointment-frontend
yarn test
```

## 📦 Déploiement

### Déploiement Backend

1. Configurer la base de données PostgreSQL
2. Configurer les variables d'environnement
3. Exécuter les migrations : `yarn prisma migrate deploy`
4. Construire et démarrer : `yarn build && yarn start`

### Déploiement Frontend

1. Configurer les endpoints API
2. Construire l'application : `yarn build`
3. Déployer sur Vercel, Netlify ou une plateforme similaire

## 🤝 Contribution

1. Forker le dépôt
2. Créer une branche de fonctionnalité : `git checkout -b feature/nouvelle-fonctionnalité`
3. Apporter vos modifications et ajouter des tests
4. Committer vos modifications : `git commit -m 'Ajouter nouvelle fonctionnalité'`
5. Pousser vers la branche : `git push origin feature/nouvelle-fonctionnalité`
6. Soumettre une pull request

## 📄 Licence

Ce projet est sous licence MIT - voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 🆘 Support

Pour le support et les questions :

- Créer une issue dans le dépôt GitHub
- Vérifier la documentation existante
- Examiner les endpoints API et le schéma de base de données

## 🔄 Historique des Versions

- **v1.0.0** - Version initiale avec les fonctionnalités de base de gestion des rendez-vous
- **v1.1.0** - Interface utilisateur améliorée et endpoints API supplémentaires
- **v1.2.0** - Système de planification amélioré et fonctionnalités de notification

---

**Créé avec ❤️ pour une meilleure gestion des soins de santé**
