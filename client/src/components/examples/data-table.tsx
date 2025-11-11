import { useState } from "react";
import { DataTable, DataRecord } from "../data-table";

const mockRecords: DataRecord[] = [
  {
    id: "1",
    title: "Q4 Sales Report",
    description: "Quarterly sales analysis and performance metrics",
    category: "Reports",
    status: "active",
    createdAt: "2025-01-10",
  },
  {
    id: "2",
    title: "Customer Feedback",
    description: "Collection of customer reviews and suggestions",
    category: "Feedback",
    status: "active",
    createdAt: "2025-01-09",
  },
  {
    id: "3",
    title: "Marketing Campaign Draft",
    description: "Initial draft for spring marketing campaign",
    category: "Marketing",
    status: "draft",
    createdAt: "2025-01-08",
  },
];

export default function DataTableExample() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  return (
    <div className="p-8 bg-background">
      <DataTable
        records={mockRecords}
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        onEdit={(record) => console.log("Edit:", record)}
        onDelete={(record) => console.log("Delete:", record)}
      />
    </div>
  );
}
