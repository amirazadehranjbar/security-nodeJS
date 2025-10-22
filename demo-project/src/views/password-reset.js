import React from 'react';
import Nav from './_nav';

export default function PasswordReset({csrfToken}) {
  return (
    <React.Fragment>
      <Nav csrfToken={csrfToken} />
      <form method="get" action='/auth'>
        <input type="hidden" name='_csrf' value={csrfToken}/>
        <button type='submit'>Login with Github</button>
      </form>
      <script src="static/js/password-reset.js" data-csrf={csrfToken} />
    </React.Fragment>
  );
}
