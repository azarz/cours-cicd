+++
weight = 40
+++

{{% section %}}

{{< slide template="invert" >}}

## Préparer votre environnement de travail

---

## Outils Nécessaires 🛠

- Un ordinateur avec VSCode et Docker d'installé
  - De préférence sous Linux.
  - On peut tenter sous Windows et MacOS
- Un compte sur [{{< icon familly="brands" name="github" >}} GitHub](https://github.com)
- On va vous demander de travailler en binôme : commencez à réfléchir avec qui vous souhaitez travailler !
- Indiquez votre identifiant GitHub [ici](https://docs.google.com/spreadsheets/d/1MX39fvTSxRyScfsfGtAzUTM-PfVF59Dj4upNJTekWkw/edit?usp=sharing) !

---

## Authentification avec GitHub

Pour interagir avec GitHub en HTTPS, nous allons utiliser un jeton d'accès et le conserver en cache pendant 1h pour éviter de le saisir à chaque commande.

### Créer un jeton d'accès personnel

1. Sur GitHub, cliquez sur votre photo de profil, puis sur **Settings**.
2. Dans le menu, ouvrez **Developer settings** → **Personal access tokens** → **Fine-grained tokens**.
3. Cliquez sur **Generate new token**, donnez-lui un nom et choisissez une date d'expiration couvrant le cours.
4. Dans **Resource owner**, choisissez votre compte GitHub.

---

### Choisir les accès du jeton

5. Dans **Repository access**, choisissez **All repositories** pour inclure le dépôt que vous créerez plus tard. Vous pourrez ensuite limiter l'accès à ce dépôt.
6. Dans **Repository permissions**, autorisez **Contents** et **Workflows** en **Read and write** pour publier votre code et vos workflows GitHub Actions.
7. Cliquez sur **Generate token**, puis copiez le jeton et conservez-le dans un gestionnaire de mots de passe : GitHub ne l'affichera plus.

🔒 Ce jeton est secret, comme un mot de passe : ne le partagez pas et ne l'ajoutez jamais à un dépôt.

📖 [Tutoriel officiel GitHub : créer un jeton d'accès personnel](https://docs.github.com/fr/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#creating-a-fine-grained-personal-access-token)

---

## Conserver les identifiants pour Git

Dans le terminal de VSCode, configurez le cache des identifiants pour une heure :

```bash
git config --global credential.helper 'cache --timeout=3600'
```

Lors de votre premier `git push` en HTTPS, Git vous demandera votre nom d'utilisateurice GitHub, puis un mot de passe : collez le **jeton** à la place du mot de passe. Il est normal que rien ne s'affiche pendant la saisie.

Git garde les identifiants en mémoire pendant une heure au maximum, ou jusqu'au redémarrage. Ensuite, il faudra saisir à nouveau le même jeton, tant qu'il n'a pas expiré.

---

### Configurer son identité dans git

Git a besoin de connaître votre identité pour fonctionner. Pour la configurer, exécutez les commandes suivantes :

```
git config --global user.name "YOUR_NAME"
git config --global user.email "YOUR_EMAIL"
```

💡 Si vous ne souhaitez pas publier votre adresse e-mail, vous pouvez utiliser [l'adresse anonymisée fournie par GitHub](https://github.com/settings/emails).

---

### Installation de Node.js

Le projet tout au long du cours utilise Node.js, il faudra donc s'assurer qu'il est présent sur vos machines, avec la dernière version LTS.

```
node -v
```

Si la commande fonctionne et affiche une version du style `26.x.x`, il n'y a rien à faire.

Si la commande fonctionne, mais affiche une version inférieure à 26, mettez à jour Node.js à l'aide du module `n` :

```
sudo npm install -g n
sudo n lts
```

Si la commande échoue, installez Node.js et sa dernière version LTS avec les commandes suivantes :

```
sudo apt update
sudo apt install -y nodejs npm
sudo npm install -g n
sudo n lts
```

---

{{% small %}}
On peut commencer !
{{% /small %}}

{{% /section %}}
