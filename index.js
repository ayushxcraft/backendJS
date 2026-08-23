require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

const githubData = {
  "login": "ayushxcraft",
  "id": 304566934,
  "node_id": "U_kgDOEidSlg",
  "avatar_url": "https://avatars.githubusercontent.com/u/304566934?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/ayushxcraft",
  "html_url": "https://github.com/ayushxcraft",
  "followers_url": "https://api.github.com/users/ayushxcraft/followers",
  "following_url": "https://api.github.com/users/ayushxcraft/following{/other_user}",
  "gists_url": "https://api.github.com/users/ayushxcraft/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/ayushxcraft/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/ayushxcraft/subscriptions",
  "organizations_url": "https://api.github.com/users/ayushxcraft/orgs",
  "repos_url": "https://api.github.com/users/ayushxcraft/repos",
  "events_url": "https://api.github.com/users/ayushxcraft/events{/privacy}",
  "received_events_url": "https://api.github.com/users/ayushxcraft/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Ayush Sahu",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 2,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2026-07-13T17:07:00Z",
  "updated_at": "2026-08-23T17:08:59Z"
}

app.get('/', (req, res)=>{
    res.send('Hello World')
})

app.get('/decoder', (req, res)=>{
    res.send("Decoder is Live Now")
})

app.get('/github', (req, res)=>{
    res.json(githubData)
})

app.listen(process.env.PORT, ()=>{
    console.log(`Example app listening on port ${port}`);
    
})