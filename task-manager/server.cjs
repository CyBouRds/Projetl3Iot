// Configuration json-server avec routes personnalisées
const jsonServer = require('json-server')
const path = require('path')

const server = jsonServer.create()
const router = jsonServer.router(path.join(__dirname, 'db.json'))
const middlewares = jsonServer.defaults()

server.use(middlewares)

// Routes personnalisées pour correspondre aux spécifications
// GET /tasks -> récupère toutes les tâches
// POST /task -> crée une nouvelle tâche
// PUT /task/:id -> met à jour une tâche
// DELETE /task/:id -> supprime une tâche

server.use(jsonServer.rewriter({
  '/task/:id': '/tasks/:id',
  '/task': '/tasks'
}))

server.use(router)

const PORT = 3001
server.listen(PORT, () => {
  console.log(`JSON Server is running on http://localhost:${PORT}`)
  console.log('Routes disponibles:')
  console.log('  GET    /tasks      - Récupère toutes les tâches')
  console.log('  POST   /task       - Crée une nouvelle tâche')
  console.log('  PUT    /task/:id   - Met à jour une tâche')
  console.log('  DELETE /task/:id   - Supprime une tâche')
  console.log('\nLe serveur surveille automatiquement les changements dans db.json')
})

