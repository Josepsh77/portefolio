# Configuration de l'API Email

## Prérequis

L'API de contact utilise Gmail pour envoyer des emails. Vous devez d'abord configurer un compte Gmail avec un mot de passe d'application.

## Étapes de configuration

### 1. Créer un mot de passe d'application Gmail

1. Allez sur [myaccount.google.com](https://myaccount.google.com)
2. Cliquez sur **Sécurité** dans la barre latérale
3. Activez **l'authentification à deux facteurs** si ce n'est pas déjà fait
4. Dans la section **Mots de passe d'application**, sélectionnez :
   - App : **Mail**
   - Device : **Windows/Mac/Linux**
5. Google générera un mot de passe à 16 caractères - **copiez-le**

### 2. Configurer le fichier `.env`

Ouvrez `/Users/cash/mon portefolio/.env` et remplissez :

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=votre_email@gmail.com
SMTP_PASS=votre_mot_de_passe_app
RECIPIENT_EMAIL=l_email_ou_recevoir_les_messages@gmail.com
```

### 3. Lancer le serveur API

```bash
npm run server
```

ou pour lancer le serveur et le dev Vite ensemble :

```bash
npm run dev:full
```

### 4. Tester l'API

- Le serveur API sera sur `http://localhost:3001`
- Le formulaire de contact enverra les emails vers l'adresse définie

## Dépannage

**Erreur "Authentification échouée"** :
- Vérifiez que le mot de passe d'application est correct
- Assurez-vous que l'authentification à deux facteurs est activée

**Erreur "Connexion refusée"** :
- Vérifiez que le serveur API est lancé (`npm run server`)
- Vérifiez que le port 3001 n'est pas utilisé

**Gmail refuse la connexion** :
- Autorisez les "applications moins sécurisées" : https://myaccount.google.com/lesssecureapps
