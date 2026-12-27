import { Router } from 'express';
import { signIn } from './sign-in.js';
import { signUp } from './sign-up.js';

// =============================================================================
// Authentication router
// =============================================================================

export const authenticationRouter = Router();

// =============================================================================
// Authentication routes
// =============================================================================

authenticationRouter.post('/sign-up', signUp);
authenticationRouter.post('/sign-in', signIn);
