"use strict";
var __assign =
  (this && this.__assign) ||
  function () {
    __assign =
      Object.assign ||
      function (t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];
          for (var p in s)
            if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
        }
        return t;
      };
    return __assign.apply(this, arguments);
  };
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportFullToCSV = exportFullToCSV;
exports.createFile = createFile;
var fs = require("fs");
var sort_translations_by_id_1 = require("./sort-translations-by-id");
//Read in new translations and old translations and add the new translations to the old ones,
//replacing any older versions with the new ones.  Also sort all values by the translations
//in alphabetical order
function processFile(newFilePath, oldFilePath, translationName) {
  var newData = (0, sort_translations_by_id_1.sortTranslations)(newFilePath);
  var oldEnglish = (0, sort_translations_by_id_1.sortTranslations)(
    "src/backup-translations/messages.json",
  );
  var oldData = (0, sort_translations_by_id_1.sortTranslations)(oldFilePath);
  var newDataEntries = Object.entries(newData);
  var oldEnglishEntries = Object.entries(oldEnglish);
  var oldDataEntries = Object.entries(oldData);
  var fixedTranslations = {};
  var changedTranslations = {};
  var newTranslations = {};
  newDataEntries.forEach(function (value) {
    var _a, _b, _c, _d, _e;
    var oldValIndex = oldDataEntries.findIndex(function (val) {
      return val[0] === value[0];
    });
    if (oldValIndex > -1) {
      var oldEnglish_1 = oldEnglishEntries.find(function (val) {
        return val[0] === value[0];
      });
      if (oldEnglish_1[1] === value[1]) {
        //Same Translation as previously
        fixedTranslations = __assign(
          __assign({}, fixedTranslations),
          ((_a = {}), (_a[value[0]] = oldDataEntries[oldValIndex][1]), _a),
        );
      } else {
        //Different Translations as previously
        fixedTranslations = __assign(
          __assign({}, fixedTranslations),
          ((_b = {}), (_b[value[0]] = value[1]), _b),
        );
        changedTranslations = __assign(
          __assign({}, changedTranslations),
          ((_c = {}), (_c[value[0]] = oldEnglish_1[1]), _c),
        );
      }
      oldDataEntries.splice(oldValIndex, 1);
    } else {
      //New Translation
      fixedTranslations = __assign(
        __assign({}, fixedTranslations),
        ((_d = {}), (_d[value[0]] = value[1]), _d),
      );
      newTranslations = __assign(
        __assign({}, newTranslations),
        ((_e = {}), (_e[value[0]] = value[1]), _e),
      );
    }
  });
  var sortedTranslations = Object.entries(fixedTranslations).sort(
    function (a, b) {
      return a[1].localeCompare(b[1]);
    },
  );
  var fixedObject = {
    locale: translationName,
    translations: Object.fromEntries(sortedTranslations),
  };
  fs.writeFileSync(newFilePath, "".concat(JSON.stringify(fixedObject)));
  exportFullToCSV(
    Object.entries(fixedTranslations),
    Object.entries(changedTranslations),
    Object.entries(newTranslations),
    oldDataEntries,
    translationName,
  );
}
//Sort all translations alphabetically in locale folder
function exportFullToCSV(
  currentVals,
  changedVals,
  newVals,
  removedVals,
  language,
) {
  createFile(currentVals, "current", language);
  createFile(changedVals, "changed", language);
  createFile(newVals, "new", language);
  createFile(removedVals, "removed", language);
}
function createFile(data, fileName, language) {
  if (Object.entries(data).length > 0) {
    var exportFileName = "src/locale-csv/" + language + "/" + fileName + ".csv";
    var returnVal_1 = "";
    data.forEach(function (data) {
      returnVal_1 += "".concat(data[0], ", ").concat(data[1], "\n");
    });
    fs.writeFileSync(exportFileName, returnVal_1);
  }
}
processFile(
  "src/locale/messages.zh.json",
  "src/backup-translations/messages.zh.json",
  "zh",
);
processFile(
  "src/locale/messages.fr.json",
  "src/backup-translations/messages.fr.json",
  "fr",
);
processFile(
  "src/locale/messages.de.json",
  "src/backup-translations/messages.de.json",
  "de",
);
processFile(
  "src/locale/messages.json",
  "src/backup-translations/messages.json",
  "en",
);
processFile(
  "src/locale/messages.es.json",
  "src/backup-translations/messages.es.json",
  "es",
);
processFile(
  "src/locale/messages.tr.json",
  "src/backup-translations/messages.tr.json",
  "tr",
);
