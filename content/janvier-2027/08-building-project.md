+++
weight = 90
+++

{{% section %}}

{{< slide template="invert" >}}

## Produire un Livrable

---

## 🤔 Quel est le problème ?

On a du code. C'est un bon début. MAIS :

- Le code en lui-même ne délivre pas de valeur.
  - C'est l'exécution de ce programme qui en produit !
- Qu'est-ce qu'on « fabrique » à partir du code ?
  - Un **livrable** (un binaire, une image Docker, une application iOS // Android ...)

---

## Caractéristiques de notre livrable 📦

Nous souhaitons que notre livrable soit:

- **Versionné** : chaque livrable est associé à une version de notre base de code
- **Reproductible** :
  - Il est **possible** et **facile** de générer notre livrable
  - Deux générations de livrables partant d'une même version génèrent le **« même »** livrable !

---

## Que signifie « reproductible » ?

- Il faut que notre processus de génération du livrable (le build) soit entièrement **déterministe**.
- Il faut que, pour un jeu de paramètres donné, le résultat du build soit toujours le même.
- Il en va de même pour l'environnement où notre programme est exécuté.
  - Notre environnement de **production**

---

## Quels sont les paramètres de notre livraison ?

- **Le code** : dans quelle version est-il ? Est-il fonctionnel ? Est-il sauvegardé ?
- **Les dépendances de notre code** : toutes les librairies utilisées dans notre application.
- **Les outils de génération de livrables** : quel compilateur, et dans quelle version ?
- **L'environnement d'exécution cible** : Node 22 ou Node 23 ? Quelle version de PostgreSQL ? Quel système d'exploitation et quelle architecture CPU ? Quel navigateur ?
- **Le processus de livraison lui-même** : dans quelle mesure la procédure de génération est-elle répétable et respectée ?

---

## Risques encourus ?

- Ne pas être capable de livrer !
- 😡 Dans le meilleur des cas, votre livrable ne marche pas du tout.
- 🤡 Dans certains cas, votre livrable va casser sans explication facile, uniquement chez une partie de la clientèle et les jours impairs d'une année bissextile.
  - Allez reproduire et débugger !
- 😱 Livrer votre application va devenir une angoisse permanente
- 😱😭🔥☠️ Vous livrez une CVE ou un malware, avec un accès direct a votre base de données.
  - [Vraiment](https://jfrog.com/blog/malware-civil-war-malicious-npm-packages-targeting-malware-authors)
  - [Vraiment Vraiment](https://www.theregister.com/2023/01/04/pypi_pytorch_dependency_attack)
  - [Vraiment Vraiment Vraiment](https://nvd.nist.gov/vuln/detail/CVE-2021-44228)

---

[Vraiment Vraiment Vraiment Vraiment (2025-09)](https://xeiaso.net/notes/2025/we-dodged-a-bullet/)

---

## On en est où là-dedans ? (1/2)

- **Le code**
  - ✅ On vient de mettre en place git. On sait identifier une version par un hash de commit.
  - ❌ On ne sait pas vraiment dire si l'application "fonctionne" ou pas.
- **Les dépendances de notre code**
  - ❌ On ne sait ni les récupérer, ni les contrôler.
- **Les outils permettant de générer notre livrable**
  - ❌ La documentation fournie indique seulement qu'il faut `nodejs`, sans plus de précisions

---

## On en est où là-dedans ? (2/2)

- **L'environnement cible**:
  - ❌ Aucune version de node indiquée.
  - ❌ On sait que l'on a besoin de Postgres et PostGIS
- **Le processus de livraison lui même**:
  - ❌ Nous n'avons encore rien défini

---

## Quelles solutions ? (1/2)

- **Le code**
  - ➡️  **Solution** (pour garantir une bonne utilisation): **L'analyse statique (le lint)**
  - ➡️  **Solution** (pour savoir s'il fonctionne) : **les tests automatisés**
  - ➡️  **Solution** (pour garantir qu'il fonctionne à chaque changement): **l'intégration continue (CI)**
- **Les dépendances du code**
  - ➡️  Solution: Mise en place d'un outil de **gestion et d'audit des dépendances**
- **Les outils de génération du code**:
  - ➡️  Solution : mise en place d'un processus automatisé de génération de livrable s'exécutant dans un environnement contrôlé

---

## Quelles solutions ? (2/2)

- **L'environnement cible**:
  -  ➡️  Solution : utilisation d'*outils de packaging* (Docker) pour notre application et son environnement cible
- **Le processus de livraison lui même**:
  - ➡️  Solution: définir un *cycle de vie* et en déduire un *processus de livraison*

---

## Les grandes étapes de la génération de notre livrable

1. `build` : préparation de l'application (installation des dépendances, compilation pour les langages compilés...)
2. `lint` : analyse statique du code pour détecter des problèmes ou des risques
3. `test` : exécution de la suite de tests automatisés
4. `package` : création du livrable
5. `release` : livraison du livrable

---

## Checkpoint 🎯

Notre première étape va être de faire en sorte de pouvoir lancer le serveur dans notre environnement de développement.

<br/>

Cela signifie :

1. Installer toutes les dépendances nécessaires au développement et à l'exécution de notre code
2. Lancer le serveur à partir des sources (`node src/index.js`)

{{% /section %}}
