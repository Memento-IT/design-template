---
title: Gallery
description: The kit's main parts in Example's colours and type, as Example's apps show them.
---

<script setup>
import GalleryActions from "./demos/GalleryActions.vue";
import GalleryEmpty from "./demos/GalleryEmpty.vue";
import GalleryFields from "./demos/GalleryFields.vue";
import GalleryLists from "./demos/GalleryLists.vue";
import GalleryNavigation from "./demos/GalleryNavigation.vue";
import GalleryOverlays from "./demos/GalleryOverlays.vue";
import GalleryStatus from "./demos/GalleryStatus.vue";
</script>

Example's apps are built from Memento IT's kit. Here are its main parts in Example's look, live:
press them, type in them, switch the theme. How and when each is used is written once, on
[the kit's own site](https://design.mementoit.no/components/index.html), not copied here.

::: warning TODO(design-repo)
The company's version keeps these parts and gives the examples words from the company's own
world: its customers, its products, its people.
:::

## Actions

<Demo>
  <GalleryActions />
</Demo>

One filled button per page, for the main action; quiet buttons for the rest.
[Button](https://design.mementoit.no/components/button.html).

## Fields

<Demo>
  <GalleryFields />
</Demo>

A label above each field, a hint under it when it needs one.
[Input](https://design.mementoit.no/components/input.html),
[Select](https://design.mementoit.no/components/select.html),
[Checkbox](https://design.mementoit.no/components/checkbox.html),
[Switch](https://design.mementoit.no/components/switch.html).

## Status

<Demo>
  <GalleryStatus />
</Demo>

The brand's colour is the product at work, orange waits on you, red is broken; done is grey.
[Status dot](https://design.mementoit.no/components/status-dot.html),
[Badge](https://design.mementoit.no/components/badge.html),
[Callout](https://design.mementoit.no/components/callout.html),
[Alert](https://design.mementoit.no/components/alert.html).

## Lists

<Demo>
  <GalleryLists />
</Demo>

Rows with a soft line between them, no box around the list; a table where columns are compared.
[List row](https://design.mementoit.no/components/list-row.html),
[Table](https://design.mementoit.no/components/table.html).

## Navigation

<Demo>
  <GalleryNavigation />
</Demo>

The trail back up, and tabs for the views of one thing.
[Breadcrumb](https://design.mementoit.no/components/breadcrumb.html),
[Tabs](https://design.mementoit.no/components/tabs.html).

## Over the page

<Demo center>
  <GalleryOverlays />
</Demo>

A dialog for a short task, a menu for the actions that do not fit on the page.
[Dialog](https://design.mementoit.no/components/dialog.html),
[Dropdown menu](https://design.mementoit.no/components/dropdown-menu.html).

## Empty

<Demo>
  <GalleryEmpty />
</Demo>

What a list shows before it has anything, and the action that fills it.
[Empty](https://design.mementoit.no/components/empty.html).

::: details For developers

Every example is a Vue file that imports `@memento/ui` as an app does, drawn by this repository's
`theme.css` over the kit's. The props, slots and events of each part are on its page on the kit's
site.

<<< ./demos/GalleryActions.vue

<<< ./demos/GalleryFields.vue

<<< ./demos/GalleryStatus.vue

<<< ./demos/GalleryLists.vue

<<< ./demos/GalleryNavigation.vue

<<< ./demos/GalleryOverlays.vue

<<< ./demos/GalleryEmpty.vue

:::
