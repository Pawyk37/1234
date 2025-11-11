import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type DataRecord = {
  id: string;
  title: string;
  description: string;
  category: string;
  status: "active" | "archived" | "draft";
  createdAt: string;
};

type DataTableProps = {
  records: DataRecord[];
  selectedIds: string[];
  onSelectionChange: (ids: string[]) => void;
  onEdit: (record: DataRecord) => void;
  onDelete: (record: DataRecord) => void;
};

const statusColors = {
  active: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  archived: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400",
  draft: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
};

export function DataTable({
  records,
  selectedIds,
  onSelectionChange,
  onEdit,
  onDelete,
}: DataTableProps) {
  const allSelected = records.length > 0 && selectedIds.length === records.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  const handleSelectAll = () => {
    if (allSelected) {
      onSelectionChange([]);
    } else {
      onSelectionChange(records.map((r) => r.id));
    }
  };

  const handleSelectOne = (id: string) => {
    if (selectedIds.includes(id)) {
      onSelectionChange(selectedIds.filter((selectedId) => selectedId !== id));
    } else {
      onSelectionChange([...selectedIds, id]);
    }
  };

  return (
    <div className="border border-border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                checked={someSelected ? "indeterminate" : allSelected}
                onCheckedChange={handleSelectAll}
                data-testid="checkbox-select-all"
              />
            </TableHead>
            <TableHead className="text-sm font-medium uppercase tracking-wide">Title</TableHead>
            <TableHead className="text-sm font-medium uppercase tracking-wide">Description</TableHead>
            <TableHead className="text-sm font-medium uppercase tracking-wide">Category</TableHead>
            <TableHead className="text-sm font-medium uppercase tracking-wide">Status</TableHead>
            <TableHead className="text-sm font-medium uppercase tracking-wide">Created</TableHead>
            <TableHead className="w-12"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((record) => (
            <TableRow
              key={record.id}
              className="hover-elevate"
              data-testid={`row-record-${record.id}`}
            >
              <TableCell>
                <Checkbox
                  checked={selectedIds.includes(record.id)}
                  onCheckedChange={() => handleSelectOne(record.id)}
                  data-testid={`checkbox-record-${record.id}`}
                />
              </TableCell>
              <TableCell className="font-medium" data-testid={`text-title-${record.id}`}>
                {record.title}
              </TableCell>
              <TableCell className="text-muted-foreground max-w-md truncate">
                {record.description}
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className="text-xs">
                  {record.category}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge className={`${statusColors[record.status]} text-xs`} variant="outline">
                  {record.status}
                </Badge>
              </TableCell>
              <TableCell className="text-muted-foreground text-sm">
                {record.createdAt}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      data-testid={`button-actions-${record.id}`}
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => onEdit(record)}
                      data-testid={`button-edit-${record.id}`}
                    >
                      <Pencil className="h-4 w-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => onDelete(record)}
                      className="text-destructive"
                      data-testid={`button-delete-${record.id}`}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
