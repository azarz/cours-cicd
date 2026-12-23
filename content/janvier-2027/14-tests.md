+++
weight = 150
+++

{{% section %}}

{{< slide template="invert" >}}

## Tests Automatisés

---

## Qu'est-ce qu'un test ?

C'est du code qui:

- Crée les conditions d'un cas de test (**given**)
- Appelle le système testé (**when**)
- Valide les résultats retournés et les effets de bords du système (**then**)

---

## Pourquoi faire des tests ?

- **Objectif**: rendre notre CI capable de détecter des problèmes de logique
- Prouve que le logiciel se comporte comme attendu à tout moment
- Détecte les impacts non anticipés des changements introduits, les **régressions**

---

## Qu'est-ce que l'on teste ?

- Une fonction
- Une combinaison de classes
- Un serveur applicatif et une base de données

On parle de **SUT**, System Under Test.

---

## Différents systèmes, différentes techniques de test

- Test unitaire
- Test d'intégration
- Test de bout en bout
- Smoke tests
- Test de performance

(La terminologie varie selon les personnes, les langages, les entreprises et les écosystèmes.)

---

## Test unitaire

- Test validant le bon comportement d'une unité de code.
- Prouve que l'unité de code interagit correctement avec les autres unités.
- Test s'excécutant rapidement, ne nécessite aucune infrastructure.
- Les autres composants dont dépend l'unité de code sont "bouchonnés", afin de garantir la simplicité et la facilité des tests.
  - Par exemple : la couche d'accès à la base de données est réimplémentée en mémoire.

---

## Tests et Jabbascript

{{< figure src="/images/jabbascript.jpg" >}}

---

- JavaScript ne fournit pas de framework de test complet : il nous faut en installer un nous-mêmes.
- On se propose d'utiliser [Jest](https://jestjs.io)
- Permet de décrire des tests, de faire des assertions et de définir des mocks simplement, tout-en-un !
- Là encore, hautement configurable et extensible !

---

## 🎓 Exercice : installez Jest 🐛

