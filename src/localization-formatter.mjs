import * as fs from "fs";

//Read in new translations and old translations and add the new translations to the old ones,
//replacing any older versions with the new ones.  Also sort all values by the translations
//in alphabetical order
function processFile(newFilePath, oldFilePath, translationName) {
  const newFile = JSON.parse(
    fs.readFileSync(newFilePath, {
      encoding: "utf8",
      flag: "r",
    }),
  );
  const oldFile = JSON.parse(
    fs.readFileSync(oldFilePath, {
      encoding: "utf8",
      flag: "r",
    }),
  );

  let sortObject = Object.entries(newFile.translations).sort((a, b) => {
    return a[1].localeCompare(b[1]);
  });

  let newObj = {};

  sortObject.forEach((value) => {
    newObj = { ...newObj, [value[0]]: value[1] };
  });

  let sortOldObject = Object.entries(oldFile.translations).sort((a, b) => {
    return a[1].localeCompare(b[1]);
  });

  let oldObj = {};

  sortOldObject.forEach((value) => {
    oldObj = { ...oldObj, [value[0]]: value[1] };
  });

  const newTranslations = { ...oldObj, ...newObj };
  const newObject = {
    locale: translationName,
    translations: newTranslations,
  };
  fs.writeFileSync(newFilePath, JSON.stringify(newObject), (err) => {
    console.log("ERROR writing to file: ", newFilePath);
  });
}
processFile(
  "src/locale/messages.ch.json",
  "src/old-locale/messages.ch.json",
  "zh",
);
processFile(
  "src/locale/messages.fr.json",
  "src/old-locale/messages.fr.json",
  "fr",
);
processFile(
  "src/locale/messages.ge.json",
  "src/old-locale/messages.ge.json",
  "de",
);
processFile("src/locale/messages.json", "src/old-locale/messages.json", "en");
processFile(
  "src/locale/messages.sp.json",
  "src/old-locale/messages.sp.json",
  "es",
);
processFile(
  "src/locale/messages.tu.json",
  "src/old-locale/messages.tu.json",
  "tr",
);
