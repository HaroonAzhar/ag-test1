"use client";

import { useState } from 'react';
import { useLabStore } from '@/store/useLabStore';
import { Play, Code, Book } from 'lucide-react';

interface ResourcePanelProps {
    labId: string;
}

export default function ResourcePanel({ labId }: ResourcePanelProps) {
    const lab = useLabStore((state) => state.getLab(labId));
    const updateLabFiles = useLabStore((state) => state.updateLabFiles);
    const [activeTab, setActiveTab] = useState<'resource' | 'preview'>('resource');
    const [key, setKey] = useState(0); // Force iframe refresh
    const [aiMessage, setAiMessage] = useState('');
    const [lastTime, setLastTime] = useState(0);

    if (!lab) return null;

    const runCode = () => {
        setKey(k => k + 1);
        setActiveTab('preview');
    };

    const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
        const currentTime = e.currentTarget.currentTime;
        // Import dynamically to avoid SSR issues if strictly needed
        import('@/lib/aiSimulator').then(({ getAIEvents }) => {
            const events = getAIEvents(lastTime, currentTime);
            events.forEach(ev => {
                setAiMessage(ev.message);
                updateLabFiles(labId, ev.files as any);
            });
        });
        setLastTime(currentTime);
    };

    // Construct preview content
    const getPreviewContent = () => {
        const html = lab.files['/index.html'] || '';
        const css = lab.files['/style.css'] || '';
        const js = lab.files['/script.js'] || '';

        return `
      <!DOCTYPE html>
      <html>
        <head>
          <style>${css}</style>
        </head>
        <body>
          ${html}
          <script>
            try {
              ${js}
            } catch (err) {
              console.error(err);
              document.body.innerHTML += '<pre style="color:red">' + err + '</pre>';
            }
          </script>
        </body>
      </html>
    `;
    };

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--card)', borderLeft: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
                <button
                    onClick={() => setActiveTab('resource')}
                    style={{
                        flex: 1, padding: '0.75rem', background: activeTab === 'resource' ? 'var(--secondary)' : 'transparent',
                        border: 'none', color: 'var(--foreground)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                    }}
                >
                    {lab.type === 'video' ? <Play size={16} /> : <Book size={16} />}
                    Learning Resource
                </button>
                <button
                    onClick={runCode}
                    style={{
                        flex: 1, padding: '0.75rem', background: activeTab === 'preview' ? 'var(--secondary)' : 'transparent',
                        border: 'none', color: 'var(--foreground)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                    }}
                >
                    <Code size={16} />
                    Output / Run
                </button>
            </div>

            <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
                {activeTab === 'resource' && (
                    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                        {lab.type === 'video' ? (
                            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
                                {/* Video Player Stub */}
                                {lab.resourceSrc.startsWith('data:') ? (
                                    <video
                                        controls
                                        src={lab.resourceSrc}
                                        style={{ width: '100%', maxHeight: '400px' }}
                                        onTimeUpdate={handleTimeUpdate}
                                    />
                                ) : (
                                    <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                                        <p>Video URL: {lab.resourceSrc}</p>
                                        <p>Video Player Component Placeholder</p>
                                    </div>
                                )}
                                <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--secondary)', borderRadius: '4px' }}>
                                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        ✨ AI Assistant
                                        {aiMessage && <span style={{ fontSize: '0.7rem', background: 'var(--primary)', color: 'black', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>ACTIVE</span>}
                                    </h4>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--foreground)', marginTop: '0.5rem' }}>
                                        {aiMessage || "Waiting for video cues to generate code..."}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div style={{ width: '100%', height: '100%', overflowY: 'auto', padding: '1rem', background: 'white', color: 'black' }}>
                                {/* PDF/Book Viewer Stub */}
                                <h3>Programming Book</h3>
                                <p>Chapter 1: Introduction</p>
                                <iframe src={lab.resourceSrc} style={{ width: '100%', height: '500px' }} />
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'preview' && (
                    <iframe
                        key={key}
                        srcDoc={getPreviewContent()}
                        style={{ width: '100%', height: '100%', border: 'none', background: 'white' }}
                        sandbox="allow-scripts"
                    />
                )}
            </div>
        </div>
    );
}
