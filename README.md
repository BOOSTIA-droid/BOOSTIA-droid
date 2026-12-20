# Boostia Web Development — site vitrine

Site statique pour Boostia Web Development, publié via GitHub Pages et disponible en français et en arabe. Le code est volontairement léger : HTML, CSS et JavaScript natifs, sans dépendance de build. Le site conserve le logo SVG fourni.

## Fichiers

- `index.html` — page d’accueil, métadonnées SEO, logo, services, approche et formulaire.
- `styles.css` — design responsive, états de focus, préférences de mouvement réduit et ajustements RTL.
- `script.js` — textes français/arabe, changement de langue, navigation mobile et envoi AJAX FormSubmit.
- `privacy-policy.html` — politique de confidentialité bilingue.
- `robots.txt` et `sitemap.xml` — règles et pages destinées aux robots d’indexation.
- `CNAME` — domaine personnalisé `boostiawebdevelopment.com`.
- `manus-routes.json` — manifeste des pages.

## Modifier les coordonnées

Le formulaire et les liens de contact utilisent l’adresse `boostiawebdevelopment@gmail.com`. Le numéro de téléphone et WhatsApp sont configurés dans `index.html` et `script.js`. Si une coordonnée change, mettez à jour les deux liens concernés et la politique de confidentialité au besoin.

## Formulaire

Le formulaire transmet nom, adresse e-mail, téléphone facultatif, type de projet, budget facultatif et message à FormSubmit. Avec JavaScript, l’envoi utilise l’endpoint AJAX documenté par FormSubmit et le visiteur reste sur la page. Sans JavaScript, l’attribut `action` HTML fournit le chemin de secours. Les contrôles natifs du navigateur restent actifs; un champ honeypot est conservé et le CAPTCHA n’est pas désactivé. La réception effective dépend de la confirmation de l’adresse par FormSubmit et doit être vérifiée avec un envoi réel.

## Langues

Le sélecteur FR / عربي remplace le contenu, met à jour `lang`, `dir`, le titre et la description, et mémorise la préférence dans le stockage local lorsqu’il est disponible. La variante arabe peut aussi être partagée avec `?lang=ar`.

## Publier avec GitHub Pages

1. Pousser les fichiers du dépôt sur la branche principale.
2. Dans **Settings → Pages**, activer **Deploy from a branch** et sélectionner la branche principale ainsi que le dossier `/ (root)`.
3. Vérifier le domaine personnalisé, le DNS et l’option HTTPS dans la section Pages.
4. Tester la page d’accueil, `/privacy-policy.html`, `/robots.txt` et `/sitemap.xml` sur le domaine après le déploiement.

Un push depuis cette copie locale n’a pas été effectué. Le déploiement et les accès au compte doivent être faits par une personne authentifiée disposant des droits du dépôt.
