require("dotenv").config();

const express = require("express");
const app = express();
const port = 3000;
const githubdata = {
  login: "komaldhiman1",
  id: 140581335,
  node_id: "U_kgDOCGEZ1w",
  avatar_url: "https://avatars.githubusercontent.com/u/140581335?v=4",
  gravatar_id: "",
  url: "https://api.github.com/users/komaldhiman1",
  html_url: "https://github.com/komaldhiman1",
  followers_url: "https://api.github.com/users/komaldhiman1/followers",
  following_url:
    "https://api.github.com/users/komaldhiman1/following{/other_user}",
  gists_url: "https://api.github.com/users/komaldhiman1/gists{/gist_id}",
  starred_url:
    "https://api.github.com/users/komaldhiman1/starred{/owner}{/repo}",
  subscriptions_url: "https://api.github.com/users/komaldhiman1/subscriptions",
  organizations_url: "https://api.github.com/users/komaldhiman1/orgs",
  repos_url: "https://api.github.com/users/komaldhiman1/repos",
  events_url: "https://api.github.com/users/komaldhiman1/events{/privacy}",
  received_events_url:
    "https://api.github.com/users/komaldhiman1/received_events",
  type: "User",
  user_view_type: "public",
  site_admin: false,
  name: null,
  company: null,
  blog: "",
  location: null,
  email: null,
  hireable: null,
  bio: null,
  twitter_username: null,
  public_repos: 16,
  public_gists: 0,
  followers: 1,
  following: 1,
  created_at: "2023-07-26T04:59:26Z",
  updated_at: "2025-09-13T05:42:05Z",
};

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.get("/twitter", (req, res) => {
  res.send("this is my twitter account");
});
app.get("/login", (req, res) => {
  res.send("<h1>hi i am komal </h1>");
});
app.get("/github", (req, res) => {
  res.json(githubdata);
});
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});
