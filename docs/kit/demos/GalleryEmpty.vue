<script setup lang="ts">
import { Package, Plus } from "lucide-vue-next";

import { Button } from "@memento/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@memento/ui/empty";
</script>

<template>
  <Empty class="border">
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <Package aria-hidden="true" />
      </EmptyMedia>
      <EmptyTitle>No orders yet</EmptyTitle>
      <EmptyDescription>Nordvik Trading AS has not ordered anything. Their first order shows here.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button>
        <Plus aria-hidden="true" /> New order
      </Button>
    </EmptyContent>
  </Empty>
</template>
