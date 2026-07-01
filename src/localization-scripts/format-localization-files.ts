import * as fs from 'fs';
import { sortTranslations } from './sort-translations-by-id';

//Read in new translations and old translations and add the new translations to the old ones,
//replacing any older versions with the new ones.  Also sort all values by the translations
//in alphabetical order
function processFile(
  newFilePath: string,
  oldFilePath: string,
  translationName: string,
) {
  const newData: Record<string, string> = sortTranslations(newFilePath);
  const oldEnglish: Record<string, string> = sortTranslations(
    'src/backup-translations/messages.json',
  );
  const oldData: Record<string, string> = sortTranslations(oldFilePath);

  const newDataEntries = Object.entries(newData);
  const oldEnglishEntries = Object.entries(oldEnglish);
  const oldDataEntries = Object.entries(oldData);

  let fixedTranslations: Record<string, string> = {};
  let changedTranslations: Record<string, string> = {};
  let newTranslations: Record<string, string> = {};

  newDataEntries.forEach((value: string[]) => {
    const oldValIndex = oldDataEntries.findIndex((val) => val[0] === value[0]);
    if (oldValIndex > -1) {
      const oldEnglish = oldEnglishEntries.find(
        (val) => val[0] === value[0],
      ) as [string, string];
      if (oldEnglish[1] === value[1]) {
        //Same Translation as previously
        fixedTranslations = {
          ...fixedTranslations,
          [value[0]]: oldDataEntries[oldValIndex][1],
        };
      } else {
        //Different Translations as previously
        fixedTranslations = { ...fixedTranslations, [value[0]]: value[1] };
        changedTranslations = {
          ...changedTranslations,
          [value[0]]: oldEnglish[1],
        };
      }
      oldDataEntries.splice(oldValIndex, 1);
    } else {
      //New Translation
      fixedTranslations = { ...fixedTranslations, [value[0]]: value[1] };
      newTranslations = { ...newTranslations, [value[0]]: value[1] };
    }
  });

  let sortedTranslations = Object.entries(fixedTranslations).sort((a, b) => {
    return a[1].localeCompare(b[1]);
  });

  const fixedObject = {
    locale: translationName,
    translations: Object.fromEntries(sortedTranslations),
  };

  fs.writeFileSync(newFilePath, `${JSON.stringify(fixedObject)}`);

  exportFullToCSV(
    Object.entries(fixedTranslations),
    Object.entries(changedTranslations),
    Object.entries(newTranslations),
    oldDataEntries,
    translationName,
  );
}

//Sort all translations alphabetically in locale folder
export function exportFullToCSV(
  currentVals: string[][],
  changedVals: string[][],
  newVals: string[][],
  removedVals: string[][],
  language: string,
): void {
  createFile(currentVals, 'current', language);
  createFile(changedVals, 'changed', language);
  createFile(newVals, 'new', language);
  createFile(removedVals, 'removed', language);
}

export function createFile(
  data: string[][],
  fileName: string,
  language: string,
) {
  if (Object.entries(data).length > 0) {
    const exportFileName =
      'src/locale-csv/' + language + '/' + fileName + '.csv';
    let returnVal = '';
    data.forEach((data) => {
      returnVal += `${data[0]}, ${data[1]}\n`;
    });
    fs.writeFileSync(exportFileName, returnVal);
  }
}

processFile(
  'src/locale/messages.zh.json',
  'src/backup-translations/messages.zh.json',
  'zh',
);
processFile(
  'src/locale/messages.fr.json',
  'src/backup-translations/messages.fr.json',
  'fr',
);
processFile(
  'src/locale/messages.de.json',
  'src/backup-translations/messages.de.json',
  'de',
);
processFile(
  'src/locale/messages.json',
  'src/backup-translations/messages.json',
  'en',
);
processFile(
  'src/locale/messages.es.json',
  'src/backup-translations/messages.es.json',
  'es',
);
processFile(
  'src/locale/messages.tr.json',
  'src/backup-translations/messages.tr.json',
  'tr',
);
