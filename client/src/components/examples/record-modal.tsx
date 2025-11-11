import { useState } from "react";
import { RecordModal } from "../record-modal";
import { Button } from "@/components/ui/button";

export default function RecordModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8 bg-background">
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <RecordModal
        open={open}
        onOpenChange={setOpen}
        onSubmit={(data) => {
          console.log("Form submitted:", data);
          setOpen(false);
        }}
        mode="create"
      />
    </div>
  );
}
