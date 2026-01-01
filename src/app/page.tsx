"use client";

import { useState, useEffect } from 'react';
import LabGallery from '@/components/LabGallery';
import CreateLabModal from '@/components/CreateLabModal';
import { Plus } from 'lucide-react';
import dynamic from 'next/dynamic';

// Logic to prevent hydration mismatch with local storage
const LabGalleryClient = dynamic(() => Promise.resolve(LabGallery), {
    ssr: false,
});

export default function Home() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <main className="container">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 style={{ background: 'linear-gradient(to right, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Code Lab Gallery
                    </h1>
                    <p>Select a lab to start learning</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => setIsModalOpen(true)}
                >
                    <Plus size={18} />
                    Create New Lab
                </button>
            </header>

            <LabGalleryClient />

            {isModalOpen && (
                <CreateLabModal onClose={() => setIsModalOpen(false)} />
            )}
        </main>
    );
}
