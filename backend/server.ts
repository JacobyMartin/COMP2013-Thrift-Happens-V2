//Backend server for Thrift Happens online shop

//imports
import express, { type Express } from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import ClothesItem from "./models/clothesItem";

//Constants variable

const server: Express = express();
const port: Number = 3000;
const { MONGO_URI } = process.env;

//middleware

server.use(express.urlencoded({ extended: true }));
server.use(express.json());
server.use(cors());

//Connect DB and start the server

if (!MONGO_URI) {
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
server.post("/data", async (request, response) => {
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
});

//DELETE route to delete one clothes article by id
server.delete("/data/:id", async (request, response) => {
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
});

//PATCH route to edit one clothes article by id
server.patch("/data/:id", async (request, response) => {
  const id = Number(request.params.id);
  const clothesArticle = request.body;
  try {
    await ClothesItem.findOneAndUpdate({ id }, { ...clothesArticle });
    response
      .status(200)
      .send({ message: `Item with id ${id} has been successfully updated` });
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});
