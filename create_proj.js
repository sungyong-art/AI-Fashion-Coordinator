const { execSync } = require('child_process');
const fs = require('fs');

const API_KEY = 'AQ.Ab8RN6Jsme4kqXnGue02c9dHE-KXgTuTiNyaPLgXexSVWWM15g';

try {
    console.log('Creating project...');
    const output = execSync(`npx @_davideast/stitch-mcp tool create_project "{\\"title\\": \\"AI Fashion Coordinator\\"}"`, {
        env: { ...process.env, STITCH_API_KEY: API_KEY },
        encoding: 'utf8'
    });
    console.log('Output:', output);

    // Attempt to extract projectId from output
    const match = output.match(/projectId":\s*"([^"]+)"/);
    if (match) {
        const projectId = match[1];
        fs.writeFileSync('stitch.json', JSON.stringify({ projectId }, null, 2));
        console.log(`Saved projectId: ${projectId}`);
    } else {
        console.log('Could not find projectId in output.');
    }
} catch (error) {
    console.error('Error:', error.message);
    if (error.stdout) console.log('Stdout:', error.stdout);
    if (error.stderr) console.log('Stderr:', error.stderr);
}
