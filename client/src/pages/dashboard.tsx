import { useState, useMemo } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Search, Download, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DataTable, DataRecord } from "@/components/data-table";
import { RecordModal } from "@/components/record-modal";
import { DeleteDialog } from "@/components/delete-dialog";
import { EmptyState } from "@/components/empty-state";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

type DbRecord = {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  status: string;
  createdAt: string;
};

export default function DashboardPage() {
  const { toast } = useToast();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [editingRecord, setEditingRecord] = useState<DataRecord | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingRecord, setDeletingRecord] = useState<DataRecord | null>(null);

  // Fetch records
  const { data: dbRecords = [], isLoading } = useQuery<DbRecord[]>({
    queryKey: ["/api/records"],
  });

  // Convert DB records to DataRecord format
  const records: DataRecord[] = useMemo(
    () =>
      dbRecords.map((r) => ({
        id: r.id,
        title: r.title,
        description: r.description,
        category: r.category,
        status: r.status as "active" | "archived" | "draft",
        createdAt: new Date(r.createdAt).toISOString().split("T")[0],
      })),
    [dbRecords]
  );

  // Create record mutation
  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/records", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/records"] });
      setModalOpen(false);
      toast({
        title: "Record created",
        description: "Your record has been successfully created.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to create record",
        description: error.message || "Could not create record",
        variant: "destructive",
      });
    },
  });

  // Update record mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const res = await apiRequest("PATCH", `/api/records/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/records"] });
      setModalOpen(false);
      toast({
        title: "Record updated",
        description: "Your record has been successfully updated.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to update record",
        description: error.message || "Could not update record",
        variant: "destructive",
      });
    },
  });

  // Delete record mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/records/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/records"] });
      setDeleteDialogOpen(false);
      setDeletingRecord(null);
      setSelectedIds((ids) => ids.filter((id) => id !== deletingRecord?.id));
      toast({
        title: "Record deleted",
        description: "Your record has been successfully deleted.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to delete record",
        description: error.message || "Could not delete record",
        variant: "destructive",
      });
    },
  });

  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      record.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || record.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || record.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = Array.from(new Set(records.map((r) => r.category)));

  const handleCreateRecord = () => {
    setModalMode("create");
    setEditingRecord(null);
    setModalOpen(true);
  };

  const handleEditRecord = (record: DataRecord) => {
    setModalMode("edit");
    setEditingRecord(record);
    setModalOpen(true);
  };

  const handleDeleteRecord = (record: DataRecord) => {
    setDeletingRecord(record);
    setDeleteDialogOpen(true);
  };

  const handleModalSubmit = (data: any) => {
    if (modalMode === "create") {
      createMutation.mutate(data);
    } else if (editingRecord) {
      updateMutation.mutate({ id: editingRecord.id, data });
    }
  };

  const handleConfirmDelete = () => {
    if (deletingRecord) {
      deleteMutation.mutate(deletingRecord.id);
    }
  };

  const handleBulkDelete = async () => {
    for (const id of selectedIds) {
      await apiRequest("DELETE", `/api/records/${id}`);
    }
    queryClient.invalidateQueries({ queryKey: ["/api/records"] });
    setSelectedIds([]);
    toast({
      title: "Records deleted",
      description: `${selectedIds.length} record(s) deleted successfully.`,
    });
  };

  const handleExport = () => {
    const dataToExport = selectedIds.length > 0
      ? records.filter((r) => selectedIds.includes(r.id))
      : filteredRecords;
    const json = JSON.stringify(dataToExport, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `records-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b border-border bg-background">
        <div className="flex items-center justify-between p-6">
          <div>
            <h1 className="text-2xl font-semibold">Records</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage and organize your data records
            </p>
          </div>
          <Button onClick={handleCreateRecord} data-testid="button-create-record">
            <Plus className="h-4 w-4 mr-2" />
            Create Record
          </Button>
        </div>
      </div>

      {selectedIds.length > 0 && (
        <div className="bg-muted border-b border-border p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">
              {selectedIds.length} record{selectedIds.length > 1 ? "s" : ""} selected
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleExport}
                data-testid="button-export-selected"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleBulkDelete}
                data-testid="button-delete-selected"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="p-6 space-y-6 flex-1 overflow-auto">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-64">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search records..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-48" data-testid="select-category-filter">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48" data-testid="select-status-filter">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
          {selectedIds.length === 0 && (
            <Button
              variant="outline"
              onClick={handleExport}
              data-testid="button-export-all"
            >
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
          )}
        </div>

        {filteredRecords.length === 0 ? (
          records.length === 0 ? (
            <EmptyState
              title="No records yet"
              description="Get started by creating your first data record. You can organize and manage all your information in one place."
              actionLabel="Create Record"
              onAction={handleCreateRecord}
            />
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No records match your filters.</p>
              <Button
                variant="ghost"
                onClick={() => {
                  setSearchQuery("");
                  setCategoryFilter("all");
                  setStatusFilter("all");
                }}
                className="mt-2"
              >
                Clear filters
              </Button>
            </div>
          )
        ) : (
          <DataTable
            records={filteredRecords}
            selectedIds={selectedIds}
            onSelectionChange={setSelectedIds}
            onEdit={handleEditRecord}
            onDelete={handleDeleteRecord}
          />
        )}
      </div>

      <RecordModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSubmit={handleModalSubmit}
        mode={modalMode}
        initialData={editingRecord || undefined}
      />

      <DeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
        title="Delete Record?"
        description="This will permanently remove this record from your collection. This action cannot be undone."
      />
    </div>
  );
}
