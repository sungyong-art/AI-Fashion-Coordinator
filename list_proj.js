const { execSync } = require('child_process');

const API_KEY = 'AQ.Ab8RN6Jsme4kqXnGue02c9dHE-KXgTuTiNyaPLgXexSVWWM15g';

try {
    const output = execSync(`npx @_davideast/stitch-mcp tool list_projects`, {
        env: { ...process.env, STITCH_API_KEY: API_KEY },
        encoding: 'utf8'
    });
    const projects = JSON.parse(output).projects;
    const aiProject = projects.find(p => p.title === 'AI Fashion Coordinator');
    if (aiProject) {
        console.log('Found Project:', JSON.stringify(aiProject, null, 2));
    } else {
        console.log('Project not found. Projects:', projects.map(p => p.title).join(', '));
    }
} catch (error) {
    console.error('Error:', error.message);
}
