"use client";

import { useState, useRef } from 'react';
import { useLabStore } from '@/store/useLabStore';
import { X, Upload, FileText, Video } from 'lucide-react';

interface CreateLabModalProps {
    onClose: () => void;
}

export default function CreateLabModal({ onClose }: CreateLabModalProps) {
    const createLab = useLabStore((state) => state.createLab);

    const [name, setName] = useState('');
    const [type, setType] = useState<'video' | 'book'>('video');
    const [resourceFile, setResourceFile] = useState<File | null>(null);
    const [isValidating, setIsValidating] = useState(false);
    const [error, setError] = useState('');

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setResourceFile(e.target.files[0]);
            setError('');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) {
            setError('Please enter a lab name');
            return;
        }
        if (!resourceFile) {
            setError('Please upload a learning resource');
            return;
        }

        setIsValidating(true);

        // Simulate AI Validation
        setTimeout(async () => {
            // Basic validation logic
            const validVideoTypes = ['video/mp4', 'video/webm', 'video/ogg'];
            const validBookTypes = ['application/pdf'];

            const isValidVideo = type === 'video' && validVideoTypes.includes(resourceFile.type);
            const isValidBook = type === 'book' && validBookTypes.includes(resourceFile.type);

            if (!isValidVideo && !isValidBook) {
                setError(`Invalid file type for ${type}. Please upload a ${type === 'video' ? 'video file' : 'PDF'}.`);
                setIsValidating(false);
                return;
            }

            // Convert file to base64
            const reader = new FileReader();
            reader.onload = () => {
                const result = reader.result as string;
                createLab(name, type, result);
                setIsValidating(false);
                onClose();
            };
            reader.readAsDataURL(resourceFile);
        }, 1500);
    };

    return (
        <div className="modal-overlay" style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50
        }}>
            <div className="card" style={{ width: '500px', maxWidth: '90vw' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <h2>Create New Lab</h2>
                    <button onClick={onClose} className="btn btn-ghost" style={{ padding: '0.25rem' }}>
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Lab Name</label>
                        <input
                            type="text"
                            className="input"
                            placeholder="e.g. React Hooks Deep Dive"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Learning Resource Type</label>
                        <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                            <div
                                onClick={() => setType('video')}
                                style={{
                                    cursor: 'pointer', padding: '1rem',
                                    border: `2px solid ${type === 'video' ? 'var(--primary)' : 'var(--border)'}`,
                                    background: type === 'video' ? 'var(--secondary)' : 'transparent',
                                    borderRadius: 'var(--radius)', textAlign: 'center'
                                }}
                            >
                                <Video size={24} style={{ marginBottom: '0.5rem', display: 'block', margin: '0 auto 0.5rem' }} />
                                <span>Video Tutorial</span>
                            </div>
                            <div
                                onClick={() => setType('book')}
                                style={{
                                    cursor: 'pointer', padding: '1rem',
                                    border: `2px solid ${type === 'book' ? 'var(--primary)' : 'var(--border)'}`,
                                    background: type === 'book' ? 'var(--secondary)' : 'transparent',
                                    borderRadius: 'var(--radius)', textAlign: 'center'
                                }}
                            >
                                <FileText size={24} style={{ marginBottom: '0.5rem', display: 'block', margin: '0 auto 0.5rem' }} />
                                <span>PDF Book</span>
                            </div>
                        </div>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Upload Resource</label>
                        <div
                            style={{
                                border: '2px dashed var(--border)', padding: '2rem', textAlign: 'center',
                                borderRadius: 'var(--radius)', cursor: 'pointer', background: 'var(--card)'
                            }}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <input
                                type="file"
                                ref={fileInputRef}
                                style={{ display: 'none' }}
                                accept={type === 'video' ? 'video/*' : '.pdf'}
                                onChange={handleFileChange}
                            />
                            {resourceFile ? (
                                <div style={{ color: 'var(--primary)' }}>
                                    <p style={{ fontWeight: 600 }}>{resourceFile.name}</p>
                                    <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>{(resourceFile.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                            ) : (
                                <div style={{ color: 'var(--muted-foreground)' }}>
                                    <Upload size={32} style={{ margin: '0 auto 0.5rem', opacity: 0.5 }} />
                                    <p>Click to upload {type === 'video' ? 'video' : 'PDF'}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {error && (
                        <div style={{
                            background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444',
                            padding: '0.75rem', borderRadius: 'var(--radius)', marginBottom: '1.5rem', fontSize: '0.875rem'
                        }}>
                            {error}
                        </div>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                        <button type="button" onClick={onClose} className="btn btn-ghost">
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={isValidating}
                        >
                            {isValidating ? 'Validating...' : 'Create Lab'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
