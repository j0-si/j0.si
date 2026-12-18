import { Elysia, t } from 'elysia'
import { prisma } from '@/db';
import { auth } from '@/utils/auth';

const app = new Elysia();

app.get('/me/links', async ({ query, request }) => {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  const count = await prisma.link.count({
    where: {
      ownerId: session?.user.id
    },
  })
  const links = await prisma.link.findMany({
    where: {
      ownerId: session?.user.id
    },
    skip: query.offset || 0,
    take: query.limit,
    orderBy: {
      updatedAt: "desc",
    }
  })

  return { count, links }
}, {
  query: t.Object({
    limit: t.Number({ minimum: 1, maximum: 100 }),
    offset: t.Optional(t.Number({ minimum: 0 })),
  }),
  auth: true,
})

export const meRoute = app;