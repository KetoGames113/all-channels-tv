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

        const responses = await Promise.all(
            names.map(async name => {
                const r = await fetch(
                    `https://iptv-org.github.io/api/${name}.json`
                );

                if (!r.ok) {
                    throw new Error(
                        `${name}: HTTP ${r.status}`
                    );
                }

                return r.json();
            })
        );

        const data = {};
        names.forEach((name, i) => {
            data[name] = responses[i];
        });

        const o = build(data);

        if (!o || !Array.isArray(o.ch)) {
            throw new Error('Invalid build output');
        }

        console.log('Channels:', o.ch.length);

        if (o.ch.length < 1000) {
            console.warn(
                'Warning: Channel count is below 1000. Continuing.'
            );
        }

        fs.writeFileSync(
            'web/ver.js',
            'window.VER=' +
            (process.env.GITHUB_RUN_NUMBER
                ? +process.env.GITHUB_RUN_NUMBER + 10
                : 0)
        );

        fs.writeFileSync(
            'web/data.js',
            'window.DATA=' + JSON.stringify(o)
        );

        console.log('Data generated successfully.');

    } catch (error) {
        console.error('DATA BUILD FAILED:', error);
        process.exitCode = 1;
    }
}

main();

fetch(
    'https://site.api.espn.com/apis/site/v2/sports/soccer/ksa.1/scoreboard?dates=20261227-20270110'
)
.then(r => {
    if (!r.ok) throw new Error(`ESPN HTTP ${r.status}`);
    return r.json();
})
.then(j => {
    console.log('Matches:', (j.events || []).length);
})
.catch(e => {
    console.log('Matches error:', e.message);
});