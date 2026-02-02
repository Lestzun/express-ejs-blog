import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
const quotes = []; // in-memory storage (resets when server restarts)
app.set("view engine", "ejs");


// ---- Storage layer (swap later for DB) ----
const store = {
  quotes: [],
  timeline: [],

  addTimelineEntry({ text }) {
    this.timeline.unshift({
      id: crypto.randomUUID(),
      text,
      createdAt: new Date(),
    });
  },

  getTimeline() {
    return this.timeline;
  }
};



//this updates the footer year
app.locals.year = new Date().getFullYear();
//this makes the links work.
app.locals.links = {
  github: "https://github.com/Lestzun/html-portfolio",
  linkedin: "https://www.linkedin.com/in/lester-zuniga",
  email: "lesterdanilozuniga@gmail.com",
  resume: "/resume.pdf" // or an external link
};

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("index", {
    activePage: "home",
    timeline: store.getTimeline(),
  });
});

app.post("/timeline", (req, res) => {
  const text = (req.body.text || "").trim();
  if (!text) return res.redirect("/");

  store.addTimelineEntry({ text });
  res.redirect("/");
});


app.get("/quotes", (req, res) => {
    
    res.render("quotes", { 
      activePage: "quotes",
      quotes
     })
});
//This is the quote posting request.
app.post("/quotes", (req, res) => {
  const text = (req.body.quote || "").trim();
  const author = (req.body.author || "").trim();

  if (!text) {
    return res.redirect("/quotes"); // no empty quotes
  }

  quotes.unshift({
    id: crypto.randomUUID(),
    text,
    author: author || "Unknown",
    createdAt: new Date()
  });

  res.redirect("/quotes");
});


app.get("/about", (req,res) =>{
  res.render("about", { activePage: "about" });
});

//Stack showcase consts
app.get("/stack", (req, res) => {
  const stack = [
    {
      name: "Node.js",
      desc: "Runtime for server-side JavaScript. Powers this Express server.",
      logo: "https://cdn.simpleicons.org/node.js/ffffff"
    },
    {
      name: "Express",
      desc: "Routing + middleware. Handles GET/POST, views, and static assets.",
      logo: "https://cdn.simpleicons.org/express/ffffff"
    },
    {
      name: "EJS",
      desc: "Server-side templating with partials for reusable layout (header/footer/sidebar).",
      logo: "https://cdn.simpleicons.org/ejs/ffffff"
    },
    {
      name: "HTML + CSS",
      desc: "Semantic structure + reusable styling system (layout/content CSS).",
      logo: "https://cdn.simpleicons.org/html5/ffffff"
    },
    {
      name: "JavaScript",
      desc: "App logic, request handling, and dynamic rendering.",
      logo: "https://cdn.simpleicons.org/javascript/ffffff"
    },
    {
      name: "GitHub",
      desc: "Version control + portfolio visibility. Source code hosted publicly.",
      logo: "https://cdn.simpleicons.org/github/ffffff"
    }
  ];

  res.render("stack", { activePage: "stack", stack });
});


app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});