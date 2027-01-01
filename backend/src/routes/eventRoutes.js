import { Router } from 'express'
import { cancelEvent, createEvent, getEvent, listEvents, updateEvent } from '../controllers/eventController.js'
import { confirmEvent, listQuoteRequests } from '../controllers/quoteController.js'
import { requireLogin, requireOrganiser } from '../middleware/auth.js'
import { loadEvent } from '../middleware/event.js'

const router = Router()

router.use(requireLogin, requireOrganiser)

router.get('/', listEvents)
router.post('/', createEvent)
router.get('/:eventId', loadEvent, getEvent)
router.put('/:eventId', loadEvent, updateEvent)
router.post('/:eventId/cancel', loadEvent, cancelEvent)
router.post('/:eventId/confirm', loadEvent, confirmEvent)
router.get('/:eventId/quote-requests', loadEvent, listQuoteRequests)

export default router