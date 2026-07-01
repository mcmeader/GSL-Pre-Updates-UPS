"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sortTranslations = sortTranslations;
var fs = require("fs");
//Sort all translations alphabetically in locale folder
function sortTranslations(filePath) {
    var newFile = JSON.parse(fs.readFileSync(filePath, {
        encoding: 'utf8',
        flag: 'r',
    }));
    var sortObject = Object.entries(newFile.translations).sort(function (a, b) {
        return a[0].localeCompare(b[0]);
    });
    var newObj = {};
    sortObject.forEach(function (value) {
        var _a;
        newObj = __assign(__assign({}, newObj), (_a = {}, _a[value[0]] = value[1], _a));
    });
    return __assign({}, newObj);
}
function writeToFile(newFilePath, translationName) {
    var newObject = {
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
