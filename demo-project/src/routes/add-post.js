import {Router} from 'express';
import * as database from '../database';
import * as views from '../views';
import {csrfSync} from "csrf-sync";

const app = Router();

export const {

    csrfSynchronisedProtection,
    generateToken,
} = csrfSync(
    {
        getTokenFromRequest: (req) => {
            const token = req.body["CSRFToken"];
            console.log(`Step 1: Extracting token from request - Received token: ${token}`); // Log to verify token from body
            return token;
        }, // Used to retrieve the token submitted by the user in a form
    });

// Add GET route for form (to be added in Step 3)

app.post('/add-post', csrfSynchronisedProtection, async (req, res, next) => {
    console.log(`Step 4: Inside POST handler - Current session:`, req.session); // Log to inspect session after validation
    await database.posts.create("amir@gmail.com", req.body.body);
    console.log(`Step 5: Post created - Post content: ${req.body.body}`); // Log to confirm post creation
    res.redirect('/');
});

export default app;