import { Router } from 'express'
import { deleteTask, loadTask, updateTaskStatus } from '../controllers/taskController.js'
import { requireLogin, requireOrganiser } from '../middleware/auth.js'

const router = Router()

router.use(requireLogin, requireOrganiser)

router.patch('/:taskId', loadTask, updateTaskStatus)
router.delete('/:taskId', loadTask, deleteTask)

export default router