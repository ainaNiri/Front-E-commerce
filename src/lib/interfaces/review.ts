import { IProduct } from "./product";
import { IUser } from "./user";

export type IReview = {
  id: number;
  rating: number;
  comment: string;
  user: IUser;
  product: IProduct;
}