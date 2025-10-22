import 'dotenv/config';
import express from 'express';
import {urlencoded, json} from 'body-parser';
import cookieSession from '@authentication/cookie-session';

import Routes from './routes';
import { csrfSynchronisedProtection } from './routes/add-post'; // Import from routes.js

const app = express();

app.use(express.static(__dirname + '/public'));

app.use(
    cookieSession({
        name: 'session',
        maxAge: '30 days'
    }),
);
console.log('Step 2: Session initialized - Now applying CSRF'); // Log to confirm session setup

app.use(urlencoded({extended: false}));
app.use(json());

app.use(csrfSynchronisedProtection); // Apply CSRF protection globally
console.log('Step 2: CSRF middleware applied - POST requests are now protected'); // Log to confirm CSRF setup

app.use(Routes);

app.use(express.static(__dirname + '/../public'));

const PORT = process.env.PORT || 3000;
app.listen(PORT);
console.log(`Listening on http://localhost:${PORT}`);