import React from 'react';
import {renderToString} from 'react-dom/server'
import {Router} from 'express';
import * as database from '../database';
import * as Views from '../views';
import AddPost from './add-post';
import Github from './github';


import Logout from './logout';

import PasswordReset from './password-reset';

const app = Router();

app.get('/', async (req, res, next) => {
  try {
    const posts = await database.posts.list();
    res.send(
      renderToString(<Views.Home username = {req.session.username} 
                  posts = {posts} 
                  // csrfToken= {req.csrfToken()}
      />,),);
  } catch (ex) {
    next(ex);
  }
});

app.use(AddPost);

app.use(Logout);

app.use(PasswordReset);

app.use(Github);

export default app;
