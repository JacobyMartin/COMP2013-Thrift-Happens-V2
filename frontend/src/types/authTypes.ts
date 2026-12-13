import type { ChangeEvent, SubmitEvent } from "react";
import type { JwtPayload } from "jwt-decode";
import type { ClothingProduct } from "../data/data";

export interface AuthFormData {
  username: string;
  password: string;
}

export type AuthMode = "login" | "register";

export interface AuthResponse {
  message: string;
  token?: string;
}

export interface UseAuthFormReturn {
  formData: AuthFormData;
  postResponse: string;
  loading: boolean;
  handleOnChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleOnSubmit: (e: ChangeEvent<HTMLFormElement>) => void;
}

export interface AuthFormComponentProps extends UseAuthFormReturn {
  currentPage: string;
  nextPage: AuthMode;
}
export type UserRole = "admin" | "customer";

export interface AuthToken extends JwtPayload {
  id: string;
  username: string;
  role: UserRole;
}

export interface ItemsContainerProps {
  mode: CardMode;
  products: ClothingProduct[];
  itemsQuantity?: ItemsQuantity[];
  handleAdjustQuantityCounter?: (
    id: number,
    delta: number,
    quantity: number,
  ) => void;
  handleAddToCheckout?: (
    id: number,
    image: string,
    name: string,
    quantity: number,
    userQuantity: number,
    price: number,
  ) => void;
  handleDeleteItem?: (id: number) => void;
  handleEditItem?: (id: number) => void;
}

export interface ItemsQuantity {
  id: number;
  userQuantity: number;
  remainQuantity: number;
}

export interface CheckoutItem {
  id: number;
  name: string;
  price: number;
  userQuantity: number;
  quantity: number;
  image: string;
}

export interface CheckoutContainerProps {
  checkoutItems: CheckoutItem[];
  checkoutTotal: number;
  handleRemoveFromCheckout: (id: number) => void;
  handleEmptyCheckout: () => void;
}

export interface FormComponentProps {
  clothesArticle: ClothingProduct;
  responseMessage: string;
  handleOnSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
  handleOnChange: (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => void;
}

export type CardMode = "public" | "admin" | "customer";
