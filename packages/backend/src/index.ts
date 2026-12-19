import { Elysia } from 'elysia'
import { shortenRoute } from './routes/shorten'
import { linkRoute } from './routes/link';
import { cors } from '@elysiajs/cors'
import { auth } from '@/utils/auth';
import { isDiscordLoginAvailable } from './utils/authAvailability';
import { meRoute } from './routes/me';

// auth middleware (compute user and session and pass to routes)
const betterAuth = new Elysia({ name: 'better-auth' })
  .mount(auth.handler)
  .macro({
    auth: {
      async resolve({ status, request: { headers } }) {
        const session = await auth.api.getSession({
          headers
        })
        if (!session) return status(401)
        return {
          user: session.user,
          session: session.session
        }
      }
    }
  })

const app = new Elysia()

app.use(cors({
  origin: [process.env.HOSTNAME!],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
}))
app.use(betterAuth)

app.use(shortenRoute)
app.use(linkRoute)
app.use(meRoute)

app.get('/', () => {
  return "Hello, World!"
})

app.get('/auth/availability', {
  discord: isDiscordLoginAvailable(),
});

app.listen(process.env.PORT || 8051)

console.log(
  `backend is running at ${app.server?.hostname}:${app.server?.port}`
)

