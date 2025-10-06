import ActionButtons from "@/components/ActionButtons";
import Table from "@/components/Table";
import { IProduct } from "@/lib/interfaces/product";
import Link from "next/link";

const columns = [
  {
    header: "Name",
    accessor: "name",
  },
  {
    header: "Description",
    accessor: "description",
    className: "hidden md:table-cell",
  },
  {
    header: "Quantity",
    accessor: "quantity",
    className: "hidden lg:table-cell",
  },
  {
    header: "Price",
    accessor: "price",
    className: "hidden lg:table-cell",
  },
  {
    header: "Actions",
    accessor: "action",
  },
];

export default async function UserPage() {
  const data = await fetch('http://127.0.0.1:3000/products');
  const products = await data.json() as IProduct[];
  
  const renderRow = (item: IProduct) => (
    <tr
      key={item.id}
      className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-purple-100 h-15"
    >
      <td className="pl-2">{item.name}</td>
      <td className="hidden md:table-cell">{item.description}</td>
      <td className="hidden lg:table-cell">{item.quantity}</td>
      <td className="hidden lg:table-cell">{`${item.price}$`}</td>
      <td>
        <ActionButtons updateUrl={`/products/${item.id}`} deleteUrl="/"/>
      </td>
    </tr>
  )

  return (
    <div className="py-8 px-5">
      <Table columns={columns} data={products} renderRow={renderRow}/>
      <Link
        href="/products/add" 
        className="mt-10 px-12 py-3 flex justify-self-end rounded-md font-medium text-white bg-blue-500 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
      >
        Add
      </Link>
    </div>
  );
}