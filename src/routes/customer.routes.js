import { Router } from 'express';
import { uploadKYCDocument, getKYCDocument, getPendingKYC, verifyKYC, rejectKYC } from '../controllers/customer.controller.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { validate, rejectKYCSchema } from '../middleware/validate.js';

const router = Router();

router.post('/kyc/upload', authenticate, upload.single('document'), uploadKYCDocument);
router.get('/kyc/documents/:filename', authenticate, getKYCDocument);

// Staff-facing KYC review — manager/admin only. Tellers handle day-to-day
// transactions, not compliance decisions, so they're deliberately excluded here.
router.get('/kyc/pending', authenticate, authorize('manager', 'admin'), getPendingKYC);
router.patch('/:userId/kyc/verify', authenticate, authorize('manager', 'admin'), verifyKYC);
router.patch('/:userId/kyc/reject', authenticate, authorize('manager', 'admin'), validate(rejectKYCSchema), rejectKYC);

export default router;