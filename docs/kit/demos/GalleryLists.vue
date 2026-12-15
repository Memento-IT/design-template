<script setup lang="ts">
import { Button } from "@memento/ui/button";
import { ListRow } from "@memento/ui/list-row";
import { type Status, StatusDot } from "@memento/ui/status-dot";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@memento/ui/table";

const INVOICES: { number: string; customer: string; amount: string; status: Status; word: string }[] = [
    { number: "2041", customer: "Nordvik Trading AS", amount: "12 400,00", status: "waiting", word: "Due Friday" },
    { number: "2040", customer: "Solberg Bygg AS", amount: "3 150,00", status: "done", word: "Paid" },
    { number: "2039", customer: "Lia Interiør AS", amount: "8 720,50", status: "failed", word: "Overdue" }
];
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="rows">
      <ListRow
        as="a"
        href="#order-1042"
        :hue="200"
        meta="Nordvik Trading AS · 14 items"
        monogram="NT"
        status="running"
        time="09:14"
        title="Order 1042 · packing"
      />
      <ListRow
        as="a"
        href="#order-1041"
        :hue="40"
        meta="Solberg Bygg AS · 3 items"
        monogram="SB"
        status="waiting"
        time="08:30"
        title="Order 1041 · needs your approval"
      />
      <ListRow
        as="a"
        href="#order-1038"
        :hue="320"
        meta="Lia Interiør AS · 6 items"
        monogram="LI"
        status="done"
        time="Mon"
        title="Order 1038 · delivered"
      />
    </div>
    <Table>
      <TableCaption>Invoices, December.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead class="w-20">
            Invoice
          </TableHead>
          <TableHead>Customer</TableHead>
          <TableHead class="w-28 text-right">
            Amount
          </TableHead>
          <TableHead class="w-36">
            Status
          </TableHead>
          <TableHead class="w-20">
            <span class="sr-only">Action</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow
          v-for="invoice in INVOICES"
          :key="invoice.number"
        >
          <TableCell class="font-mono tabular-nums">
            {{ invoice.number }}
          </TableCell>
          <TableCell class="font-medium">
            {{ invoice.customer }}
          </TableCell>
          <TableCell class="text-right font-mono tabular-nums">
            {{ invoice.amount }}
          </TableCell>
          <TableCell>
            <span class="inline-flex items-center gap-1.5">
              <StatusDot
                decorative
                :status="invoice.status"
              />{{ invoice.word }}
            </span>
          </TableCell>
          <TableCell>
            <Button
              size="sm"
              variant="outline"
            >
              Open
            </Button>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </div>
</template>
