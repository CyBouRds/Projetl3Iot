# Instructions pour convertir RAPPORT.md en PDF

## Option 1 : Utiliser Pandoc (Recommandé)

### Installation de Pandoc
1. Téléchargez Pandoc depuis : https://pandoc.org/installing.html
2. Installez Pandoc sur votre système

### Conversion
```bash
pandoc RAPPORT.md -o RAPPORT.pdf --pdf-engine=xelatex -V geometry:margin=1in
```

## Option 2 : Utiliser un service en ligne

1. Allez sur https://www.markdowntopdf.com/
2. Copiez le contenu de RAPPORT.md
3. Collez-le dans l'éditeur
4. Téléchargez le PDF

## Option 3 : Utiliser VS Code

1. Installez l'extension "Markdown PDF" dans VS Code
2. Ouvrez RAPPORT.md
3. Clic droit → "Markdown PDF: Export (pdf)"

## Option 4 : Utiliser Word

1. Ouvrez RAPPORT.md dans Word
2. Word convertira automatiquement le Markdown
3. Insérez vos captures d'écran aux emplacements indiqués
4. Fichier → Enregistrer sous → PDF

