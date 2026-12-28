const fs = require('fs');
const build = require('../web/build.js');

async function main() {
    try {
        const names = [
            'channels',
            'streams',
            'logos',
            'countries',
            'blocklist'
        ];

        console.log('Downloading IPTV data...');

        const responses = await Promise.all(
            names.map(async name => {
                const response = await fetch(
                    `https://iptv-org.github.io/api/${name}.json`
                );

                if (!response.ok) {
                    throw new Error(
                        `${name}: HTTP ${response.status}`
                    );
                }

                return response.json();
            })
        );

        console.log('Building channel database...');

        // IMPORTANT: build.js expects an array, not an object.
        const o = build(responses);

        if (!o || !Array.isArray(o.ch)) {
            throw new Error('Invalid build output');
        }

        console.log('Total playable channels:', o.ch.length);

        if (o.ch.length === 0) {
            throw new Error('No playable channels found');
        }

        const version = process.env.GITHUB_RUN_NUMBER
            ? Number(process.env.GITHUB_RUN_NUMBER) + 10
            : 0;

        fs.writeFileSync(
            'web/ver.js',
            'window.VER=' + version
        );

        fs.writeFileSync(
            'web/data.js',
            'window.DATA=' + JSON.stringify(o)
        );

        console.log('Data generated successfully!');

    } catch (error) {
        console.error('DATA BUILD FAILED:', error);
        process.exitCode = 1;
    }
}

main();