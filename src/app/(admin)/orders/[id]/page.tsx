'use client'

import LabelData from "@/components/LabelData";
import { IOrder } from "@/lib/interfaces/order";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import dayjs from 'dayjs';

export default function OrderIdPage() {
  const { id } = useParams<{ id: string }>();
  const [orderDetails, setOrderDetails] = useState<IOrder | null>(null);

  useEffect(() => {
    getOrderDetails();
  }, []);

  const getOrderDetails = async () => {
    const res = await fetch(`http://127.0.0.1:3000/order/admin/${id}`);
    const data = (await res.json()) as IOrder;
    console.log(data);
    setOrderDetails(data);
  }  

  return (
    <div className="flex flex-col gap-5 p-8 m-2 bg-amber-50">
      <div className="grid gird-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <LabelData label="Owner" data={orderDetails?.user.email}/>
        <LabelData label="Total" data={`${orderDetails?.total}$`}/>
        <LabelData label="Status" data={orderDetails?.status}/>
        <LabelData label="Created at" data={dayjs(orderDetails?.createdAt).format("DD MMM YYYY")}/>
      </div>
      <div className="grid gird-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {
          orderDetails?.items.map((item) => (
            <div key={item.id} className="flex flex-col gap-2 p-4 border-1 border-gray-300 rounded-md">
              <span className="font-medium">{item.product.name}</span>
              <span className="text-sm">{item.product.description}</span>
              <Image alt={`product-image-${item.id}`} src={`http://localhost:3000/${item.product.imageUrl}`} width={200} height={10}/>
            </div>
          ))
        }
      </div>
    </div>
  );
}