#!/bin/bash
ng extract-i18n --format=json
rm -r src/old-locale
rm -r src/backup-translations
mv src/locale src/old-locale
cp -r src/old-locale src/backup-translations
mkdir src/locale
mv messages.json src/locale
cp src/locale/messages.json src/locale/messages.ch.json
cp src/locale/messages.json src/locale/messages.fr.json
cp src/locale/messages.json src/locale/messages.ge.json
cp src/locale/messages.json src/locale/messages.sp.json
cp src/locale/messages.json src/locale/messages.tu.json
node src/localization-formatter.mjs
rm -r src/old-locale
