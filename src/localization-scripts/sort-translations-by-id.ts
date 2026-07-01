import * as fs from 'fs';

type Translations = {
  locale: string;
  translations: Record<string, string>;
};

//Sort all translations alphabetically in locale folder
export function sortTranslations(filePath: string): Record<string, string> {
  const newFile = JSON.parse(
    fs.readFileSync(filePath, {
      encoding: 'utf8',
      flag: 'r',
    }),
  ) as Translations;

  let sortObject = Object.entries(newFile.translations).sort((a, b) => {
    return a[0].localeCompare(b[0]);
  });

  let newObj = {};

  sortObject.forEach((value) => {
    newObj = { ...newObj, [value[0]]: value[1] };
  });

  return { ...newObj };
}

function writeToFile(newFilePath: string, translationName: string) {
  const newObject = {
    locale: translationName,
    translations: sortTranslations(newFilePath),
  };
  fs.writeFileSync(newFilePath, JSON.stringify(newObject));
}

writeToFile('src/locale/messages.zh.json', 'zh');
writeToFile('src/locale/messages.fr.json', 'fr');
writeToFile('src/locale/messages.de.json', 'de');
writeToFile('src/locale/messages.json', 'en');
writeToFile('src/locale/messages.es.json', 'es');
writeToFile('src/locale/messages.tr.json', 'tr');
