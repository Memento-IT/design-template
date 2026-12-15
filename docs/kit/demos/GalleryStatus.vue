<script setup lang="ts">
import { CircleAlert, TriangleAlert } from "lucide-vue-next";

import { Alert, AlertDescription, AlertTitle } from "@memento/ui/alert";
import { Badge } from "@memento/ui/badge";
import { Callout } from "@memento/ui/callout";
import { type Status, StatusDot } from "@memento/ui/status-dot";

const DOTS: { status: Status; word: string }[] = [
    { status: "running", word: "Packing" },
    { status: "waiting", word: "Needs approval" },
    { status: "queued", word: "Queued" },
    { status: "done", word: "Delivered" },
    { status: "failed", word: "Failed" }
];
</script>

<template>
  <div class="flex flex-col gap-5">
    <ul class="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
      <li
        v-for="dot in DOTS"
        :key="dot.status"
        class="flex items-center gap-2 text-sm"
      >
        <StatusDot
          decorative
          :status="dot.status"
        />{{ dot.word }}
      </li>
    </ul>
    <div class="flex flex-wrap items-center gap-3">
      <Badge>New</Badge>
      <Badge variant="outline">
        Wholesale
      </Badge>
      <Badge variant="secondary">
        Archived
      </Badge>
      <Badge variant="info">
        Syncing
      </Badge>
      <Badge variant="warning">
        Needs approval
      </Badge>
      <Badge variant="destructive">
        Overdue
      </Badge>
    </div>
    <div class="flex flex-col gap-3">
      <Callout status="running">
        Sending 214 invoices. This takes a minute.
      </Callout>
      <Callout status="waiting">
        Two orders wait for your approval.
      </Callout>
    </div>
    <Alert
      role="status"
      variant="warning"
    >
      <TriangleAlert aria-hidden="true" />
      <AlertTitle>12 invoices are due this week</AlertTitle>
      <AlertDescription>Remind the customers before Friday.</AlertDescription>
    </Alert>
    <Alert variant="destructive">
      <CircleAlert aria-hidden="true" />
      <AlertTitle>Order 1039 could not be invoiced</AlertTitle>
      <AlertDescription>The customer's address is missing. Add it and try again.</AlertDescription>
    </Alert>
  </div>
</template>
