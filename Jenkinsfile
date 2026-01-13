pipeline {
  agent any

  parameters {
    choice(name: 'PROJECT', choices: ['chromium','firefox','webkit','mobile-chrome','mobile-safari'], description: 'Playwright project')
    choice(name: 'SUITE', choices: ['ui','api','all'], description: 'Which suite to run')
    string(name: 'TEST_PATH', defaultValue: '', description: 'Optional: override test path, e.g. tests/ui/toolshop')
  }

  environment {
    CI = 'true'
    NODE_OPTIONS = '--max-old-space-size=4096'
    // Inject BASE_URL, LOGIN_PATH, E2E_EMAIL, E2E_PASSWORD, API_BASE_URL via Jenkins credentials/env
  }

  stages {
    stage('Checkout') { steps { checkout scm } }

    stage('Install') {
      steps {
        sh 'node -v'
        sh 'npm ci'
        sh 'npx playwright install --with-deps'
      }
    }

    stage('Typecheck') { steps { sh 'npm run typecheck' } }

    stage('Run Tests') {
      steps {
        script {
          def path = params.TEST_PATH?.trim()
          if (!path) {
            if (params.SUITE == 'ui') path = 'tests/ui'
            else if (params.SUITE == 'api') path = 'tests/api'
            else path = 'tests'
          }
          sh "npx playwright test ${path} --project=${params.PROJECT}"
        }
      }
      post {
        always {
          junit 'test-results/junit.xml'
          archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
        }
      }
    }
  }
}
