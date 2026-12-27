import { Router } from 'express';
import { signUp } from './sign-up.js';

// =============================================================================
// Authentication router
// =============================================================================

export const authenticationRouter = Router();

// =============================================================================
// Authentication routes
// =============================================================================

authenticationRouter.post('/register', signUp);
