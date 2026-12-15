<script setup lang="ts">
import { ref } from "vue";

import { Checkbox } from "@memento/ui/checkbox";
import { Input } from "@memento/ui/input";
import { Label } from "@memento/ui/label";
import { Select, type SelectOption } from "@memento/ui/select";
import { Switch } from "@memento/ui/switch";

const customer = ref("Nordvik Trading AS");
const delivery = ref<string>();
const DELIVERIES: SelectOption[] = [
    { value: "pickup", label: "Picked up" },
    { value: "standard", label: "Standard, 3–5 days" },
    { value: "express", label: "Express, next day" }
];
const invoice = ref(true);
const notify = ref(false);
</script>

<template>
  <div class="grid max-w-2xl gap-6 sm:grid-cols-2">
    <div class="flex flex-col gap-2">
      <Label for="gallery-customer">Customer</Label>
      <Input
        id="gallery-customer"
        v-model="customer"
        aria-describedby="gallery-customer-hint"
      />
      <p
        id="gallery-customer-hint"
        class="m-0 text-xs text-muted-foreground"
      >
        As it is written on the invoice.
      </p>
    </div>
    <div class="flex flex-col gap-2">
      <Label for="gallery-delivery">Delivery</Label>
      <Select
        id="gallery-delivery"
        v-model="delivery"
        class="w-full"
        :options="DELIVERIES"
        placeholder="Pick a delivery"
      />
    </div>
    <div class="flex items-center gap-2">
      <Checkbox
        id="gallery-invoice"
        v-model="invoice"
      />
      <Label
        class="font-normal"
        for="gallery-invoice"
      >
        Send the invoice by email
      </Label>
    </div>
    <div class="flex items-center justify-between gap-4">
      <Label for="gallery-notify">Text the customer when it ships</Label>
      <Switch
        id="gallery-notify"
        v-model="notify"
      />
    </div>
  </div>
</template>
