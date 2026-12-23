+++
weight = 140
+++

{{% section %}}

{{< slide template="invert" >}}

## Analyse Statique de Code

(lint)

---

## Pourquoi faire de l'analyse statique ?

- **Objectif**: améliorer les capacités de notre CI à détecter des problèmes
  - Plus on détecte les problèmes tôt, moins ils seront coûteux !
- Un `linter` est un programme qui parcourt une base de code à la recherche d'erreurs sans exécuter le programme.
- Ces outils permettent de détecter de nombreuses erreurs de types variés
- Ils permettent de garantir aussi une utilisation uniforme du langage dans une base de code

---

Par exemple

- Appel d'une fonction asynchrone sans utiliser await
- Utilisation d'une variable non déclarée
- Problèmes d'indentation
- Risque d'injection SQL ou d'exécution arbitraire de commandes
- Utilisation de "nombres magiques"...

---

## Javascript et les erreurs "silencieuses"

```js
function getDiscount(user) {
  if (user.isPremium = true) {
    return discont;
  }
  return 0;
}
```

- Ce code se charge sans aucune erreur : JavaScript n'a pas de compilateur pour nous prévenir !
- Il est pourtant **faux**:
  - `=` au lieu de `===` : on **assigne** `isPremium` au lieu de le comparer, la condition est toujours vraie
  - `discont` n'existe pas: le programme plantera... mais seulement à l'exécution, en production 💥
- ➡️ Le linter est notre premier filet de sécurité, avant même d'exécuter le code !

---

## ESLint

[https://eslint.org](https://eslint.org/)

- Le linter prédominant de la communauté Javascript
- Construit autour de l'idée de **règles**
- Une **règle** vérifie qu'un bout de code valide une certaine attente, et indique comment le corriger
- ESLint embarque des [centaines de règles par défaut](https://eslint.org/docs/latest/rules)
- Mais est aussi facilement extensible à l'aide de plugins

---

## 🎓 Exercice : mettez en place ESLint dans votre projet

Dans une nouvelle branche, à jour de `main`, de votre dépot `vehicle-server`

- Mettez en place `eslint` en suivant le [guide de mise en place](https://eslint.org/docs/latest/use/getting-started)
- On souhaite activer les règles recommandées (`js/recommended`)
- ⚠️ Notre projet utilise des modules CommonJS (`require`) et s'exécute avec Node.js : pensez à le déclarer dans la configuration !
  - 💡 [`sourceType`](https://eslint.org/docs/latest/use/configure/language-options) et le paquet [`globals`](https://www.npmjs.com/package/globals)
- On souhaite aussi que `npm run lint` exécute l'analyse statique du code source du projet (`./src`) !
- Corrigez éventuellement les erreurs et avertissements signalés.
  - 💡 ESLint peut corriger certaines erreurs automatiquement ! (`npx eslint --help` ?)

---

## ✅ Solution : mettez en place ESLint dans votre projet

1. On ajoute les dépendances de développement au package npm du projet

```bash
npm install --save-dev eslint @eslint/js globals
```

2. On ajoute la configuration ESLint

```js
// ./eslint.config.mjs
import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    files: ['**/*.js'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
        ...globals.jest, // Utile plus tard pour nos fichiers de tests !
      },
    },
  },
]);
```

---

3. On ajoute un script lint au fichier package.json

```json
{
...
  "scripts":{
    // ...
    "lint": "eslint ./src"
  }
}
```

4. On lance le lint et on applique la correction automatique

```bash
npx eslint --fix ./src
npm run lint
```

---

## 🎓 Exercice : ouvrez une PR qui ajoute l'exécution du lint à votre workflow de CI

Nous voulons maintenant que le workflow de CI exécute le lint après l'installation des dépendances.

---

## ✅ Solution : ouvrez une PR qui ajoute l'exécution du lint à votre workflow de CI

1. On crée un commit rajoutant les outils de lint et leur configuration
2. On rajoute un autre commit qui rajoute un `step` executant `npm run lint` dans le workflow de CI
3. On ouvre une PR avec ces changements

---

```yaml
{{< snippet src="snippets/vehicle-server.yml" tags="pr,lint">}}
```

---

## 🎯 Checkpoint

Nous avons vu:

- L'analyse statique détecte des problèmes sans exécuter le code, un atout précieux en Javascript où aucun compilateur ne vérifie notre code
- Cela permet de détecter des problèmes et d'assurer une bonne utilisation du langage
- Nous avons mis en place ESLint
- Et notre workflow vérifie que notre base de code respecte toutes les règles de lint !
- ➡️ Si le CI est vert, vous pouvez merger votre PR !

{{% /section %}}
