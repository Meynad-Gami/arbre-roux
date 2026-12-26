# Ascendance de Dominique Roux

Arbre généalogique d'une famille du Jura : **490 ancêtres sur treize générations**, de 1968 jusqu'aux années 1590.

Site statique, sans dépendance ni outil de build. Il s'affiche entièrement même si le JavaScript est désactivé ; le script n'ajoute que l'interactivité (éventail que l'on recentre, arbre dépliable, recherche).

## Pages

| Fichier | Contenu |
|---|---|
| `index.html` | Éventail d'ascendance sur sept générations |
| `arbre.html` | Les 490 fiches, dépliables, avec recherche |
| `vies.html` | Métiers relevés sur les actes, village, statistiques |
| `chronologie.html` | Naissances par décennie, générations, patronymes |
| `sources.html` | Journal de vérification et sources |

## Sources

Cinq actes lus directement sur les registres numérisés des Archives départementales du Jura (Publy 3E/10522 et 3E/8164, Songeson 3E/8300), le fichier des décès de l'INSEE, et les bases Geneanet de Gérard Jaillet, Raymond Bugnard, Jean-Charles Dhaussy et Jorick Petit.

Dix ancêtres portent la mention « acte vu » : leur filiation a été lue sur le registre original. Au-delà, l'arbre repose sur un travail de seconde main, signalé comme tel dans la page Sources.

## Vie privée

Les trois personnes vivantes ne figurent qu'avec les éléments fournis par la famille. Les pages demandent aux moteurs de recherche de ne pas les indexer (`robots.txt` et balise `noindex`) : le site reste accessible à qui a le lien, sans apparaître dans les résultats de recherche. Retirer ces deux garde-fous suffit à le rendre indexable.

## Mise en ligne

Déposer ces fichiers à la racine d'un dépôt GitHub, puis *Settings → Pages → Source : Deploy from a branch → main / (root)*.
