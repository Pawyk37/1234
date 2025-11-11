import { EmptyState } from "../empty-state";

export default function EmptyStateExample() {
  return (
    <div className="p-8 bg-background min-h-96">
      <EmptyState
        title="No records yet"
        description="Get started by creating your first data record. You can organize and manage all your information in one place."
        actionLabel="Create Record"
        onAction={() => console.log("Create action clicked")}
      />
    </div>
  );
}
