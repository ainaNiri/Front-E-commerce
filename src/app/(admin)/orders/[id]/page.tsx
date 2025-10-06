'use client'

import LabelData from "@/components/LabelData";
import { IOrder } from "@/lib/interfaces/order";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import dayjs from 'dayjs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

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
            <Card key={item.id} className="bg-orange-100">
              <CardHeader>
                <CardTitle>
                  <span className="font-medium">{item.product.name}</span>
                </CardTitle>
                <CardDescription>
                  <span className="text-sm">{item.product.description}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Image alt={`product-image-${item.id}`} src={`http://localhost:3000/${item.product.imageUrl}`} width={200} height={10}/>
              </CardContent>
            </Card>
          ))
        }
      </div>
    </div>
  );
}