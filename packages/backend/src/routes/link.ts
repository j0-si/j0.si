import { Context, Elysia } from 'elysia'
import { getLink, removeLink, validateLinks, visitLink } from '../utils/link'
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

elysia.delete('/link/:id', async ({ params, status, request, server }) => {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });
    
    if (!params.id) return status(400, {
      error: true, 
      message: 'ID_NOT_PROVIDED'
    });

    const link = await getLink(params.id)
    
    if (!link) {
      return status(404, {
        error: true, 
        message: 'LINK_NOT_FOUND'
      });
    }

    if (link.ownerId !== session?.user.id) {
      return status(401, {
        error: true,
        message: 'NOT_LINK_OWNER',
      })
    }

    const deleted = await removeLink(params.id)
    
    logger.info(`${session ? `${session.user.name} (${session.user.id})` : server?.requestIP(request)?.address} delete /${link.id} ${JSON.stringify(link, null, 2)}`)

    return { error: false, link: deleted }
  } catch (error) {
    logger.error(error)

    let errorDetail;
    if (error instanceof Error) {
      errorDetail = {
        name: error.name,       
        message: error.message,
      }
    }

    return {
      error: "SOMETHING_WENT_WRONG",
      detail: errorDetail,
    };
  }
}, { auth: true })

export const linkRoute = elysia;