'use client'

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import InputField from "@/components/InputField";
import { useParams, useRouter } from 'next/navigation'
import { ChangeEvent, useEffect, useState } from "react";
import { IProduct } from "@/lib/interfaces/product";
import TextAreaField from "@/components/TextAreaField";
import Image from "next/image";

const MAX_FILE_SIZE = 1024 * 1024 * 5;
const ACCEPTED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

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
    .nonnegative({ message: "Quantity cannot be negative"} ),
  imageFile: z.union([
    z.string(),
    z.any().refine((file) => {
      return file?.[0]?.size <= MAX_FILE_SIZE;
    }, { message: `Max image size is 5MB.` })
    .refine(
      (file) => ACCEPTED_IMAGE_MIME_TYPES.includes(file?.[0].type),
      { message: "Only .jpg, .jpeg, .png and .webp formats are supported." }
    ),
  ]).optional()
});

type Inputs = z.infer<typeof schema>;

export default function UserIdPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter();
  const [imageUrl, setImageUrl] = useState("");
  const [previewImage, setPreviewImage] = useState("");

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
      setValue("imageFile", data.imageUrl);
      setImageUrl(data.imageUrl);
    }
    fetchUserById()
  }, []);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    if(event.target.files) {
      const file = event.target?.files[0];
      if (file) {
        setPreviewImage(URL.createObjectURL(file));
      }
    }
  };

  const onUpdate = handleSubmit(async (data) => {
    const formData = new FormData();
    console.log(data);
    for (const [key, value] of Object.entries(data)) {
      if(key == "imageFile" && typeof(value) !== "string") {
        formData.append("file", data.imageFile[0]);
      } else {
        formData.append(key, value.toString());
      }
      
    };
    await fetch(`http://127.0.0.1:3000/products/admin/${id}`, {
      method: "POST",
      body: formData,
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
      </div>
      <TextAreaField
        label="Description"
        name="description"
        register={register}
        error={errors?.description}
        rows={8}
      />
      <div className="flex flex-col w-full items-center justify-center gap-5">
        {
          previewImage && 
          <Image alt="product-image" src={previewImage} width={500} height={10}/>
        }
        {
          !previewImage && imageUrl &&
          <Image alt="product-image" src={`http://localhost:3000/${imageUrl}`} width={500} height={10}/>
        }
        <input
          type="file"
          placeholder="Choose an image"
          {...register("imageFile")}
          className={`ring-[1.5px] ring-gray-300 p-2 rounded-md text-sm w-[40%]`}
          onChange={handleImageChange}
        />
        {errors?.imageFile?.message && (
          <p className="text-xs text-red-400">{errors?.imageFile.message.toString()}</p>
        )}
      </div>
      <button className="bg-blue-400 text-white p-2 rounded-md w-[70%]">
        {"Update"}
      </button>
    </form>
  );
}