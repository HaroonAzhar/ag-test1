import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Lab, DEFAULT_FILES } from '@/types';


interface LabStore {
    labs: Lab[];
    createLab: (name: string, type: 'video' | 'book', resourceSrc: string) => void;
    deleteLab: (id: string) => void;
    getLab: (id: string) => Lab | undefined;
    updateLabFiles: (id: string, files: Record<string, string>) => void;
}

export const useLabStore = create<LabStore>()(
    persist(
        (set, get) => ({
            labs: [],
            createLab: (name, type, resourceSrc) => {
                const newLab: Lab = {
                    id: crypto.randomUUID(),
                    name,
                    type,
                    resourceSrc,
                    createdAt: Date.now(),
                    files: { ...DEFAULT_FILES }
                };
                set((state) => ({ labs: [...state.labs, newLab] }));
            },
            deleteLab: (id) => {
                set((state) => ({ labs: state.labs.filter((l) => l.id !== id) }));
            },
            getLab: (id) => {
                return get().labs.find((l) => l.id === id);
            },
            updateLabFiles: (id, files) => {
                set((state) => ({
                    labs: state.labs.map((l) =>
                        l.id === id ? { ...l, files: { ...l.files, ...files } } : l
                    )
                }));
            }
        }),
        {
            name: 'code-along-storage',
        }
    )
);
