"use client";

import Editor, { OnMount } from '@monaco-editor/react';
import { useLabStore } from '@/store/useLabStore';
import { useEffect, useRef } from 'react';

interface CodeEditorProps {
    labId: string;
    file: string;
}

export default function CodeEditor({ labId, file }: CodeEditorProps) {
    const lab = useLabStore((state) => state.getLab(labId));
    const updateLabFiles = useLabStore((state) => state.updateLabFiles);
    const content = lab?.files[file] || '';

    const editorRef = useRef<any>(null);

    const handleEditorDidMount: OnMount = (editor, monaco) => {
        editorRef.current = editor;
    };

    const handleChange = (value: string | undefined) => {
        if (value !== undefined) {
            updateLabFiles(labId, { [file]: value });
        }
    };

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ background: '#1e1e1e', padding: '0.5rem 1rem', fontSize: '0.875rem', color: '#ccc', borderBottom: '1px solid #333' }}>
                {file}
            </div>
            <Editor
                height="100%"
                defaultLanguage="javascript"
                language={file.endsWith('.html') ? 'html' : file.endsWith('.css') ? 'css' : 'javascript'}
                theme="vs-dark"
                value={content}
                onChange={handleChange}
                onMount={handleEditorDidMount}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    automaticLayout: true,
                }}
            />
        </div>
    );
}
