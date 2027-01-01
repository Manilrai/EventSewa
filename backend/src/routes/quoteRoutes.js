import { Router } from 'express'
import { cancelQuoteRequest, createQuoteRequest, decideQuotation } from '../controllers/quoteController.js'
import { requireLogin, requireOrganiser } from '../middleware/auth.js'

export const quoteRequestRoutes = Router()
quoteRequestRoutes.use(requireLogin, requireOrganiser)
quoteRequestRoutes.post('/', createQuoteRequest)
quoteRequestRoutes.post('/:requestId/cancel', cancelQuoteRequest)

export const quotationRoutes = Router()
quotationRoutes.use(requireLogin, requireOrganiser)
quotationRoutes.patch('/:quotationId', decideQuotation)