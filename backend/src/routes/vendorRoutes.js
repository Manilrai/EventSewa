import { Router } from 'express'
import { getVendor, listVendors } from '../controllers/vendorController.js'

const router = Router()

router.get('/', listVendors)
router.get('/:vendorId', getVendor)

export default router