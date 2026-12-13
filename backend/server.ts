//Backend server for Thrift Happens online shop

//imports
import express, { type Express } from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import ClothesItem from "./models/clothesItem";
import User from "./models/user";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { authenticateUser, requireAdmin } from "./middleware/authMiddleware";

//Constants variable

const server: Express = express();
const port: Number = 3000;
const { MONGO_URI, JWT_SECRET } = process.env;

//middleware

server.use(express.urlencoded({ extended: true }));
server.use(express.json());
server.use(cors());

//Connect DB and start the server

if (!MONGO_URI || !JWT_SECRET) {
  throw new Error("Mongo URI is not found in .env");
}
mongoose
  .connect(MONGO_URI)
  .then(() =>
    server.listen(port, () => {
      console.log(`Connected to DB\n Server Listening on port ${port}`);
    }),
  )
  .catch((error) => console.log(error));

//Routes
//root route
server.get("/", (request, response) => {
  response.send("Server is Live");
});

//GET data api route
server.get("/data", async (request, response) => {
  try {
    const data = await ClothesItem.find();
    response.status(200).send(data);
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});

//POST Route to add a clothing item to the DB
server.post(
  "/data",
  authenticateUser,
  requireAdmin,
  async (request, response) => {
    const {
      id,
      name,
      image,
      fit,
      category,
      size,
      color,
      description,
      price,
      quantity,
      itemQuantity,
    } = request.body;
    const newArticle = new ClothesItem({
      id,
      name,
      image,
      fit,
      category,
      size,
      color,
      description,
      price,
      quantity,
      itemQuantity,
    });
    try {
      await newArticle.save();
      response.status(200).send({
        message: `The new item with id ${id} has been added successfully`,
      });
    } catch (error) {
      console.log(error);
      response.status(500).send(error);
    }
  },
);

//DELETE route to delete one clothes article by id
server.delete(
  "/data/:id",
  authenticateUser,
  requireAdmin,
  async (request, response) => {
    const id = Number(request.params.id); //because params will convert the id to a string we had to reconvert it to a number
    //to abide by the model schema
    try {
      await ClothesItem.findOneAndDelete({ id });
      response
        .status(200)
        .send({ message: `Item with id: ${id} has been successfully deleted` });
    } catch (error) {
      console.log(error);
      response.status(500).send(error);
    }
  },
);

//PATCH route to edit one clothes article by id
server.patch(
  "/data/:id",
  authenticateUser,
  requireAdmin,
  async (request, response) => {
    const id = Number(request.params.id);
    console.log(id);
    const clothesArticle = request.body;
    try {
      const patchedItem = await ClothesItem.findOneAndUpdate(
        { id },
        { ...clothesArticle },
      );
      if (!patchedItem) {
        return response
          .status(400)
          .send({ message: `Item with id ${id} was not found` });
      }
      response
        .status(200)
        .send({ message: `Item with id ${id} has been successfully updated` });
    } catch (error) {
      console.log(error);
      response.status(500).send(error);
    }
  },
);

// POST /register: hash the submitted password and store a new user.
server.post("/register", async (request, response) => {
  const { username, password } = request.body;
  try {
    // bcrypt generates a salt; 10 is the cost factor controlling hashing work.
    const hashedPassword = await bcrypt.hash(password, 10);
    // Store the hash rather than the original password.
    const newUser = new User({
      username,
      password: hashedPassword,
      role: "customer",
    });
    // Saving can fail if the username conflicts with the database's unique index.
    await newUser.save();
    response
      .status(200)
      .send({ message: `User ${username} is successfully created` });
  } catch (error) {
    // MongoDB code 11000 means a unique index rejected a duplicate value.
    // In this schema, username is the unique field supplied during registration.
    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === 11000
    ) {
      // 409 Conflict lets the frontend show a useful registration error.
      return response.status(409).json({
        message: "That username already exists. Please choose another.",
      });
    }

    // Log unexpected failures on the server and send a generic message to the client.
    console.error(error);
    return response.status(500).json({
      message: "Unable to register. Please try again.",
    });
  }
});

// POST /login: check credentials and issue a signed token on success.
server.post("/login", async (request, response) => {
  const { username, password } = request.body;
  try {
    // Look up the account before attempting to compare its stored password hash.
    const loginUser = await User.findOne({ username });
    if (!loginUser) {
      return response.status(400).send({ message: "Username not found" });
    }

    // bcrypt checks the submitted password against the stored hash and salt.
    const matchPassword = await bcrypt.compare(password, loginUser.password);
    if (!matchPassword) {
      return response
        .status(400)
        .send({ message: "Incorrect username or password" });
    }

    // Sign the user's identity and set the token to expire in one hour.
    // Protected API routes must verify the signature and expiry before granting access.
    const jwtToken = jwt.sign(
      { id: loginUser._id, username, role: loginUser.role },
      JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );
    // Return the token as a string, matching the frontend's AuthResponse type.
    return response
      .status(200)
      .send({ message: "User authenticated", token: jwtToken });
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});
