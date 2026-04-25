const fs = require('fs')
const {
    join
} = require('path')

const pkg = require('../package.json')

pkg.name = `@avaykumar0006/${pkg.name}`

fs.writeFileSync(join(__dirname, '../package.json'), JSON.stringify(pkg))
