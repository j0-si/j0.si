<script setup lang="ts">
const api = useApi();
const route = useRoute();

import type { LinkData } from '~/types/link';

const id = route.params.id?.toString().replace(/\+$/, '');
const isSuffixPlus = route.params.id?.toString().endsWith('+')

const header = useResponseHeader('X-Robots-Tag')
header.value = 'noindex, nofollow'

if (!id) throw createError({
  statusCode: 400,
  statusMessage: "id not found",
})

async function getLinkData(id: string): Promise<LinkData>  {
  return await api(`/link/${id}`, {
    method: "GET"
  })
}

const data = await getLinkData(id)

if (data.error) {
  if (data.error.message === "LINK_UNAVAILABLE") {
    throw createError({
      statusCode: 410,
      statusMessage: "Link Unavailable",
      data: {
        link: true,
      }
    })
  }

  throw createError({
    statusCode: 404,
    statusMessage: "Link not found",
    data: {
      link: true,
    }
  })
}

if (!isSuffixPlus) {
  await navigateTo(data.url, {
    external: true
  });
}
</script>
<template>
  <div class="grid items-center justify-center w-screen min-h-screen">

    <div>
      <p>
        Original URL:
        <NuxtLink :to="data.url">{{ data.url }}</NuxtLink>
      </p>
    </div>

  </div>
</template>