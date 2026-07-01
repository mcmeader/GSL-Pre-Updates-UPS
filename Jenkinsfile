timeout(time: 2, unit: 'HOURS') {
    node('GeNeSiS-Agent') {
        // General
        def folderName = "C:\\GSL_Workspace\\Branches\\${env.BRANCH_NAME}"
        def npmrcSource = "C:\\.npmrc"
        def userConfig = "%USERPROFILE%"
        def source = "dist\\tundra-angular"

        // Dev External Environment
        def devExternalTarget = "Q:\\"
        def removedevSVGFolder = "${devExternalTarget}svg"
        def removedevAssetFolder = "${devExternalTarget}assets"
        def removedevBrowserFolder = "${devExternalTarget}browser"
        def removedevMediaFolder = "${devExternalTarget}media"
        def devExternalConnection = "C:\\GSL_Workspace\\Connections\\devexternal.bat"

        // UAT External Environment
        def uatExternalTarget = "R:\\"
        def removeuatSVGFolder = "${uatExternalTarget}svg"
        def removeuatAssetFolder = "${uatExternalTarget}assets"
        def removeuatBrowserFolder = "${uatExternalTarget}browser"
        def removeuatMediaFolder = "${uatExternalTarget}media"
        def uatExternalConnection = "C:\\GSL_Workspace\\Connections\\uatexternal.bat"

        // Production W Environment
        def prodTarget = "S:\\"
        def removeprodSVGFolder = "${prodTarget}svg"
        def removeprodAssetFolder = "${prodTarget}assets"
        def removeprodBrowserFolder = "${prodTarget}browser"
        def removeprodMediaFolder = "${prodTarget}media"
        def prodConnection = "C:\\GSL_Workspace\\Connections\\prod.bat"

        // Production RR Environment
        def prodTargetRR = "Y:\\"
        def removeprodRRSVGFolder = "${prodTargetRR}svg"
        def removeprodRRAssetFolder = "${prodTargetRR}assets"
        def removeprodRRBrowserFolder = "${prodTargetRR}browser"
        def removeprodRRMediaFolder = "${prodTargetRR}media"
        def prodConnectionRR = "C:\\GSL_Workspace\\Connections\\prod-RR.bat"

        // ========================================================================
        // WORKSPACE & BUILD PIPELINE
        // ========================================================================
        ws("${folderName}") {
            try {
                stage('Checkout') {
                    checkout([
                        $class: 'GitSCM',
                        branches: [[name: "${env.BRANCH_NAME}"]],
                        doGenerateSubmoduleConfigurations: false,
                        extensions: [],
                        gitTool: 'Git - Windows',
                        submoduleCfg: [],
                        userRemoteConfigs: [[
                            credentialsId: 'Genesis-ADO-Credentials',
                            url: 'https://dev.azure.com/UPSProd4/P4AG_GeNeSIS/_git/genesis-GSL_Web_Modernization'
                        ]]
                    ])
                }

                stage('Package Restore') {
                    bat "npm cache clean --force"
                    bat "npm install"
                    echo 'All Packages Installed Successfully'
                }

                // ========================================================================
                // Unit Tests & Code Quality
                // ========================================================================
                // try {
                //     timeout(time: 2, unit: 'MINUTES') {
                //         stage('Run Unit Tests') {
                //             bat "npm run test-coverage"
                //         }
                //     }
                // } catch (error) {
                //     echo 'Test timeout reached, continuing to next stage'
                // }

                // stage('SonarQube Scan') {
                //     bat "sonar-scanner"
                // }

                // timeout(time: 10, unit: 'MINUTES') {
                //     stage('SonarQube Verification') {
                //         input(message: "Do not proceed if Sonar Scan has Failed")
                //     }
                // }

                // ========================================================================
                //  Development Environment Build
                // ========================================================================
                stage('Build Application for External Dev') {
                    bat "npx ng build --configuration=development"
                    echo 'Application Built Successfully'
                }

                stage('Connect to Dev External Server') {
                    bat "call ${devExternalConnection}"
                }

                stage('Delete files from Dev External Server') {
                    if (fileExists("${removedevSVGFolder}")) {
                        bat "rmdir /s /q ${removedevSVGFolder}"
                    }
                    if (fileExists("${removedevAssetFolder}")) {
                        bat "rmdir /s /q ${removedevAssetFolder}"
                    }
                    if (fileExists("${removedevBrowserFolder}")) {
                        bat "rmdir /s /q ${removedevBrowserFolder}"
                    }
                    if (fileExists("${removedevMediaFolder}")) {
                        bat "rmdir /s /q ${removedevMediaFolder}"
                    }
                    bat "del /q ${devExternalTarget}*"
                }

                stage('Copy Files to Dev External Server') {
                    bat "xcopy /e ${source} ${devExternalTarget}"
                }

                // ========================================================================
                // UAT Environment Deployment
                // ========================================================================

                // stage('Build Application for UAT') {
                //     bat "npx ng build --configuration=user-acceptance-testing"
                //     echo 'Application Built Successfully'
                // }

                // stage('Connect to UAT External Server') {
                //     bat "call ${uatExternalConnection}"
                // }

                // stage('Delete files from UAT External Server') {
                //     if (fileExists("${removeuatSVGFolder}")) {
                //         bat "rmdir /s /q ${removeuatSVGFolder}"
                //     }
                //     if (fileExists("${removeuatAssetFolder}")) {
                //         bat "rmdir /s /q ${removeuatAssetFolder}"
                //     }
                //     if (fileExists("${removeuatBrowserFolder}")) {
                //         bat "rmdir /s /q ${removeuatBrowserFolder}"
                //     }
                //     if (fileExists("${removeuatMediaFolder}")) {
                //         bat "rmdir /s /q ${removeuatMediaFolder}"
                //     }
                //     bat "del /q ${uatExternalTarget}*"
                // }

                // stage('Copy Files to UAT Server') {
                //     bat "xcopy /e ${source} ${uatExternalTarget}"
                // }

                // ========================================================================
                // Production Environment Build
                // ========================================================================
                // stage('Build Application for Production') {
                //     bat "npx ng build --configuration=production"
                //     bat "node csp-scripts/create-csp-step.js"
                //     bat "node csp-scripts/create-web-config.js"
                //     echo 'Application Built Successfully'
                // }

                // stage('Connect to Production Server') {
                //     bat "call ${prodConnection}"
                // }

                // stage('Delete files from Production Server') {
                //     if (fileExists("${removeprodSVGFolder}")) {
                //         bat "rmdir /s /q ${removeprodSVGFolder}"
                //     }
                //     if (fileExists("${removeprodAssetFolder}")) {
                //         bat "rmdir /s /q ${removeprodAssetFolder}"
                //     }
                //     if (fileExists("${removeprodBrowserFolder}")) {
                //         bat "rmdir /s /q ${removeprodBrowserFolder}"
                //     }
                //     if (fileExists("${removeprodMediaFolder}")) {
                //         bat "rmdir /s /q ${removeprodMediaFolder}"
                //     }
                //     bat "del /q ${prodTarget}*"
                // }

                // stage('Copy Files to Production Server') {
                //     bat "xcopy /e ${source} ${prodTarget}"
                // }

                // ========================================================================
                // Production RR Environment Build
                // ========================================================================
                // timeout(time: 10, unit: 'MINUTES') {
                //     stage('Prod RR Environment Build Gate') {
                //         input(message: "Should we continue?")
                //     }
                // }

                // stage('Build Application for Production RR') {
                //     bat "npx ng build --configuration=production"
                //     bat "node csp-scripts/create-csp-step.js"
                //     bat "node csp-scripts/create-web-config.js"
                //     echo 'Application Built Successfully'
                // }

                // stage('Connect to Production RR Server') {
                //     bat "call ${prodConnectionRR}"
                // }

                // stage('Delete files from Production RR Server') {
                //     if (fileExists("${removeprodRRSVGFolder}")) {
                //         bat "rmdir /s /q ${removeprodRRSVGFolder}"
                //     }
                //     if (fileExists("${removeprodRRAssetFolder}")) {
                //         bat "rmdir /s /q ${removeprodRRAssetFolder}"
                //     }
                //     if (fileExists("${removeprodRRBrowserFolder}")) {
                //         bat "rmdir /s /q ${removeprodRRBrowserFolder}"
                //     }
                //     if (fileExists("${removeprodRRMediaFolder}")) {
                //         bat "rmdir /s /q ${removeprodRRMediaFolder}"
                //     }
                //     bat "del /q ${prodTargetRR}*"
                // }

                // stage('Copy Files to Production RR Server') {
                //     bat "xcopy /e ${source} ${prodTargetRR}"
                // }
            } catch (e) {
                throw e
            } finally {
                cleanWs notFailBuild: true
            }
        }
    }
}