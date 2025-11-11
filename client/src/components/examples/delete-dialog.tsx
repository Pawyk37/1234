import { useState } from "react";
import { DeleteDialog } from "../delete-dialog";
import { Button } from "@/components/ui/button";

export default function DeleteDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8 bg-background">
      <Button variant="destructive" onClick={() => setOpen(true)}>
        Delete Item
      </Button>
      <DeleteDialog
        open={open}
        onOpenChange={setOpen}
        onConfirm={() => {
          console.log("Item deleted");
          setOpen(false);
        }}
        title="Delete Record?"
        description="This will permanently remove this record from your collection."
      />
    </div>
  );
}
