+++
weight = 80
+++

{{% section %}}

{{< slide template="invert" >}}

## Présentation de votre projet

---

## Contexte (1/4)

- Voi est une société qui fournit un service de « véhicules de transport doux » à la demande.
  - 🔓 Vous déverrouillez un véhicule avec votre Smartphone
  - 🛴 Vous faites votre trajet avec le véhicule
  - 🔒 Vous verrouillez et laissez le véhicule sur votre lieu d'arrivée
  - 💸 Vous payez le temps passé sur le véhicule

---

## Contexte(2/4)

Un cas d'utilisation majeur est de permettre aux utilisatrices et aux utilisateurs de trouver facilement un véhicule à proximité.

{{< figure src="/images/voimap.jpeg"  width=256 >}}

---

## Contexte(3/4)

- Ce service est assuré par une API HTTP appelée `vehicle-server`, qui doit prendre en charge les fonctionnalités suivantes :
  - Enregistrer un véhicule
  - Trouver les N véhicules les plus proches de soi
  -  Supprimer un véhicule

---

## Contexte (4/4)

* Voi est en train de reconstruire cette fonctionnalité et a décidé de sous-traiter le développement de ce projet à l'école...
* Une équipe technique de **Voi** avait commencé l'implémentation du serveur et a mis à votre disposition une archive [ici](https://azarz.github.io/cours-cicd/assets/vehicle-server.tar.gz), contenant le code source du projet.

---

## Prise en Main du Projet

```bash
mkdir -p ~/workspace/devenv && cd ~/workspace/devenv

# Téléchargez le projet sur votre environnement de développement
curl -sSLO https://azarz.github.io/cours-cicd/assets/vehicle-server.tar.gz

# Décompresser et extraire l'archive téléchargée
tar xvzf ./vehicle-server.tar.gz

cd ./vehicle-server
```

À partir de là, vous pouvez ouvrir le fichier `README.md` et commencer à suivre ses instructions.

---

{{< slide template="invert" >}}

## Qu'est-ce qui va / ne va pas dans ce projet, d'après vous ?

---

## Triste rencontre avec la réalité

- Pas de gestion de version
- `node_modules` nous est fourni tel quel, aucun moyen de le reconstruire.
- Le projet ne fonctionne pas complètement,
  - delete répond une erreur 😭
  - create accepte un shortcode de 6 caractères, alors qu'il en demande 4 !
- Aucune indication sur la version de NodeJS à utiliser pour lancer le serveur !

---

## 🎓 Exercice : Initialisez un dépôt git

- Supprimez le répertoire `node_modules` et l'archive
- Mettez en place un fichier `.gitignore` qui vous évitera de committer `node_modules` !
  - 💡[doc](https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files)
- Initialisez un dépôt git dans le répertoire
- Créez un premier commit, avec uniquement le code source Javascript

---

## ✅ Solution : Initialisez un dépôt git

```bash
# Suppression des fichiers générés
rm -f ~/workspace/devenv/vehicle-server.tar.gz
rm -rf ./node_modules

# Création et édition du fichier .gitignore
code .gitignore

# On initialise un nouveau dépôt git
git init

# On ajoute tous les fichiers contenus à la zone de staging.
git add .

# On crée un nouveau commit
git commit -m "Add initial vehicle-server project files"
```

Contenu du fichier `.gitignore`

```
node_modules/
```

---

## Checkpoint 🎯

- Vous avez récupéré un projet Javascript qui semble fonctionner...
  - ..mais pas vraiment à l'état de l'art.

- Application des chapitres précédents : vous avez initialisé un projet `git` local

{{% /section %}}
