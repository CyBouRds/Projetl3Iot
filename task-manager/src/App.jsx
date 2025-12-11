import { Routes, Route, Link, useNavigate, useLocation, useParams } from 'react-router-dom'
import { useEffect, useState, useCallback } from 'react'
import './App.css'

const API_BASE_URL = 'http://localhost:3001'

// Fonction utilitaire pour obtenir la classe CSS du statut
const getStatusClass = (statut) => {
  if (!statut) return ''
  const normalized = statut.toLowerCase().replace(/\s+/g, '-')
  // Gérer les accents français
  if (normalized.includes('terminé') || normalized.includes('termine')) {
    return 'status-termine'
  }
  if (normalized.includes('en-cours')) {
    return 'status-en-cours'
  }
  if (normalized.includes('à-faire') || normalized.includes('a-faire')) {
    return 'status-a-faire'
  }
  return `status-${normalized}`
}

// Composant pour la liste des tâches (page d'accueil)
function TaskListPage() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true)
      const res = await fetch(`${API_BASE_URL}/tasks`)
      if (!res.ok) throw new Error('Erreur lors du chargement des tâches')
      const data = await res.json()
      setTasks(data)
      setError('')
    } catch (e) {
      if (e.message === 'Failed to fetch' || e.name === 'TypeError') {
        setError('Impossible de se connecter au serveur. Assurez-vous que json-server est démarré (npm run server)')
      } else {
        setError(e.message)
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  // Rafraîchir automatiquement la liste quand on revient sur la page
  useEffect(() => {
    const handleFocus = () => {
      fetchTasks()
    }
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [fetchTasks])

  const handleDelete = async (id) => {
    if (!window.confirm('Voulez-vous vraiment supprimer cette tâche ?')) return
    try {
      const res = await fetch(`${API_BASE_URL}/task/${id}`, {
        method: 'DELETE',
      })
      if (!res.ok) throw new Error('Erreur lors de la suppression')
      setTasks((prev) => prev.filter((t) => t.id !== id))
    } catch (e) {
      const errorMsg = e.message === 'Failed to fetch' || e.name === 'TypeError'
        ? 'Impossible de se connecter au serveur. Assurez-vous que json-server est démarré.'
        : e.message
      alert(errorMsg)
    }
  }

  const handleEdit = (task) => {
    navigate(`/modifier/${task.id}`, { state: { task } })
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Gestion de Tâches</h1>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button 
            className="btn btn-secondary" 
            onClick={fetchTasks}
            title="Rafraîchir la liste"
            disabled={loading}
          >
            🔄
          </button>
          <Link className="btn btn-primary" to="/ajouter">
            + Ajouter une tâche
          </Link>
        </div>
      </header>

      {loading && <p>Chargement des tâches...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && tasks.length === 0 && <p>Aucune tâche pour le moment.</p>}

      <div className="task-list">
        {tasks.map((task) => (
          <div key={task.id} className="task-card">
            <div className="task-header">
              <h2>{task.Titre}</h2>
              <span className={`status ${getStatusClass(task.Statut)}`}>
                {task.Statut}
              </span>
            </div>
            {task.Description && <p className="task-description">{task.Description}</p>}
            <div className="task-actions">
              <button className="btn btn-secondary" onClick={() => handleEdit(task)}>
                Modifier
              </button>
              <button className="btn btn-danger" onClick={() => handleDelete(task.id)}>
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Composant formulaire (ajout / modification)
function TaskFormPage({ mode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const params = useParams()
  const id = params.id || null
  
  const [existingTask, setExistingTask] = useState(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('À faire')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [loading, setLoading] = useState(false)

  const isEdit = mode === 'edit'

  // Charger la tâche si on est en mode édition
  // Ce useEffect se déclenche quand l'id change ou quand location.state change
  useEffect(() => {
    if (!isEdit) {
      // Mode création : réinitialiser les champs
      setExistingTask(null)
      setTitle('')
      setDescription('')
      setStatus('À faire')
      setError('')
      return
    }

    // Mode édition : charger la tâche
    const taskFromState = location.state?.task
    
    // Si on a la tâche dans location.state et que l'ID correspond, l'utiliser
    if (taskFromState && taskFromState.id === id) {
      setExistingTask(taskFromState)
      setTitle(taskFromState.Titre || '')
      setDescription(taskFromState.Description || '')
      setStatus(taskFromState.Statut || 'À faire')
      setError('')
      setLoading(false)
      return
    }

    // Sinon, charger depuis l'API si on a un ID
    if (id) {
      // Vérifier si on a déjà chargé cette tâche pour éviter les requêtes inutiles
      // Mais seulement si l'ID correspond ET qu'on n'a pas de nouvelle tâche dans location.state
      if (existingTask?.id === id && !taskFromState) {
        return
      }

      setLoading(true)
      setError('')
      fetch(`${API_BASE_URL}/tasks`)
        .then(res => {
          if (!res.ok) throw new Error('Erreur HTTP')
          return res.json()
        })
        .then(tasks => {
          const task = tasks.find(t => t.id === id)
          if (task) {
            setExistingTask(task)
            setTitle(task.Titre || '')
            setDescription(task.Description || '')
            setStatus(task.Statut || 'À faire')
          } else {
            setError('Tâche non trouvée')
            setExistingTask(null)
          }
        })
        .catch(e => {
          const errorMsg = e.message === 'Failed to fetch' || e.name === 'TypeError'
            ? 'Impossible de se connecter au serveur. Assurez-vous que json-server est démarré.'
            : 'Erreur lors du chargement de la tâche'
          setError(errorMsg)
          setExistingTask(null)
        })
        .finally(() => setLoading(false))
    } else {
      // Pas d'ID : réinitialiser
      setExistingTask(null)
      setTitle('')
      setDescription('')
      setStatus('À faire')
    }
  }, [isEdit, id, location.state])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('Le titre est obligatoire.')
      return
    }
    setError('')
    setSubmitting(true)

    // Payload sans ID - json-server générera automatiquement l'ID pour les nouvelles tâches
    const payload = { 
      Titre: title.trim(), 
      Description: description.trim(), 
      Statut: status 
    }

    try {
      const url = isEdit
        ? `${API_BASE_URL}/task/${existingTask.id}`
        : `${API_BASE_URL}/task`
      const method = isEdit ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(
          errorData.message || 
          (isEdit ? 'Erreur lors de la mise à jour' : 'Erreur lors de la création')
        )
      }

      // Récupérer la tâche créée/modifiée avec son ID généré automatiquement
      const createdTask = await res.json()
      
      // Message de succès (optionnel - peut être retiré si pas nécessaire)
      if (!isEdit) {
        console.log('Tâche créée avec succès:', createdTask)
      } else {
        console.log('Tâche mise à jour avec succès:', createdTask)
      }

      // Rediriger vers la liste après succès
      navigate('/')
    } catch (e) {
      const errorMsg = e.message === 'Failed to fetch' || e.name === 'TypeError'
        ? 'Impossible de se connecter au serveur. Assurez-vous que json-server est démarré (npm run server).'
        : e.message
      setError(errorMsg)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="container">
        <p>Chargement de la tâche...</p>
      </div>
    )
  }

  return (
    <div className="container">
      <header className="header">
        <h1>{isEdit ? 'Modifier une tâche' : 'Ajouter une nouvelle tâche'}</h1>
        <Link className="btn btn-secondary" to="/">
          ← Retour à la liste
        </Link>
      </header>

      <form className="task-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Titre *</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex : Faire les devoirs React"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Détails supplémentaires (optionnel)"
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Statut</label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>À faire</option>
            <option>En cours</option>
            <option>Terminé</option>
          </select>
        </div>

        {error && <p className="error">{error}</p>}

        <button className="btn btn-primary" type="submit" disabled={submitting}>
          {submitting
            ? isEdit
              ? 'Mise à jour...'
              : 'Création...'
            : isEdit
            ? 'Mettre à jour'
            : 'Créer'}
        </button>
      </form>
    </div>
  )
}

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<TaskListPage />} />
        <Route path="/ajouter" element={<TaskFormPage mode="create" />} />
        <Route path="/modifier/:id" element={<TaskFormPage mode="edit" />} />
      </Routes>
    </div>
  )
}

export default App
