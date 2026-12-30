<template>
  <section
    data-slot="card"
    class="flex min-w-0 flex-col gap-5 rounded-xl border border-border bg-card py-5 text-card-foreground shadow-xs"
  >
    <header v-if="$slots.title" data-slot="card-header" class="px-5 font-semibold">
      <slot name="title" />
    </header>
    <div data-slot="card-content" class="min-w-0 px-5">
      <slot name="content"><slot /></slot>
    </div>
    <footer v-if="$slots.footer" class="px-5"><slot name="footer" /></footer>
  </section>
</template>
