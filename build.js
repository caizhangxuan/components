const { spawnSync } = require('child_process')
const service = require.resolve('@vue/cli-service/bin/vue-cli-service.js')
const args = ['--openssl-legacy-provider', service, 'build', '--target', 'lib', '--name', 'czx-ui', 'src/index.js']
if (Number(process.versions.node.split('.')[0]) < 17) args.shift()
const result = spawnSync(process.execPath, args, { stdio: 'inherit' })
if (result.error) throw result.error
process.exitCode = result.status === null ? 1 : result.status
