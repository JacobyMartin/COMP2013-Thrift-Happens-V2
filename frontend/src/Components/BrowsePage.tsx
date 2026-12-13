import useProducts from "../hooks/useProducts";
import ItemsContainer from "./ItemsContainer";
import NavBar from "./NavBar";

export default function BrowsePage() {
  const { products } = useProducts();
  return (
    <div>
      <NavBar />
      <h1>Browse Inventory</h1>
      <ItemsContainer products={products} mode="public" />
    </div>
  );
}
