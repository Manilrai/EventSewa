import { Router } from 'express'
import { cancelEvent, createEvent, getEvent, listEvents, updateEvent } from '../controllers/eventController.js'
import { requireLogin, requireOrganiser } from '../middleware/auth.js'
import { loadEvent } from '../middleware/event.js'

const router = Router()

router.use(requireLogin, requireOrganiser)

router.get('/', listEvents)
router.post('/', createEvent)
router.get('/:eventId', loadEvent, getEvent)
router.put('/:eventId', loadEvent, updateEvent)
router.post('/:eventId/cancel', loadEvent, cancelEvent)

export default router