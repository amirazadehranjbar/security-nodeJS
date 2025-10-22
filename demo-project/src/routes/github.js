import {query, Router} from 'express';
import axios from 'axios';

const app = Router();
let id = '';
app.get('/auth', (req, res)=>{
    res.redirect(
      `https://github.com/login/oauth/authorize?client_id=${process.env.GITHUB_CLIENT_ID}`  
    )
});

app.get('/auth/github', ({query:{code}}, res)=>{
    const body ={
        client_id:process.env.GITHUB_CLIENT_ID,
        client_secret:process.env.GITHUB_CLIENT_SECRET,
        code,
    };
    id= body.code;
    const opts={headers:{
        accept:'application/json'
    }};
    axios
        .post('https://github.com/login/oauth/access_token',body,opts)
        .then((_res)=> _res.data.access_token)
        .then((token)=>{
            console.log('My token:', token);
            res.redirect('/ok');
        })

});

app.get('/ok', (req, res)=>{
    req.session.username = `github:${id}`;
    res.redirect('/');
});

export default app;