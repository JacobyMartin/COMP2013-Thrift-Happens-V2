import { useState, type ChangeEvent, type SubmitEvent } from "react";
import useProducts from "./useProducts";
import type { ClothingProduct } from "../data/data";
import axios from "axios";
import getAuthHeader from "../utils/getAuthHeader";

export default function useInventory() {
  const { products, getProductsFromDB } = useProducts();
  const [responseMessage, setResponseMessage] = useState<string>("");
  const [clothesArticle, setClothesArticle] = useState<ClothingProduct>({
    id: -1,
    name: "",
    image: "",
    fit: "men",
    category: "hoodie",
    size: "M",
    color: "",
    description: "",
    price: 0,
    quantity: 0,
    itemQuantity: 0,
  });

  function handleOnChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    const numericFields = ["id", "price", "quantity", "itemQuantity"];

    setClothesArticle((prevArticle) => ({
      ...prevArticle,
      [name]: numericFields.includes(name) ? Number(value) : value,
    }));
  }

  async function handleOnSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (clothesArticle.id === -1) {
      const newId = Math.max(-1, ...products.map((product) => product.id));
      try {
        await axios
          .post(
            `http://localhost:3000/data`,
            {
              ...clothesArticle,
              id: newId,
            },
            getAuthHeader(),
          )
          .then((response) => setResponseMessage(response.data.message));
      } catch (error) {
        console.log(error);
        setResponseMessage("Unable to save the article");
        return;
      }
    } else {
      try {
        await axios
          .patch(
            `http://localhost:3000/data/${clothesArticle.id}`,
            { ...clothesArticle },
            getAuthHeader(),
          )
          .then((response) => setResponseMessage(response.data.message));
      } catch (error) {
        console.log(error);
        setResponseMessage("Unable to save the article.");
        return;
      }
    }
    setClothesArticle({
      id: -1,
      name: "",
      image: "",
      fit: "men",
      category: "t-shirt",
      size: "M",
      color: "",
      description: "",
      price: 0,
      quantity: 0,
      itemQuantity: 0,
    });
    await getProductsFromDB();
  }

  async function handleDeleteItem(id: number) {
    try {
      await axios
        .delete(`http://localhost:3000/data/${id}`, getAuthHeader())
        .then((response) => setResponseMessage(response.data.message))
        .then(() => getProductsFromDB());
    } catch (error) {
      console.log(error);
    }
  }

  async function handleEditItem(id: number) {
    const articleToEdit = products.find((item) => item.id === id);
    if (!articleToEdit) return;
    setClothesArticle({ ...articleToEdit });
  }

  return {
    products,
    clothesArticle,
    responseMessage,
    getProductsFromDB,
    handleOnSubmit,
    handleOnChange,
    handleDeleteItem,
    handleEditItem,
  };
}
