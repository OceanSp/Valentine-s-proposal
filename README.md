# Page Saint-Valentin 💕

Une page romantique et interactive pour poser LA question de la Saint-Valentin ! Créée avec HTML, CSS et JavaScript vanilla, avec des animations douces et des effets interactifs adorables.

## Caractéristiques

- 💖 **Design Romantique** - Thème rose et rouge avec gradient doux
- 📸 **Polaroids Flottants** - 5 cadres photo style polaroid avec rotations différentes
- ✨ **Animations Douces** - Cœurs flottants, effets de survol, et confettis
- 🎯 **Interactions Amusantes** - Le bouton "Non" s'échappe et rétrécit !
- 📱 **Responsive** - S'adapte parfaitement à tous les écrans
- 💕 **Sans Framework** - Performance optimale avec du vanilla JavaScript

## Éléments Interactifs

1. **Question Centrale** - "Veux-tu être ma valentine ?" avec police cursive
2. **Bouton Oui** - Déclenche une célébration avec confettis de cœurs
3. **Bouton Non** - S'échappe quand on essaie de le survoler (et devient plus petit!)
4. **Polaroids** - 5 placeholders pour vos photos (tailles S, M, L avec rotations)
5. **Cœurs Animés** - Arrière-plan avec des cœurs qui flottent continuellement

## Getting Started

### Option 1: Using npm (Recommended)
Install dependencies and start the development server:

```bash
npm install
npm start
```

This will automatically open `http://localhost:8000` in your browser.

### Option 2: Open Directly
Simply open `index.html` in your web browser.

### Option 3: Use Other Servers
If you prefer alternative methods:

```bash
# Using Python
python3 -m http.server 8000

# Using npx (no install needed)
npx http-server

# Using VS Code Live Server extension
Right-click on index.html → "Open with Live Server"
```

Then navigate to `http://localhost:8000` in your browser.

## Personnalisation

### Couleurs
Modifiez les variables CSS dans `styles.css`:

```css
:root {
    --valentine-pink: #ff69b4;
    --valentine-red: #ff1744;
    --valentine-light-pink: #ffb6d9;
    /* ... plus de variables */
}
```

### Ajouter vos Photos
Remplacez les placeholders dans `index.html` :

```html
<div class="polaroid-image">
    <!-- Remplacez ceci: -->
    <div class="placeholder-text">Photo 1</div>
    <!-- Par ceci: -->
    <img src="votre-photo.jpg" alt="Description" style="width: 100%; height: 100%; object-fit: cover;">
</div>
```

### Texte et Messages
- Modifiez la question principale dans `index.html`
- Changez les légendes des polaroids
- Personnalisez le message de succès dans la modal

### Tailles des Polaroids
Dans le CSS, vous pouvez ajuster :
- `.polaroid-small`: 180px (taille S)
- `.polaroid-medium`: 240px (taille M)  
- `.polaroid-large`: 320px (taille L)

### Rotations
Modifiez les angles dans les classes `.polaroid-1` à `.polaroid-5` avec `transform: rotate(Xdeg)`

## Interactions Amusantes

### Bouton "Non"
- S'échappe quand vous essayez de le survoler 🏃
- Devient plus petit à chaque tentative
- Le bouton "Oui" devient plus grand en même temps!
- Après plusieurs tentatives, il devient évident qu'il faut dire "Oui" 😊

### Bouton "Oui"  
- Déclenche une animation de confettis de cœurs
- Affiche un message de célébration
- Crée une explosion de 50 cœurs animés

### Polaroids
- Effet de survol avec zoom et ombre
- Animations flottantes continues
- Inclinaisons différentes pour un effet naturel

## Compatibilité

- ✅ Chrome (dernière version)
- ✅ Firefox (dernière version)  
- ✅ Safari (dernière version)
- ✅ Edge (dernière version)
- ✅ Navigateurs mobiles (iOS & Android)

## Performance

- 🚀 Aucune dépendance externe
- ⚡ JavaScript vanilla optimisé
- 💫 Animations GPU-accelerées
- 📦 Chargement ultra-rapide

## License

Libre d'utilisation pour projets personnels et commerciaux.

## Crédits

Fait avec 💕 en utilisant HTML, CSS, et JavaScript vanilla.

---

### Conseils d'Utilisation

1. **Ajoutez vos propres photos** dans les polaroids pour le rendre personnel
2. **Personnalisez le message** selon votre relation
3. **Testez le bouton "Non"** avant de montrer (c'est hilarant!) 
4. **Partagez l'URL** ou hébergez-le en ligne pour surprendre votre valentine

Bonne Saint-Valentin! 💕🎉
