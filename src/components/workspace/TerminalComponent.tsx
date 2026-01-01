"use client";

import { useEffect, useRef } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';

export default function TerminalComponent() {
    const terminalRef = useRef<HTMLDivElement>(null);
    const xtermRef = useRef<Terminal | null>(null);

    useEffect(() => {
        if (!terminalRef.current) return;

        const term = new Terminal({
            theme: {
                background: '#1e293b',
                foreground: '#f8fafc',
            },
            fontSize: 13,
            fontFamily: 'Menlo, Monaco, "Courier New", monospace',
        });

        const fitAddon = new FitAddon();
        term.loadAddon(fitAddon);

        term.open(terminalRef.current);
        fitAddon.fit();

        term.writeln('\x1b[1;32mWelcome to Code-Along Terminal\x1b[0m');
        term.writeln('Type "help" for a list of commands.');
        term.write('$ ');

        term.onData(data => {
            const code = data.charCodeAt(0);
            if (code === 13) { // Enter
                term.write('\r\n');
                term.write('$ ');
            } else if (code === 127) { // Backspace
                term.write('\b \b');
            } else {
                term.write(data);
            }
        });

        xtermRef.current = term;

        const handleResize = () => fitAddon.fit();
        window.addEventListener('resize', handleResize);

        return () => {
            term.dispose();
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <div style={{ height: '100%', width: '100%', background: '#1e293b', padding: '0.5rem' }}>
            <div style={{ height: '100%', width: '100%' }} ref={terminalRef} />
        </div>
    );
}
