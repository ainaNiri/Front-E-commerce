import ActionButtons from "@/components/ActionButtons";
import Table from "@/components/Table";
import { IOrder } from "@/lib/interfaces/order";
import moment from "moment";
import Link from "next/link";

const columns = [
  {
    header: "Owner",
    accessor: "owner",
  },
  {
    header: "Date",
    accessor: "date",
    className: "hidden md:table-cell",
  },
  {
    header: "Total",
    accessor: "total",
    className: "hidden lg:table-cell",
  },
  {
    header: "Status",
    accessor: "status",
  },
  {
    header: "Actions",
    accessor: "action",
  },
];

export default async function UserPage() {
  const data = await fetch('http://127.0.0.1:3000/order/admin');
  const orders = await data.json() as IOrder[];
  
  const renderRow = (item: IOrder) => (
    <tr
      key={item.id}
      className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-purple-100 h-15"
    >
      <td className="pl-2">{item.user.email}</td>
      <td className="hidden md:table-cell">{moment(item.createdAt).format("DD/MM/YYYY")}</td>
      <td className="hidden lg:table-cell">{`${item.total}$`}</td>
      <td>{`${item.status}`}</td>
      <td>
        <ActionButtons updateUrl={`/orders/${item.id}`} deleteUrl="/"/>
      </td>
    </tr>
  )

  return (
    <div className="py-8 px-5">
      <Table columns={columns} data={orders} renderRow={renderRow}/>
    </div>
  );
}