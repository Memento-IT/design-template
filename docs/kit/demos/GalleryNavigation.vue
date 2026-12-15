<script setup lang="ts">
import { Breadcrumb } from "@memento/ui/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@memento/ui/tabs";

const crumbs = [
    { label: "Customers", href: "#customers" },
    { label: "Nordvik Trading AS", href: "#nordvik-trading" },
    { label: "Order 1042" }
];
</script>

<template>
  <div class="flex flex-col gap-5">
    <Breadcrumb :items="crumbs" />
    <Tabs
      class="max-w-lg"
      default-value="items"
    >
      <TabsList aria-label="Order 1042">
        <TabsTrigger value="items">
          Items
        </TabsTrigger>
        <TabsTrigger value="delivery">
          Delivery
        </TabsTrigger>
        <TabsTrigger value="invoice">
          Invoice
        </TabsTrigger>
      </TabsList>
      <TabsContent
        class="pt-2 text-sm"
        value="items"
      >
        14 items, packed by Kari Hansen.
      </TabsContent>
      <TabsContent
        class="pt-2 text-sm"
        value="delivery"
      >
        Standard delivery, 3–5 days, to the warehouse in Drammen.
      </TabsContent>
      <TabsContent
        class="pt-2 text-sm"
        value="invoice"
      >
        Sent with the goods, due in 14 days.
      </TabsContent>
    </Tabs>
  </div>
</template>
