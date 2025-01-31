'use client'

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import InputField from "@/components/InputField";
import { useParams, useRouter } from 'next/navigation'
import { useEffect } from "react";
import { IProduct } from "@/lib/interfaces/product";
import TextAreaField from "@/components/TextAreaField";

const schema = z.object({
  name: z
    .string()
    .min(1, ({ message: "Name must be at least 3 characters long!" })),
  description: z
    .string()
    .min(1, ({ message: "Role must be at least 1 character long!" })),
  price: z
    .coerce
    .number()
    .nonnegative()
    .min(1, ({ message: "Price must be at least 1" })),
  sku: z
    .string()
    .min(5, ({ message: "Sku must be at least 5 characters long!" })),
  quantity: z
    .coerce
    .number()
    .nonnegative({ message: "Quantity cannot be negative"} )

});

type Inputs = z.infer<typeof schema>;

export default function UserIdPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter();
  const {
    register,
    handleSubmit,
     setValue,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
  });
  
  useEffect(() => {
    async function fetchUserById() {
      const res = await fetch(`http://127.0.0.1:3000/products/admin/${id}`);
      const data = (await res.json()) as IProduct;
      setValue("name", data.name);
      setValue("price", data.price);
      setValue("description", data.description);
      setValue("price", data.price);
      setValue("sku", data.sku);
      setValue("quantity", data.quantity);
    }
    fetchUserById()
  }, []);

  const onUpdate = handleSubmit(async (data) => {
    await fetch(`http://127.0.0.1:3000/products/admin/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    router.push('/products');
  });
  
  return (
    <form className="flex flex-col border-1 border-gray-100, rounded-md p-8 gap-10 items-center w-[80%] self-center mt-15" onSubmit={onUpdate}>
      <div className="grid grid-cols-2 max-xl:flex-col max-xl:flex gap-5 w-full">
        <InputField
          label="Name"
          name="name"
          register={register}
          error={errors?.name}
        />
        <InputField
          label="Price"
          name="price"
          register={register}
          error={errors?.price}
          type="number"
        />
        <InputField
          label="Sku"
          name="sku"
          register={register}
          error={errors?.description}
        />
        <InputField
          label="Quantity"
          name="quantity"
          register={register}
          error={errors?.quantity}
          type="number"
        />
        <TextAreaField
          label="Description"
          name="description"
          register={register}
          error={errors?.description}
          rows={8}
        />
      </div>
      <button className="bg-blue-400 text-white p-2 rounded-md w-[70%]">
        {"Update"}
      </button>
    </form>
  );
}