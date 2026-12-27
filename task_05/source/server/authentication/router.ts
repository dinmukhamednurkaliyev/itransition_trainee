import { Router } from 'express';
import { register } from './registration.js';

// =============================================================================
// Authentication router
// =============================================================================

export const authenticationRouter = Router();

// =============================================================================
// Authentication routes
// =============================================================================

authenticationRouter.post('/register', register);
