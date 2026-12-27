import { Context, Elysia } from 'elysia'
import { prisma } from '../prisma'
import { getLink, isLinkDead, validateLinks, visitLink } from '../utils/link'
import logger from '../utils/logger'

const UNAVAILABLE_URL = 'https://unavailable.invalid';

const elysia = new Elysia();

async function linkHandler({ params, status, server, request }: Context) {
  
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

  if (link.url === UNAVAILABLE_URL) {
    return status(410, {
      error: true,
      message: 'LINK_UNAVAILABLE'
    });
  }
  
  if (link?.id) visitLink(link.id);

  logger.info(`${server?.requestIP(request)?.address} access /${link.id} ${JSON.stringify(link, null, 2)}`)

  return { error: false, ...link };
}

elysia.get('/link/:id', linkHandler)
elysia.get('/l/:id', linkHandler)

export const linkRoute = elysia;