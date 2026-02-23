const { execSync } = require('child_process');
const fs = require('fs');

const API_KEY = 'AQ.Ab8RN6Jsme4kqXnGue02c9dHE-KXgTuTiNyaPLgXexSVWWM15g';
const PROJECT_ID = '8726783676302689598';
const PROMPT = fs.readFileSync('next-prompt.md', 'utf8');

const task = {
    projectId: `projects/${PROJECT_ID}`,
    prompt: PROMPT,
    deviceType: 'DESKTOP'
};

try {
    console.log('Generating screen...');
    const output = execSync(`npx @_davideast/stitch-mcp tool generate_screen_from_text "${JSON.stringify(task).replace(/"/g, '\\"')}"`, {
        env: { ...process.env, STITCH_API_KEY: API_KEY },
        encoding: 'utf8'
    });
    console.log('Output:', output);

    // Extract screenId
    const match = output.match(/name":\s*"projects\/[^/]+\/screens\/([^"]+)"/);
    if (match) {
        const screenId = match[1];
        console.log(`Success! screenId: ${screenId}`);
        fs.writeFileSync('last_screen.json', JSON.stringify({ screenId, projectId: PROJECT_ID }, null, 2));
    } else {
        console.log('Could not find screenId in output.');
    }
} catch (error) {
    console.error('Error:', error.message);
    if (error.stdout) console.log('Stdout:', error.stdout);
    if (error.stderr) console.log('Stderr:', error.stderr);
}
