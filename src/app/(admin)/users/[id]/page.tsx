'use client'

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import InputField from "@/components/InputField";
import { useParams, useRouter } from 'next/navigation'
import { IUser } from "@/lib/interfaces/user";
import { useEffect } from "react";

const schema = z.object({
  email: z.string().email({ message: "Invalid email address!" }),
  role: z
    .string()
    .min(3, ({ message: "Role must be at least 3 characters long!" })),
  profile: z
    .string()
    .min(3, ({ message: "Profile must be at least 3 characters long!" })),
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
      const res = await fetch(`http://127.0.0.1:3000/users/admin/${id}`);
      const data = (await res.json()) as IUser;
      setValue("email", data.email);
      setValue("role", data.role);
      setValue("profile", data.profile);
    }
    fetchUserById()
  }, []);

  const onUpdate = handleSubmit(async (data) => {
    await fetch(`http://127.0.0.1:3000/users/admin/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    router.push('/users');

  });
  
  return (
    <form className="flex flex-col border-1 border-gray-100, rounded-md p-8 gap-10 items-center w-[80%] self-center mt-15" onSubmit={onUpdate}>
      <div className="flex max-xl:flex-col items-center gap-10 w-full justify-evenly">
        <InputField
          label="Email"
          name="email"
          register={register}
          error={errors?.email}
        />
        <InputField
          label="Role"
          name="role"
          register={register}
          error={errors?.role}
        />
      </div>
      <div className="flex max-xl:flex-col items-center gap-10 w-full justify-evenly">
        <InputField
          label="Profile"
          name="profile"
          register={register}
          error={errors?.profile}
        />
      </div>
      <button className="bg-blue-400 text-white p-2 rounded-md w-[70%]">
        {"Update"}
      </button>
    </form>
  );
}