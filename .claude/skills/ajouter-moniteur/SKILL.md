---
name: ajouter-moniteur
description: Ajoute un nouveau moniteur/une nouvelle monitrice à toutes les listes du projet (config Decap, schéma du planning, affichage, aperçu admin). À utiliser quand l'utilisateur dit « j'ai un nouveau moniteur à ajouter » ou donne un prénom de moniteur à ajouter.
---

# Ajouter un moniteur

Argument : le prénom du moniteur (ex. « Charlène »). On ne garde **que le prénom** : si
l'utilisateur donne un nom de famille, l'ignorer. Si plusieurs moniteurs portent le même
prénom, suffixer avec l'initiale du nom (`martineC`, `martineD` → label « Martine C »).

Si le genre n'est pas évident, demander s'il s'agit d'un moniteur ou d'une monitrice (cela
détermine l'avatar).

## Valeurs à déterminer

- **label** : prénom affiché, avec accents et majuscule (`Charlène`, `Anne-Sophie`).
- **clé** : identifiant en camelCase, sans accents ni tirets (`charlene`, `anneSophie`).
- **avatar** : `monitrice.webp` pour une femme, `monitor.webp` pour un homme
  (fichiers dans `public/images/moniteurs/`).

## Où ajouter (4 fichiers, toujours en fin de liste)

1. `public/admin/config.yml` — dans la liste `options` du champ « Moniteurs » :
   `- { label: <label>, value: <clé> }` (même indentation que les entrées voisines).
2. `src/content/config.ts` — ajouter `"<clé>",` à la fin du tableau `teachers`
   (sinon le build refuse la valeur).
3. `src/components/Courses.astro` — deux ajouts :
   - `teacherNames` : `<clé>: '<label>',`
   - `monitorAvatars` : `<clé>: '<avatar>',`
4. `public/admin/planning-preview.js` — `TEACHER_NAMES` : `<clé>: '<label>',`

Vérifier d'abord avec `grep -rn anneSophie src public` (ou la dernière clé ajoutée) que la
liste des endroits n'a pas changé ; ajouter aussi partout ailleurs où apparaît cette clé.
Les mentions génériques de « moniteurs » dans le texte des sections ne sont pas des listes.

## Fin

Résumer les fichiers modifiés. Ne pas commiter sauf demande explicite.
