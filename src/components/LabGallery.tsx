"use client";

import { useLabStore } from '@/store/useLabStore';
import { Video, BookOpen, Clock, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function LabGallery() {
    const labs = useLabStore((state) => state.labs);
    const deleteLab = useLabStore((state) => state.deleteLab);

    if (labs.length === 0) {
        return (
            <div style={{
                border: '2px dashed var(--border)',
                borderRadius: 'var(--radius)',
                padding: '4rem 2rem',
                textAlign: 'center',
                background: 'rgba(30, 41, 59, 0.5)'
            }}>
                <div style={{
                    background: 'var(--secondary)', width: '64px', height: '64px',
                    borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 1.5rem'
                }}>
                    <span style={{ fontSize: '2rem' }}>🚀</span>
                </div>
                <h3 style={{ marginBottom: '0.5rem' }}>No Labs Created Yet</h3>
                <p style={{ maxWidth: '400px', margin: '0 auto' }}>
                    Get started by creating a new code-along lab with a video tutorial or a programming book.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-3">
            {labs.map((lab) => (
                <div key={lab.id} className="card" style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
                    <Link href={`/workspace/${lab.id}`} style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}>
                        <div style={{
                            aspectRatio: '16/9',
                            background: lab.type === 'video' ? '#0ea5e920' : '#8b5cf620',
                            borderRadius: '4px',
                            marginBottom: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: `1px solid ${lab.type === 'video' ? '#0ea5e940' : '#8b5cf640'}`
                        }}>
                            {lab.type === 'video' ? (
                                <Video size={48} color="#0ea5e9" />
                            ) : (
                                <BookOpen size={48} color="#8b5cf6" />
                            )}
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {lab.name}
                        </h3>
                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                {lab.type === 'video' ? <Video size={14} /> : <BookOpen size={14} />}
                                {lab.type === 'video' ? 'Video' : 'Book'}
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                <Clock size={14} />
                                {new Date(lab.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                    </Link>

                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            if (confirm('Are you sure you want to delete this lab?')) {
                                deleteLab(lab.id);
                            }
                        }}
                        style={{
                            position: 'absolute', top: '1rem', right: '1rem',
                            padding: '0.5rem', background: 'rgba(0,0,0,0.5)',
                            border: 'none', borderRadius: '4px', cursor: 'pointer',
                            color: '#ef4444', opacity: 0.8
                        }}
                        title="Delete Lab"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            ))}
        </div>
    );
}
