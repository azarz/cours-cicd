+++
weight = 190
+++

{{% section %}}

{{< slide template="invert" >}}

## Évaluation du Module

---

- L'évaluation pour le cours de CI/CD sera un projet dédié par binôme.
- Date butoir de rendu : vendredi 05/02/2027 23h59 (heure de Paris)
- **But** : écrire une CLI (outil en ligne de commande) qui communique avec le vehicle-server pour :
  - **1.** Créer un véhicule
  - **2.** Lister les véhicules créés
- L'adresse du serveur doit être configurable.

---

Exemple d'utilisation

```bash
# Crée un véhicule
$ vehicle-cli --address=localhost:8080 create-vehicle --shortcode=abcd --battery=12 --longitude=20.0 --latitude=30.0`
Created vehicle `abcd`, with ID `34`

# Affiche les erreurs rapportées par le serveur.
$ vehicle-cli --address=localhost:8080 create-vehicle --shortcode=abcdef --battery=12 --longitude=20.0 --latitude=30.0`
Could not create the vehicle
- Shortcode must be only 4 characters long

# Liste les véhicules
vehicle-cli --address=localhost:8080  list-vehicles
# Affiche la liste des véhicules renvoyée par le serveur... format libre !
```

---

- Vous avez le choix du langage et du format du livrable
  - Une image Docker, c'est bien !
  - Un binaire aussi ; il sera testé sous Linux / x86_64 (si possible).
- L'utilisation d'un framework pour faire des outils en CLI est recommandée
  - Voici une [liste relativement complète](https://github.com/shadawck/awesome-cli-frameworks) en fonction des langages
- Attention avec C++ : je ne suis pas sûr qu'il y ait des outils de gestion de dépendances.

---

## Barème (indicatif) :

- Livrable (/3):
  - Est-ce que vous avez un livrable utilisable ? (Par exemple, une image Docker ou un binaire.)
  - Est-ce que ce livrable est clairement associé à un tag et donc à un commit dans Git ?
    - Dans le cas d'une image Docker, le tag de l'image doit correspondre au tag Git.
  - Est-ce que le livrable est généré automatiquement quand un tag Git est poussé ?

---

- Fonctionnalités (/2)
  - Est-ce que je peux lister les véhicules créés ?
  - Est-ce que je peux créer un véhicule ?
  - Est-ce que les messages d'erreur du serveur sont bien affichés ?

---

- Utilisation de Git et GitHub (/5)
  - Est-ce que le Git Flow est clair ?
  - Est-ce qu'il y a des PR ? Sont-elles bien documentées ? Y a-t-il de la revue de code ?
  - Est-ce qu'il y a des tags dans l'historique ?

---

- Gestion des Dépendances (/3)
  - Utilisez-vous un outil de gestion de dépendances ?
  - Est-ce que vos dépendances sont récupérées de façon reproductible ?

---

- Intégration Continue (/5)
  - Utilisez-vous un outil de CI ?
  - Le workflow de CI est-il exécuté sur les PR ?
  - Le workflow joue le lint, les tests, et le build

---

- Tests (/2)
  - Avez-vous une suite de tests automatisée ? Que prouve-t-elle ?
    - Si elle est trop compliquée à mettre en place ou si vous n'avez pas le temps, écrivez un paragraphe dans le README décrivant comment vous vous y prendriez :)

{{% /section %}}