- Dans une nouvelle branche à jour de `main` !
- Suivez [la procédure d'installation de Jest](https://jestjs.io/docs/getting-started)
- Faites aussi en sorte que la commande `npm run test` appelle `jest`

---

## ✅ Solution : installez Jest 🐛

1. Installation du framework de test

```bash
npm install --save-dev jest
```

2. Ajout du script test dans le fichier `package.json`

```json
{
...
  "scripts":{
    // ...
    "test": "jest"
  }
}

```

3. On exécute la suite de tests

```bash
npm run test
```

---

Vous devriez obtenir ce message d'erreur !

```bash
No tests found, exiting with code 1
Run with `--passWithNoTests` to exit with code 0
In /home/<utilisateur>/workspace/devenv/vehicle-server
  13 files checked.
  testMatch: **/__tests__/**/*.?([mc])[jt]s?(x), **/?(*.)+(spec|test).?([mc])[jt]s?(x) - 0 matches
```

Bon c'est bien sympa, mais il faudrait ajouter notre premier test.

---

## Nous avons un bug...

Apparemment, lorsque l'on essaie de créer un véhicule

```bash
curl \
    -H "Content-Type: application/json" \
    --data '{"shortcode":"abbc", "battery": 12, "latitude": 53.43, "longitude": 43.43}' \
    localhost:8080/vehicles | jq .
```

Le serveur nous répond

```json
{
  "error": {
    "code": 2,
    "message": "Invalid create vehicle request",
    "details": {
      "violations": [
        "Shortcode must be only 4 characters long"
      ]
    }
  }
}
```

Pourtant, le shortcode donné est `abbc` ; le serveur devrait donc accepter cette requête 🤬

---

## Vie d'une requête dans notre serveur

- Notre serveur répond à certaines combinaisons de verbes HTTP et de chemins : **les routes**.
- Les routes sont configurées dans le fichier `app.js`
- À chaque route est associé un `Controller` qui **valide puis traduit** une requête HTTP en logique métier.
  - Les contrôleurs se trouvent dans `./src/controller`.
- Pour persister les données, les contrôleurs peuvent aussi utiliser le `VehicleStore`, qui permet de manipuler les véhicules en base.
  - Le store se trouve dans `./src/store/vehicle.js`

🎓 Exercice : avec ces informations, pouvez-vous isoler la ligne problématique dans notre code ?

---

- `./src/controller/create.js` L34 est problématique.
- Ce qui fait que `validateRequestPayload` retourne une violation L9
- Le contrôleur jette alors une instance de `AppError`.
- La correction est facile à faire...
- ...mais essayons d'abord d'écrire un test qui prouve que la logique de validation fonctionne !
- ...comme ça, le problème ne se reproduira plus !

---

## Contenu de notre test

- Ici, notre SUT est la seule méthode publique du `CreateVehicleController` : la méthode `handle`.
- Notre test joue le scénario suivant
  - Sachant que j'ai une requête valide !
  - Lorsque j'appelle la méthode `handle` du `CreateVehicleController`
  - Alors la réponse doit avoir le contenu attendu (résultat).
  - (et, optionnellement) on valide que `VehicleStore` a été appelé (effet de bord).

---

## Problème : nous ne voulons pas interagir avec la base de données !

- Le constructeur de `VehicleStore` nécessite un `pg.Pool`, un pool de connexions à la base de données.
- Dans le cas d'un test unitaire, nous n'avons pas d'infrastructure disponible.
- **Solution** : utilisation d'un bouchon (**mock**) pour notre instance de la classe `VehicleStore`.
  - Une **fausse** implémentation, pilotable par les tests, qui permet de nous affranchir de notre base de données.

---

## Mise en place du test

Créez un fichier `./src/controller/create.test.js` et ajoutez le contenu suivant.

```js
{{< snippet src="snippets/ut-boilerplate.js" tags="imports,mocks">}}
```

---

## Cycle de vie d'un test

- Un test nécessite une phase de mise en place, et une phase de nettoyage
- Ces phases sont jouées soit avant / après chaque test `beforeEach`, `afterEach`
- ou en début / fin d'un bloc `describe`, via `beforeAll`, `afterAll`
- **Motivation** : l'isolation des tests, pour éviter qu'un test ait un effet sur un autre test de la même suite.

---

Ajoutez le bloc suivant à la fin de votre fichier de test.

```js
{{< snippet src="snippets/ut-boilerplate.js" tags="tests">}}
```

Vous pourrez ensuite lancer `npm run test`.

---

```bash
 PASS  src/controller/create.test.js
  create vehicle controller
    ✓ creates valid vehicle (1 ms)

Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
Snapshots:   0 total
Time:        3.036 s
Ran all test suites.
```

---

## Implémentation du Test Unitaire

Il nous faut maintenant implémenter le corps du test

```js
{{< snippet src="snippets/ut-boilerplate.js" tags="testsbody">}}
```

Vous pouvez maintenant relancer `npm run test`

---

```bash
 FAIL  src/controller/create.test.js
  create vehicle controller
    ✕ creates valid vehicle (2 ms)

  ● create vehicle controller › creates valid vehicle

    Invalid create vehicle request

       9 |     const violations = validateRequestPayload(req.body);
      10 |     if (violations.length > 0) {
    > 11 |       throw new AppError(
         |             ^
      12 |         ErrorCode.BadRequest,
      13 |         "Invalid create vehicle request",
      14 |         { violations: violations },

      at CreateVehicleController.handle (src/controller/create.js:11:13)
      at Object.handle (src/controller/create.test.js:52:22)

Test Suites: 1 failed, 1 total
Tests:       1 failed, 1 total
Snapshots:   0 total
Time:        2.748 s, estimated 3 s
```

La méthode `handle` a jeté une `AppError` ! Notre test met en évidence notre bug !

🎓 Exercice : faites les changements nécessaires (dans le code métier) pour faire passer notre test au vert !

---

## 🎓 Exercice : valider la réponse

- Si l'on fait une requête correcte, le contrôleur écrit le statut `200` dans l'objet réponse.
- Le contrôleur écrit aussi le véhicule créé dans le champ `json` de la réponse ; il faudrait le valider.
- 🎓 Complétez le test de façon à ce qu'il vérifie que le contenu renvoyé corresponde à la requête !
  - 💡 Vous pouvez accéder au contenu via `resp.gotJson`.
  - 💡 Le mock donnera toujours l'ID `12` au nouveau véhicule.
  - 💡 Vous pouvez vous aider des assertions `jest` [doc](https://jestjs.io/docs/expect).
  - Pour vérifier, pensez à faire échouer votre test (en changeant l'ID répondu par le mock, par exemple).

---

## ✅ Solution : valider la réponse

```js
expect(resp.gotJson).toEqual({
    vehicle: new Vehicle(
        12,
        'abac',
        17,
        {longitude: 45, latitude: 45},
    )
});
```

---

## 🎓 Exercice : écrire le cas négatif !

- Si l'on commente l'appel à la fonction de validation, votre test continuera de passer !
- On aimerait donc avoir un autre test qui prouve que lorsqu'un shortcode est trop court ou trop long, une `AppError` est jetée avec le bon contenu !

---

- Quelques indications:
  - 💡 Il faut appeler la méthode dans un bloc `try` / `catch` pour capturer l'exception.
  - 💡 Il vous faut aussi valider que le type de l'exception est `AppError` ; Jest a une assertion pour ça.
  - 💡 La définition de `AppError` se trouve dans `./src/errors.js`.
  - 💡 Comment se comporte votre test si aucune erreur n'est jetée ?

---

## ✅ Solution : écrire le cas négatif !

```js
{{< snippet src="snippets/ut-boilerplate.js" tags="tests,negativetestbody">}}
```

---

## Test unitaire : pour et contre

- ✅ Super rapides (<1 s) et légers à exécuter.
- ✅ Poussent à avoir une bonne conception du code.
- ✅ Efficaces pour tester des cas limites
- ❌ Environnement "aseptisé" et "bouchonné", défini par la personne qui rédige le test
- ❌ "Ossifie" le code

---

Pensez à exécuter `npm run lint` et à committer une fois que le lint passe.

---

## Le périmètre testé est-il satisfaisant ?

- La suite de tests qui vient de casser teste la logique de validation de la requête reçue.
- Est-ce que cela est suffisant pour prouver que la fonctionnalité "créer un véhicule" fonctionne ?

---

- Pas exactement, d'autres composants entrent en jeu dans l'environnement réel
  - La couche de communication avec la base de données, le routage HTTP...

---

{{< figure src="/images/ut-fail.gif" >}}

---

{{< figure src="/images/ut-fail-2.gif" >}}

---

{{< slide template="invert" >}}

Tester des composants indépendamment ne prouve pas que le système fonctionne une fois intégré !

---

## ✅ Solution : tests d'intégration

- Test validant que l'assemblage de composants se comporte comme prévu.
- Teste votre application au travers de tous ses composants.
- Par exemple avec vehicle-server:
  - Prouve que `GET /vehicles` retourne la liste des véhicules les plus proches d'un point donné.
  - Prouve que `POST /vehicles` enregistre un nouveau véhicule en base.

---

## Définition du SUT

Une suite de tests d'intégration doit :

- Démarrer et provisionner un environnement d’exécution (une DB, Elasticsearch, un autre service...)
- Démarrer votre application
- Jouer un scénario de test
- Éteindre et nettoyer son environnement d’exécution pour garantir l'isolation des tests

➡️ On se place ici du point de vue des personnes qui utilisent l'application.

---

- ❌ Ce sont des tests plus lents et plus complexes que des tests unitaires.
- ⏳ Tout tester avec des tests d'intégration n'est pas efficace.
- ➡️ Il faut équilibrer les deux stratégies

---

On parle de « pyramide des tests ».

{{< figure src="/images/pyramide-tests.png" >}}

{{% small %}}
Source [octo.com](https://blog.octo.com/la-pyramide-des-tests-par-la-pratique-1-5)
{{% /small %}}

---

## Nous avons un AUTRE BUG 😭😱

Une personne à Paris se plaint : l'application lui propose des véhicules... très loin 🤔

On essaie de reproduire le problème en créant un véhicule à Paris et un autre ailleurs.

```bash
curl \
    -H "Content-Type: application/json" \
    --data '{"shortcode":"pari", "battery": 80, "latitude": 48.86, "longitude": 2.34}' \
    localhost:8080/vehicles | jq
curl \
    -H "Content-Type: application/json" \
    --data '{"shortcode":"loin", "battery": 80, "latitude": 2.34, "longitude": 48.86}' \
    localhost:8080/vehicles | jq
```

Puis on cherche le véhicule le plus proche de Paris

```bash
curl "localhost:8080/vehicles?latitude=48.85&longitude=2.35&limit=1" | jq
```

---

```json
{
  "vehicles": [
    {
      "id": 2,
      "shortcode": "loin",
      "battery": 80,
      "position": {
        "longitude": 48.86,
        "latitude": 2.34
      }
    }
  ]
}
```

- Le véhicule le plus proche de Paris serait... au large de la Somalie 🌊
- Pourtant, les positions renvoyées par l'API sont correctes !
- Regardons ce qui est réellement stocké en base de données

```bash
docker exec -it vehicle-database psql -U vehicle -c \
  "SELECT shortcode, ST_AsText(position) FROM vehicle_server.vehicles;"
```

```
 shortcode |     st_astext
-----------+-------------------
 pari      | POINT(48.86 2.34)
 loin      | POINT(2.34 48.86)
```

💡 Un point s'écrit `POINT(longitude latitude)`.

---

## 🎓 Exercice : trouvez les lignes problématiques

- En base, la latitude et la longitude sont inversées
- ...mais l'API nous répond les bonnes valeurs 🤯
- Comment est-ce possible ? Quelles sont la ou les lignes problématiques ?
- 💡 Suivez le chemin d'une position: `CreateVehicleController` ➡️ `VehicleStore` ➡️ base de données ➡️ `VehicleStore` ➡️ réponse HTTP

---

## ✅ Solution : trouvez les lignes problématiques

- `./src/controller/create.js` (L22-23) : le contrôleur inverse latitude et longitude **avant d'écrire** en base.
- `./src/store/vehicle.js` (L65-66) : la fonction `newVehicleFromRow` les inverse à nouveau **à la lecture**.
- ➡️ **Deux bugs qui se compensent**: les réponses de l'API semblent justes, mais les données en base sont fausses...
  - ... et la recherche par proximité, faite par la base de données, aussi !
- 💡 La requête SQL de recherche, elle, est correcte : c'est la donnée **écrite** par le contrôleur qui est fausse.

---

## Pourquoi nos tests unitaires n'ont-ils rien vu ?

- Notre test du `CreateVehicleController` utilise `longitude: 45` et `latitude: 45` : impossible de détecter une inversion !
  - 💡 Choisissez des données de test **discriminantes**
- Le `VehicleStore` est bouchonné: l'aller-retour avec la base de données n'est jamais testé
- Chaque composant semble fonctionner... c'est leur **assemblage** qui est faux
- ➡️ Écrivons des tests d'intégration pour que cela ne se reproduise plus !
- Une fois les tests écrits, on pourra corriger le code

---

## Anatomie de notre test d'intégration

Dans notre cas, pour réaliser un test d'intégration, il va nous falloir :

1. Démarrer notre serveur de base de données avant d'exécuter notre suite de tests
2. Provisionner notre schéma avant chaque test.
3. Démarrer notre application.
4. Envoyer une requête HTTP à notre serveur.
5. Faire des vérifications sur la réponse obtenue (résultat)
6. Faire des vérifications sur ce qu'on stocke en base (effet de bord).
7. Détruire le schéma à la fin du test.
8. Éteindre le serveur de base de données à la fin de l'exécution de la suite de tests.

---

Pour nous simplifier la tâche, on se propose d'utiliser les bibliothèques suivantes :

- [ladjs/supertest](https://github.com/ladjs/supertest) abstrait le démarrage, la configuration et l'envoi de requêtes HTTP à l'application chargée.
- [@testcontainers/postgresql](https://testcontainers.com/modules/postgresql/?language=nodejs) permet, en quelques lignes, de démarrer et d'arrêter un serveur PostgreSQL dans un conteneur Docker.

🎓 Exercice : en suivant la documentation, installez ces dépendances !

---

## Mise en place de notre test d'intégration

On crée le fichier `src/app.test.js` avec le contenu suivant

```js
{{< snippet src="snippets/it-boilerplate.js" >}}
```

Essayez ensuite de lancer `npm run test`

---

## 🎓 Exercice : testez la recherche de véhicules

Premier test : la fonctionnalité "trouver les véhicules les plus proches" (`GET /vehicles?latitude=xxx&longitude=xxx&limit=xxx`)

- Avec le jeu de données suivant, inséré **directement en base** (donc avec des positions correctes !)

```js
await dbConn.query(
  `INSERT INTO vehicle_server.vehicles (shortcode, battery, position) VALUES
    ('abcd', 94, ST_GeomFromText('POINT(-71.060316 48.432044)')),
    ('cdef', 20, ST_GeomFromText('POINT(-70.060316 49.432044)')),
    ('ghij', 59, ST_GeomFromText('POINT(-74.060316 49.432044)'));
  `
);
```

---

- Lancez avec supertest une requête cherchant les **2** véhicules les plus proches du point `latitude=49`, `longitude=-74`
  - ⚠️ Le serveur lit les coordonnées avec `parseInt` : utilisez des valeurs entières !
- Validez:
  - **L'ordre** des véhicules renvoyés (`ghij` puis `abcd`) : la recherche par proximité fonctionne.
  - **Les positions** renvoyées : la lecture depuis la base fonctionne.
- Une fois que votre test échoue d'une facon attendue, vous pouvez corriger `newVehicleFromRow`
- [Voici un exemple d'utilisation de supertest](https://github.com/ladjs/supertest/blob/master/README.md?plain=1#L160)

---

## ✅ Solution : testez la recherche de véhicules

```js
{{< snippet src="snippets/it-boilerplate.js" tags="testgetbody" >}}
```

- Avant correction, seules les **positions** sont fausses: les données insérées en SQL sont correctes, et la requête de recherche aussi
- Corriger `newVehicleFromRow` suffit donc à faire passer ce test au vert

---

## Est-ce terminé ?

Notre test `GET /vehicles` passe au vert 🎉... Rejouons notre scénario de Paris, sur une base vide:

```bash
curl \
    -H "Content-Type: application/json" \
    --data '{"shortcode":"pari", "battery": 80, "latitude": 48.86, "longitude": 2.34}' \
    localhost:8080/vehicles | jq
```

```json
{
  "vehicle": {
    "id": 1,
    "shortcode": "pari",
    "battery": 80,
    "position": {
      "longitude": 48.86, // <- devrait etre 2.34
      "latitude": 2.34    // <- devrait etre 48.86
    }
  }
}
```

- Le bug du contrôleur n'est plus masqué par celui de `newVehicleFromRow` !
- Et si l'on recrée aussi `loin`, la recherche près de Paris renvoie **toujours** `loin`: les données sont toujours mal écrites en base
- Notre test `GET` insère ses données directement en base: il ne teste pas le chemin d'écriture

---

## 🎓 Exercice : testez la création de véhicules

Ajoutez un second test `POST /vehicles` dans `src/app.test.js`

- Envoyez une requête de création avec supertest (💡 `request(app).post(...).send(...)`)
- Validez la réponse HTTP (status et véhicule répondu)
- Validez aussi **l'effet de bord**: ce qui est réellement stocké en base de données
  - 💡 `ST_X(position)` et `ST_Y(position)` permettent de lire la longitude et la latitude d'un point
- ⚠️ Utilisez une latitude et une longitude **différentes** !
- Une fois que votre test échoue d'une façon attendue, corrigez le `CreateVehicleController`
- 💡 Les véhicules déjà mal enregistrés dans votre base de développement resteront faux: supprimez-les (ou recréez la base)

---

## ✅ Solution : testez la création de véhicules

```js
{{< snippet src="snippets/it-boilerplate.js" tags="postonly,testpostbody" >}}
```

---

- N'oubliez pas de vérifier ce que dit `npm run lint` et de corriger les problèmes signalés !
- Une fois que le lint est au vert, n'oubliez pas de créer un commit !

---

## Pourquoi écrire des tests avant de corriger les problèmes ?

{{< figure src="https://miro.medium.com/v2/resize:fit:720/format:webp/1*Zj0iY7lR6NI_-rfsnddLFw.png">}}

---

## 🎓 Exercice : activez les tests dans votre CI et créez-vous une PR

- Ajoutez un commit à votre branche pour modifier votre workflow de CI afin que `npm run test` soit exécuté après le lint à chaque build !
- Ensuite, créez une PR avec votre branche !
- Vous devriez voir votre job de CI vert et vos tests exécutés

---

## ✅ Solution : activez les tests dans votre CI

```yaml
{{< snippet src="snippets/vehicle-server.yml" tags="pr,lint,test">}}
```

---

## Checkpoint 🎯

Nous avons maintenant un moyen systématique de vérifier que la logique de notre application est correcte !

- ❌ Ce n'est pas gratuit, il existe différentes stratégies de tests avec chacunes leurs avantages et inconvenients...
  - Test unitaires, faciles a écrire, rapides et précis
  - Tests d'intégration, plus lourds et complexes, mais capable de tester l'intégralié de l'application
- ⚖️ ... et la nécessité d'avoir une stratégie équilibrée : la pyramide des tests !
🎉 Vous pouvez merger votre PR !

{{% /section %}}
