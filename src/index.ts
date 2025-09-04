import app from './server.ts'
import { env } from '../env.ts'

app.listen(env.PORT, () => {
  console.log(`app running on port: ${env.PORT}`)
})
