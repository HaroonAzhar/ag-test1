"use client";

import { useState, useEffect } from 'react';
import WorkspaceLayout from './WorkspaceLayout';
import FileTree from './FileTree';
import CodeEditor from './CodeEditor';
import ResourcePanel from './ResourcePanel';
import TerminalComponent from './TerminalComponent';
import { useLabStore } from '@/store/useLabStore';

interface WorkspaceContainerProps {
    labId: string;
}

export default function WorkspaceContainer({ labId }: WorkspaceContainerProps) {
    const [selectedFile, setSelectedFile] = useState('/script.js');
    const [mounted, setMounted] = useState(false);
    const lab = useLabStore((state) => state.getLab(labId));

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    if (!lab) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
                <h2>Lab Not Found</h2>
                <a href="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>Back to Gallery</a>
            </div>
        );
    }

    return (
        <WorkspaceLayout
            sidebar={
                <FileTree
                    labId={labId}
                    selectedFile={selectedFile}
                    onSelectFile={setSelectedFile}
                />
            }
            editor={
                <CodeEditor
                    labId={labId}
                    file={selectedFile}
                />
            }
            terminal={<TerminalComponent />}
            resourceDetails={<ResourcePanel labId={labId} />}
        />
    );
}
