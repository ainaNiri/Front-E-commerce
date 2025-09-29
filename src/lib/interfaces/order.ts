import { IProduct } from "./product";
import { IUser } from "./user";

export interface IOrder {
  id: number,
  status: string,
  total: number,
  createdAt: string,
  user: IUser,
  items: OrderItem[],
}

export interface OrderItem {
  id: number,
  quantity: number,
  price: number,
  products: IProduct[],
}