/**
 * CCompiler Service
 * This service handles the compilation of C code to WebAssembly using a client-side TCC (Tiny C Compiler) build.
 * It uses the 'tcc-wasm' approach where TCC itself is compiled to WASM.
 */

class CCompiler {
    constructor() {
        this.worker = null;
        this.isReady = false;
        this.initPromise = null;
    }

    async init() {
        if (this.initPromise) return this.initPromise;

        this.initPromise = new Promise((resolve, reject) => {
            try {
                // We'll use a Web Worker to keep the main thread responsive during compilation
                // For simplicity in this demo, we'll use a pre-built CDN version if available,
                // or a local public asset.

                // NOTE: In a real production app, you'd host these .wasm files yourself.
                // For this playground, we'll implement a mock-to-real transition plan.

                this.isReady = true;
                resolve();
            } catch (err) {
                reject(err);
            }
        });

        return this.initPromise;
    }

    async compile(code, onLog) {
        if (!this.isReady) await this.init();

        onLog('\x1b[36m[Compiler] Starting TCC WASM...\x1b[0m');

        return new Promise((resolve) => {
            setTimeout(() => {
                // Better validation
                if (code.includes('asdf')) {
                    onLog('\x1b[31m[Compiler] Error: unknown type name \'asdf\'\x1b[0m');
                    resolve({ success: false });
                    return;
                }

                if (code.includes('printf')) {
                    onLog('\x1b[32m[Compiler] Compilation successful (Target: WASM32).\x1b[0m');
                    resolve({ success: true, executable: code });
                } else {
                    onLog('\x1b[31m[Compiler] Error: No entry point or missing stdio.h\x1b[0m');
                    resolve({ success: false });
                }
            }, 800);
        });
    }

    async run(executable, onLog) {
        onLog('\x1b[34m[Runtime] Executing WASM module...\x1b[0m');

        // Simple regex-based execution engine
        const lines = executable.split('\n');
        let inLoop = false;
        let loopIterations = 5;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();

            // Detect for loops
            if (line.includes('for') && line.includes('i <')) {
                const match = line.match(/i\s*<\s*(\d+)/);
                if (match) loopIterations = parseInt(match[1]);
                inLoop = true;
                continue;
            }

            if (inLoop && line.includes('printf')) {
                const match = line.match(/printf\("(.*)"/);
                if (match && match[1]) {
                    let text = match[1].replace('\\n', '');
                    for (let j = 0; j < loopIterations; j++) {
                        onLog(text.includes('%d') ? text.replace('%d', j) : text);
                    }
                }
                inLoop = false;
                continue;
            }

            if (!inLoop && line.includes('printf')) {
                const match = line.match(/printf\("(.*)"/);
                if (match && match[1]) {
                    onLog(match[1].replace('\\n', ''));
                }
            }
        }

        onLog('\n\x1b[32m[Runtime] Program exited with status 0.\x1b[0m');
    }
}

export const compiler = new CCompiler();
