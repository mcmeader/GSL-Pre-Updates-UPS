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

echo "updating ng-select"
npm install @ng-select/ng-select@latest
git add .

echo "updating msal angular"
npm install @azure/msal-angular@latest
git add .

echo "updating msal browser"
npm install @azure/msal-browser@latest
git add .

echo "updating ionic"
npm install @ionic/angular@latest
git add .

echo "updating jspdf"
npm install jspdf@latest
git add .

echo "updating lodash types"
npm install @types/lodash@latest
git add .

echo "updating moment-timezone"
npm install moment-timezone@latest
git add .

echo "updating mat timepicker"
npm install ngx-mat-timepicker@latest
git add .

echo "updating prettier"
npm install prettier@latest
git add .

echo "updating eslint"
npm install eslint@latest
git add .
git commit -m "update pt 6"

echo "fixing vulnerabilities"
npm audit fix
git add .
git commit -m "update pt 7"

echo "running prettier"
npx prettier --write src/. 
git add .
git commit -m "update pt 8"

echo "rebasing"
git rebase origin/main 
git add .
git commit -m "update packages"

echo "checking project builds"
npm i
ng build
wait(5000)