const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/cat', { useNewUrlParser: true, useUnifiedTopology: true });


const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function () {
  // we're connected!
});

const fruitSchema = new mongoose.Schema({
  name: String
});
const Fruit = mongoose.model('Fruit', fruitSchema);

const apple = new Fruit({ name: 'apple' });
console.log(apple.name); //'apple'

apple.save();

const Cat = mongoose.model("Cat", { name: String });
const kitty = new Cat({ name: "Zildjian" });
kitty.save().then(() => console.log("meow"));

const blogSchema = new mongoose.Schema({
  title: String,
  author: String,
  body: String,
  comments: [{ body: String, date: Date }],
  date: { type: Date, default: Date.now },
  hidden: Boolean,
  meta: {
    votes: Number,
    favs: Number,
  },
});

const Blog = mongoose.model('Blog', blogSchema);

// Simple blog post (no comments)
const blog1 = new Blog({
  title: "Introduction to MongoDB",
  author: "Wissam",
  body: "MongoDB is a NoSQL database that stores data in documents.",
  hidden: false,
  meta: {
    votes: 10,
    favs: 3
  }
});

blog1.save();

// Blog post with comments
const blog2 = new Blog({
  title: "Understanding Mongoose Schemas",
  author: "Alice",
  body: "Schemas define the structure of documents in Mongoose.",
  comments: [
    { body: "Very helpful explanation!", date: new Date() },
    { body: "Can you add more examples?", date: new Date() }
  ],
  hidden: false,
  meta: {
    votes: 25,
    favs: 10
  }
});

blog2.save();

// Hidden (draft or admin-only) blog post
const blog3 = new Blog({
  title: "Draft: Advanced MongoDB Internals",
  author: "Admin",
  body: "This post is not yet ready for public viewing.",
  hidden: true,
  meta: {
    votes: 0,
    favs: 0
  }
});

blog3.save();

// Blog post relying on default date
const blog4 = new Blog({
  title: "Why ODMs Matter",
  author: "Bob",
  body: "ODMs help enforce structure in schema-less databases.",
  comments: [
    { body: "Great point about validation.", date: new Date() }
  ],
  hidden: false,
  meta: {
    votes: 7,
    favs: 2
  }
});

blog4.save();
