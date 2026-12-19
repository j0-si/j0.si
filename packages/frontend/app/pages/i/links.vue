<script setup lang="ts">
import { PaginationEllipsis, PaginationFirst, PaginationLast, PaginationList, PaginationListItem, PaginationNext, PaginationPrev, PaginationRoot, DialogClose, DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogRoot, DialogTitle, DialogTrigger } from 'reka-ui'
import config from '@/utils/config'

definePageMeta({ middleware: "auth" });

const api = useApi()
const route = useRoute()

const links = ref<LinkData[]>([]);
const count = ref<number>(0);

const currentPage = ref<number>(parseInt(`${route.query.page ?? 1}`));
const limit = 10;

const dateFormat = new Intl.DateTimeFormat(undefined, {
  dateStyle: "short",
  timeStyle: "medium",
})

const fetchLinks = async (page?: number) => {
  const myLinks: {
    count: number,
    links: LinkData[],
  } = await api(`/me/links?limit=${limit}&offset=${limit * ((page ?? 1) - 1)}`, {
    method: "GET"
  });

  count.value = myLinks.count;
  links.value = myLinks.links;

  navigateTo({
    query: {
      page: currentPage.value
    }
  })
}

const deleteLink = async (id: string) => {
  const result: LinkData = await api(`/link/${id}`, {
    method: "DELETE",
  })

  if (result.error) {
    console.error(result.error)
    return;
  }

  fetchLinks(currentPage.value);
}

fetchLinks(currentPage.value);

watch(currentPage, (value) => {
  fetchLinks(value);
})
</script>

<template>
  <main>
    <h1 class="text-start">Links</h1>

    <div class="links">
      <div v-if="links.length <= 0">You don't have any links yet...</div>

      <div v-for="link of links" class="link">
        <div>
          <div class="grid grid-flow-col place-content-between gap-1">
            <div class="flex gap-1">
              <NuxtLink :to="`${config.frontendHost}/${link.id}`" class="inline-block" target="_blank">
                <div class="text-2xl font-medium flex items-center gap-1">
                  <div class="wrap-anywhere">
                    {{ config.frontendHost }}/{{ link.id }}
                  </div>
                  <div class="size-6">
                    <Icon name="tabler:arrow-up-right" size="24" />
                  </div>
                </div>
              </NuxtLink>
              <button class="size-10 flex justify-center items-center">
                <Icon name="tabler:copy" size="28" />
              </button>
            </div>
            <DialogRoot>
              <DialogTrigger class="size-10 flex justify-center items-center bg-red-500 border-red-400 hover:bg-red-400 hover:border-red-300 active:bg-red-600 active:border-red-500">
                <Icon name="tabler:trash" size="28" />
              </DialogTrigger>
              <DialogPortal>
                <DialogOverlay class="fixed inset-0 z-100 bg-black/50" />
                <DialogContent class="fixed inset-0 z-101 top-[50%] left-[50%] w-[90vw] max-w-120 translate-x-[-50%] translate-y-[-50%] bg-(--color-dialog-background) border border-(--color-dialog-border) rounded-xl shadow-[0_0_1rem_var(--color-dialog-shadow)] p-2 text-start h-fit">
                  <DialogTitle class="text-xl my-0 grid grid-flow-col place-content-between">
                    <div class="px-2 py-1.5 text-nowrap overflow-hidden text-ellipsis">
                      Delete {{ config.frontendHost }}/{{ link.id }}
                    </div>
                    <DialogClose aria-label="Close" class="size-10 flex justify-center items-center">
                      <Icon name="tabler:x" size="24" />
                    </DialogClose>
                  </DialogTitle>
                  <DialogDescription class="overflow-x-clip overflow-y-auto max-h-[72vh] m-4 wrap-anywhere">
                    Are you sure you want to delete <b>{{ config.frontendHost }}/{{ link.id }}</b>?<br />
                    Its ID will be released and available for anyone to use.
                  </DialogDescription>
                  <div class="flex justify-end gap-2">
                    <DialogClose as-child>
                      <button @click="deleteLink(link.id)">
                        Yes, delete it.
                      </button>
                    </DialogClose>
                    <DialogClose>Cancel</DialogClose>
                  </div>

                </DialogContent>
              </DialogPortal>
            </DialogRoot>
          </div>
        </div>
        <div class="text-slate-300">
          <div>
            Created: {{ dateFormat.format(new Date(link.createdAt)) }}, 
            Last updated: {{ dateFormat.format(new Date(link.updatedAt)) }}
          </div>
          <div>Case sensitive: {{ link.caseSensitive ? "Yes" : "No" }}</div>
          <div v-if="link.accessLimit">Accesses remaining: {{ link.accessLimit }}</div>
          <div v-if="link.expiresAt">Expires at: {{ dateFormat.format(new Date(link.expiresAt)) }}</div>
        </div>
      </div>
    </div>

    <PaginationRoot 
      v-model:page="currentPage" 
      :total="count" 
      :items-per-page="limit"
      :sibling-count="2"
      :default-page="1"
    >
      <PaginationList v-slot="{ items }" class="flex justify-center gap-1">
        <PaginationFirst class="size-8 flex items-center justify-center">
          <Icon name="tabler:chevrons-left" />
        </PaginationFirst>
        <PaginationPrev class="size-8 flex items-center justify-center">
          <Icon name="tabler:chevron-left" />
        </PaginationPrev>
        <template v-for="(page, index) in items">
          <PaginationListItem
            class="min-w-8 h-8 flex items-center justify-center data-selected:bg-[#3f426b]"
            v-if="page.type === 'page'"
            :key="index"
            :value="page.value"
          >
            {{ page.value }}
          </PaginationListItem>
          <!-- <PaginationEllipsis
            class="min-w-8 h-8 flex items-center justify-center"
            v-else
            :key="page.type"
            :index="index"
          >
            <Icon name="tabler:dots" />
          </PaginationEllipsis> -->
        </template>
        <PaginationNext class="size-8 flex items-center justify-center">
          <Icon name="tabler:chevron-right" />
        </PaginationNext>
        <PaginationLast class="size-8 flex items-center justify-center">
          <Icon name="tabler:chevrons-right" />
        </PaginationLast>
      </PaginationList>
    </PaginationRoot>
  </main>
</template>

<style scoped>
main {
  max-width: 64rem;
  margin: auto;
}

.links {
  max-width: 64rem;
  width: 100%;
  margin: 1.5rem 0;
}

.link {
  background: #353046;
  border: 1px solid rgb(100, 91, 122);
  border-radius: .75rem;
  margin: .5rem 0;
  padding: .5rem .75rem;
  padding-right: .5rem;
  text-align: start;
}
</style>