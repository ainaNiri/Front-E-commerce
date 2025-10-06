import ActionButtons from "@/components/ActionButtons";
import Table from "@/components/Table";
import { IProduct } from "@/lib/interfaces/product";

const columns = [
  {
    header: "Product",
    accessor: "product",
  },
  {
    header: "Actions",
    accessor: "action",
  },
];

export default async function ReviewsPage() {

  const data = await fetch('http://127.0.0.1:3000/products');
  const products = await data.json() as IProduct[];

  const renderRow = (item: IProduct) => (
     <tr
      key={item.id}
      className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-purple-100 h-15"
    >
      <td className="pl-2">{item.name}</td>
      <td>
        <ActionButtons updateUrl={`/reviews/${item.id}`} iconUpdate="/view.png" deleteUrl="/"/>
      </td>
    </tr>
  );

  return (
    <div className="py-8 px-5">
      <Table columns={columns} data={products} renderRow={renderRow} />
    </div>
  );
}