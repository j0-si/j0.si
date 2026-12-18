<script setup lang="ts">
import { PaginationEllipsis, PaginationFirst, PaginationLast, PaginationList, PaginationListItem, PaginationNext, PaginationPrev, PaginationRoot } from 'reka-ui'
import config from '@/utils/config'

definePageMeta({ middleware: "auth" });

const api = useApi()

const links = ref<LinkData[]>([]);
const count = ref<number>(0);

const currentPage = ref<number>(1);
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

fetchLinks(1);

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
        <NuxtLink :to="`${config.frontendHost}/${link.id}`" class="inline-block" target="_blank">
          <div class="text-2xl font-medium flex items-center">
            {{ config.frontendHost }}/{{ link.id }}
            <Icon name="tabler:arrow-up-right" size="24" />
          </div>
        </NuxtLink>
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
  min-height: 16rem;
  margin: 1.5rem 0;
}

.link {
  background: #353046;
  border: 1px solid rgb(100, 91, 122);
  border-radius: .75rem;
  margin: .5rem 0;
  padding: .75rem 1rem;
  text-align: start;
}
</style>