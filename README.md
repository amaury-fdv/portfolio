# Portfolio · Amaury Froidville

Mon portfolio : une seule page qui présente mon parcours, mes projets et comment me contacter.
Codé à la main en **HTML, CSS et JavaScript vanilla**, sans framework ni étape de build.

## Aperçu

- **Présentation** en grille bento : nom, photo du Best Young Driver 2025, prix du hackathon, études, outils
- **Parcours** sur une timeline à l'échelle, de 2023 à aujourd'hui
- **Projets** : Token (hackathon Citizens of Wallonia 2023), La Croquerie (bientôt)
- **Contact** : e-mail et GitHub
- Nav en pilule flottante, version mobile dédiée

## Structure

```
.
├── index.html        # contenu de la page
├── style.css         # mise en page, couleurs, responsive
├── script.js         # lien actif dans la nav au scroll
└── assets/
    └── amaury.jpg    # photo Best Young Driver 2025
```

## Design

| | |
|:--|:--|
| Couleurs | bordeaux `#9C0820`, jaune `#FFC21A`, noir `#111111`, gris `#F1F1F1`, blanc |
| Typos | [Funnel Display](https://fonts.google.com/specimen/Funnel+Display) pour les titres, [Funnel Sans](https://fonts.google.com/specimen/Funnel+Sans) pour le texte |
| Responsive | grille 12 colonnes en desktop, une colonne sous 940 px |
| Accessibilité | liens et boutons natifs, textes alternatifs, animations coupées si « réduire les animations » est activé |

La couleur d'accent se change en une ligne, en haut de `style.css` :

```css
:root { --accent: #9C0820; }
```

## Contact

[amaury.froidville@gmail.com](mailto:amaury.froidville@gmail.com) · [github.com/amaury-fdv](https://github.com/amaury-fdv)

---

© 2026 Amaury Froidville · Tous droits réservés. Photo Best Young Driver © RACB.
