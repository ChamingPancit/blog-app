import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
let posts = [];

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.listen(port, () => {
  console.log(`Connected to port ${port}`);
});

app.get("/", (req, res) => {
  res.render("index.ejs", { posts });
});

app.post("/posts", (req, res) => {
  const titleofPost = req.body.titlePost;
  const contentPost = req.body.contentPost;

  const newPost = {
    id: Date.now(),
    title: titleofPost,
    content: contentPost,
  };

  posts.push(newPost);
  res.redirect("/");
});

app.get("/edit/:id", (req, res) => {
  const postID = Number(req.params.id);
  const post = posts.find((p) => p.id == postID);

  if (post) {
    res.render("edit.ejs", { post });
  } else {
    res.status(404).send("Post not found");
  }
});

app.get("/posts/:id", (req, res) => {
  const postID = Number(req.params.id);
  const post = posts.find((p) => p.id == postID);

  if (post) {
    res.render("posts.ejs", { post });
  } else {
    res.status(404).send("Post not found");
  }
});

app.post("/edit/:id", (req, res) => {
  const postID = Number(req.params.id);
  const titleofPost = req.body.titlePost;
  const contentPost = req.body.contentPost;
  const post = posts.find((p) => p.id === postID);

  if (post) {
    post.title = titleofPost;
    post.content = contentPost;
    res.redirect("/");
  } else {
    res.status(404).send("Post not found");
  }
});

app.get("/delete:id", (req, res) => {
  const postID = Number(req.params.id);
  const post = posts.find((p) => p.id === postID);

  if (post) {
    res.send("Post has been delete");
  } else {
    res.status(404).send("Post not found");
  }
});

app.post("/delete/:id", (req, res) => {
  const postID = Number(req.params.id);
  posts = posts.filter((p) => p.id !== postID);
  res.redirect("/");
});
