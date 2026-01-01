"use client";

import { Folder, FileCode } from 'lucide-react';
import { useLabStore } from '@/store/useLabStore';

interface FileTreeProps {
    labId: string;
    onSelectFile: (path: string) => void;
    selectedFile: string;
}

export default function FileTree({ labId, onSelectFile, selectedFile }: FileTreeProps) {
    const lab = useLabStore((state) => state.getLab(labId));
    const files = lab?.files || {};

    return (
        <div style={{ height: '100%', background: 'var(--card)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '0.5rem 1rem', borderBottom: '1px solid var(--border)', fontWeight: 600, fontSize: '0.875rem' }}>
                EXPLORER
            </div>
            <div style={{ flex: 1, overflowY: 'auto' }}>
                {Object.keys(files).sort().map((path) => (
                    <div
                        key={path}
                        onClick={() => onSelectFile(path)}
                        style={{
                            padding: '0.25rem 1rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.875rem',
                            background: selectedFile === path ? 'var(--secondary)' : 'transparent',
                            color: selectedFile === path ? 'var(--foreground)' : 'var(--muted-foreground)'
                        }}
                    >
                        <FileCode size={14} />
                        {path.replace('/', '')}
                    </div>
                ))}
            </div>
        </div>
    );
}
