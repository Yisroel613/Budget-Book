BUDGET BOOK - INSTALLABLE APP

These files turn Budget Book into an app you can install on your tablet and computer.
It works offline, has its own icon, and keeps your data only on your device.

1. Put the files online (free, one time) with GitHub Pages:
   - Create a free account at github.com and make a new repository, e.g. "budget-book".
   - Upload ALL the files from this folder (index.html, sw.js, manifest.webmanifest, the icons).
   - Go to Settings -> Pages -> Source: "Deploy from a branch", Branch: main, folder: / (root). Save.
   - After a minute your app is at https://YOUR-NAME.github.io/budget-book/
   Only the app's code is online. Your budget data never leaves your device.

2. Install it:
   - Tablet/phone (Chrome or Brave): open the link -> menu (three dots) -> "Install app" (or "Add to Home screen").
   - Computer (Chrome or Edge): open the link -> click the install icon in the address bar.

3. Move your data in: in your current Budget Book, Export & backup -> Create backup.
   In the installed app, Export & backup -> Restore from backup.

Optional - real Android app file (APK): go to pwabuilder.com, enter your GitHub Pages link,
and choose "Package for stores" -> Android. It builds an APK you can install, or publish on Google Play.

Updates: when you get a new index.html, upload it to the same repository. The installed app
picks it up the next time it opens with internet.
