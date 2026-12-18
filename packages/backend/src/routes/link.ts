import { Context, Elysia } from 'elysia'
import { getLink, isLinkDead, validateLinks, visitLink } from '../utils/link'
import logger from '../utils/logger'
import { auth } from "@/utils/auth";

const elysia = new Elysia();

async function linkHandler({ params, status, server, request }: Context) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!params.id) return status(400, {
    error: true, 
    message: 'ID_NOT_PROVIDED'
  });

  validateLinks()
  
  const link = await getLink(params.id)
  
  if (!link) {
    return status(404, {
      error: true, 
      message: 'LINK_NOT_FOUND'
    });
  }
  
  if (link?.id) visitLink(link.id);

  logger.info(`${session ? `${session.user.name} (${session.user.id})` : server?.requestIP(request)?.address} access /${link.id} ${JSON.stringify(link, null, 2)}`)

  const { ownerId, ...returnedLink } = link;

  return { error: false, ...returnedLink };
}

elysia.get('/link/:id', linkHandler)
elysia.get('/l/:id', linkHandler)

export const linkRoute = elysia;