#!/bin/bash
rm -r src/backup-translations
rm -r src/locale-excel
cp -r src/locale src/backup-translations
rm -r src/locale
ng extract-i18n --format=json
mkdir src/locale
mv messages.json src/locale
cp src/locale/messages.json src/locale/messages.zh.json
cp src/locale/messages.json src/locale/messages.fr.json
cp src/locale/messages.json src/locale/messages.de.json
cp src/locale/messages.json src/locale/messages.es.json
cp src/locale/messages.json src/locale/messages.tr.json
mkdir src/locale-excel
node src/localization-scripts/compiled-scripts/format-localization-files.js
npx prettier --write src/locale
