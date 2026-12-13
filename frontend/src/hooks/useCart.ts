import { useState } from "react";
import type { ClothingProduct } from "../data/data";
import type { ItemsQuantity, CheckoutItem } from "../types/authTypes";

export default function useCart(products: ClothingProduct[]) {
  const [itemsQuantity, setItemsQuantity] = useState<ItemsQuantity[]>([]);
  const [checkoutItems, setCheckoutItems] = useState<CheckoutItem[]>([]);
  const [previousProducts, setPreviousProducts] = useState(products);

  function createQuantities() {
    return products.map((product) => ({
      id: product.id,
      userQuantity: 0,
      remainQuantity: product.quantity,
    }));
  }

  if (products !== previousProducts) {
    setPreviousProducts(products);
    setItemsQuantity(createQuantities());
  }

  function handleAdjustQuantityCounter(
    id: number,
    delta: number,
    remainQuantity: number,
  ) {
    setItemsQuantity((prevData) =>
      prevData.map((prev) =>
        prev.id === id
          ? {
              ...prev,
              userQuantity: Math.max(
                prev.userQuantity + delta <= remainQuantity
                  ? prev.userQuantity + delta
                  : prev.userQuantity,
                0,
              ),
              remainQuantit: Math.max(
                prev.remainQuantity - delta <= remainQuantity
                  ? prev.remainQuantity - delta
                  : prev.remainQuantity,
                0,
              ),
            }
          : { ...prev },
      ),
    );
  }

  function handleAddToCheckout(
    id: number,
    image: string,
    name: string,
    quantity: number,
    userQuantity: number,
    price: number,
  ) {
    setCheckoutItems((prevCheckout) => {
      const exists = prevCheckout.some((item) => item.id === id);

      if (exists) {
        return prevCheckout.map((item) =>
          item.id === id
            ? { ...item, userQuantity: item.userQuantity + userQuantity }
            : item,
        );
      }

      return [
        ...prevCheckout,
        { id, image, name, quantity, userQuantity, price },
      ];
    });
    setItemsQuantity((prevItems) =>
      prevItems.map((prev) =>
        prev.id === id
          ? {
              ...prev,
              userQuantity: 0,
              remainQuantity: prev.remainQuantity - prev.userQuantity,
            }
          : { ...prev },
      ),
    );
  }

  function handleRemoveFromCheckout(id: number) {
    setCheckoutItems((prevItems) => prevItems.filter((item) => item.id !== id));
    const originalProduct = products.find((prod) => prod.id === id);
    if (!originalProduct) return;
    setItemsQuantity((prevItems) => {
      return prevItems.map((item) =>
        item.id === id
          ? { ...item, remainQuantity: originalProduct.quantity }
          : { ...item },
      );
    });
  }

  function handleEmptyCheckout() {
    setItemsQuantity(createQuantities());
    setCheckoutItems([]);
  }

  const checkoutTotal = checkoutItems.reduce(
    (total, item) => total + item.price * item.userQuantity,
    0,
  );

  return {
    itemsQuantity,
    checkoutItems,
    checkoutTotal,
    handleAddToCheckout,
    handleRemoveFromCheckout,
    handleAdjustQuantityCounter,
    handleEmptyCheckout,
  };
}
