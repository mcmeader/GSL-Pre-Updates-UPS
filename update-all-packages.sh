#!/bin/bash
echo "updating all packages to current minor version"
npm update
git add .
git commit -m "update pt 0"

echo "updating typescript"
npm install typescript@latest
git add .
git commit -m "update pt 1"

echo "updating angular core"
 ng update @angular/core
git add .
git commit -m "update pt 2"

echo "updating angular cli"
 ng update @angular/cli
git add .
git commit -m "update pt 3"

echo "updating angular material"
 ng update @angular/material     
git add .
git commit -m "update pt 4"

echo "updating angular schematics"
 ng update @angular-eslint/schematics   
git add .
git commit -m "update pt 5"

echo "updating karma"
npm install karma@latest
git add .
git commit -m "update pt 6"

# echo "updating ng-select"
# npm install @ng-select/ng-select@latest
# git add .
# git commit -m "update pt 7"

echo "updating msal angular"
npm install @azure/msal-angular@latest
git add .
git commit -m "update pt 8"

echo "updating msal browser"
npm install @azure/msal-browser@latest
git add .
git commit -m "update pt 9"

echo "updating ionic"
npm install @ionic/angular@latest
git add .
git commit -m "update pt 10"

echo "updating jspdf"
npm install jspdf@latest
git add .
git commit -m "update pt 11"

echo "updating lodash"
npm install lodash@latest
git add .
git commit -m "update pt 12"

echo "updating lodash types"
npm install @types/lodash@latest
git add .
git commit -m "update pt 13"

echo "updating moment-timezone"
npm install moment-timezone@latest
git add .
git commit -m "update pt 14"

echo "updating material timepicker"
npm install ngx-material-timepicker@latest
git add .
git commit -m "update pt 15"

echo "updating prettier"
npm install prettier@latest
git add .
git commit -m "update pt 16"

echo "updating eslint"
npm install eslint@latest
git add .
git commit -m "update pt 17"

echo "fixing vulnerabilities"
npm audit -f fix
git add .
git commit -m "update pt 18"

echo "running prettier"
npx prettier --write src/. 
git add .
git commit -m "update pt 19"

echo "rebasing"
git rebase origin/main 
git add .
git commit -m "update packages"

echo "checking project builds"
npm i
ng build
wait(5000)