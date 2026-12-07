SPONGE CAKE APP - how to put it on your iPhone
===============================================

1. HOST IT ON GITHUB PAGES (free, one time, about 5 minutes)
   a. Sign in at github.com (or create a free account).
   b. Click "+" (top right) > New repository.
      Name: sponge-cake   Visibility: Public   > Create repository.
   c. On the new repo page click "uploading an existing file".
   d. Unzip this zip on your computer. Drag EVERYTHING inside the
      sponge-app folder into the upload box.
      Click "Commit changes".
   e. Go to Settings > Pages. Under "Build and deployment":
      Source: Deploy from a branch. Branch: main, folder: / (root). Save.
   f. Wait 1-2 minutes. Your app is at:
      https://YOUR-USERNAME.github.io/sponge-cake/

2. ADD IT TO YOUR IPHONE
   a. Open that link in Safari on the iPhone. Let it load fully.
   b. Tap Share > Add to Home Screen > Add.
   c. Open it once from the home screen while online. After that it
      works with no internet.

NOTES
- Public repo = anyone with the link can see the recipe and photos.
- "Keep screen on" stops the phone sleeping, so timers can beep.
  Starting any timer turns it on for you.
- A running timer survives closing the app; reopen and it continues.
- To change something later: replace the file on GitHub, then in sw.js
  change 'sponge-v1' to 'sponge-v2'. Open the app online (twice) to update.
