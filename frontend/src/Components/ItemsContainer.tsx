import type { ClothingProduct } from "../data/data";
import type { ItemsContainerProps } from "../types/authTypes";
import ItemCard from "./ItemCard";

export default function ItemsContainer({
  products,
  mode,
  itemsQuantity = [],
  handleAdjustQuantityCounter,
  handleAddToCheckout,
  handleDeleteItem,
  handleEditItem,
}: ItemsContainerProps) {
  return (
    <div className="ItemsContainer">
      {products.map((product: ClothingProduct) => {
        const itemQuantityObj = itemsQuantity.find(
          (item) => item.id === product.id,
        );
        return (
          <ItemCard
            key={product.id}
            {...product}
            mode={mode}
            itemQuantity={itemQuantityObj?.userQuantity ?? 0}
            remainQuantity={itemQuantityObj?.remainQuantity ?? product.quantity}
            handleAdjustQuantityCounter={handleAdjustQuantityCounter}
            handleAddToCheckout={handleAddToCheckout}
            handleDeleteItem={handleDeleteItem}
            handleEditItem={handleEditItem}
          />
        );
      })}
    </div>
  );
}
