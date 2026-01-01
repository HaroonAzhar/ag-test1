import WorkspaceContainer from '@/components/workspace/WorkspaceContainer';

export default function WorkspacePage({ params }: { params: { labId: string } }) {
    return <WorkspaceContainer labId={params.labId} />;
}
