<script setup lang="ts">
import { Copy, Ellipsis, Pencil, Trash2 } from "lucide-vue-next";
import { ref } from "vue";

import { Button } from "@memento/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@memento/ui/dialog";
import { DropdownMenu, type DropdownMenuEntry } from "@memento/ui/dropdown-menu";
import { Input } from "@memento/ui/input";
import { Label } from "@memento/ui/label";

const open = ref(false);
const reference = ref("PO-7731");
const last = ref("");
const run = (what: string) => () => (last.value = what);

const items: DropdownMenuEntry[] = [
    { type: "label", label: "Order 1042" },
    { label: "Rename", icon: Pencil, select: run("Rename") },
    { label: "Duplicate", icon: Copy, select: run("Duplicate") },
    { separator: true },
    { label: "Delete", icon: Trash2, variant: "destructive", select: run("Delete") }
];
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <!-- The data-testid hooks are how the site's gates open the dialog and the menu
         (scripts/site-gates.mjs): keep them when the words change. -->
    <Dialog v-model:open="open">
      <DialogTrigger as-child>
        <Button
          data-testid="gallery-dialog-trigger"
          variant="outline"
        >
          Change the reference
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Change the reference</DialogTitle>
          <DialogDescription>The customer's own number for the order, printed on the invoice.</DialogDescription>
        </DialogHeader>
        <div class="flex flex-col gap-2">
          <Label for="gallery-reference">Reference</Label>
          <Input
            id="gallery-reference"
            v-model="reference"
          />
        </div>
        <DialogFooter>
          <DialogClose as-child>
            <Button variant="outline">
              Cancel
            </Button>
          </DialogClose>
          <Button @click="open = false">
            Save the reference
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    <DropdownMenu
      align="end"
      content-class="w-56"
      :items="items"
    >
      <Button
        aria-label="More actions for order 1042"
        data-testid="gallery-menu-trigger"
        size="icon"
        variant="outline"
      >
        <Ellipsis aria-hidden="true" />
      </Button>
    </DropdownMenu>
    <span
      v-if="last"
      class="text-sm text-muted-foreground"
    >Picked: {{ last }}</span>
  </div>
</template>
