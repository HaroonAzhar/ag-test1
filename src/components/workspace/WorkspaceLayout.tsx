"use client";

import { ReactNode } from 'react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';

interface WorkspaceLayoutProps {
    sidebar: ReactNode;
    editor: ReactNode;
    resourceDetails: ReactNode;
    terminal: ReactNode;
}

export default function WorkspaceLayout({ sidebar, editor, resourceDetails, terminal }: WorkspaceLayoutProps) {
    return (
        <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column' }}>
            <header style={{ height: '48px', background: 'var(--background)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', padding: '0 1rem' }}>
                <a href="/" style={{ fontWeight: 'bold', color: 'var(--primary)', textDecoration: 'none' }}>← Back to Gallery</a>
                <span style={{ margin: '0 1rem', color: 'var(--border)' }}>|</span>
                <span style={{ fontSize: '0.9rem' }}>Workspace</span>
            </header>

            <div style={{ flex: 1, overflow: 'hidden' }}>
                <PanelGroup direction="horizontal">
                    <Panel defaultSize={20} minSize={15} maxSize={30}>
                        {sidebar}
                    </Panel>
                    <PanelResizeHandle style={{ width: '2px', background: 'var(--border)' }} />
                    <Panel defaultSize={45}>
                        <PanelGroup direction="vertical">
                            <Panel defaultSize={70}>
                                {editor}
                            </Panel>
                            <PanelResizeHandle style={{ height: '2px', background: 'var(--border)' }} />
                            <Panel defaultSize={30}>
                                {terminal}
                            </Panel>
                        </PanelGroup>
                    </Panel>
                    <PanelResizeHandle style={{ width: '2px', background: 'var(--border)' }} />
                    <Panel defaultSize={35}>
                        {resourceDetails}
                    </Panel>
                </PanelGroup>
            </div>
        </div>
    );
}
