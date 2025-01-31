import ActionButtons from "@/components/ActionButtons";
import Table from "@/components/Table";
import { IUser } from "@/lib/interfaces/user";

const columns = [
  {
    header: "Email",
    accessor: "email",
  },
  {
    header: "Role",
    accessor: "role",
    className: "hidden md:table-cell",
  },
  {
    header: "Profile",
    accessor: "profile",
    className: "hidden lg:table-cell",
  },
  {
    header: "Actions",
    accessor: "action",
  },
];

export default async function UserPage() {
  const data = await fetch('http://127.0.0.1:3000/users');
  const users = await data.json() as IUser[];
  
  const renderRow = (item: IUser) => (
    <tr
      key={item.id}
      className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-purple-100 h-15"
    >
      <td className="pl-2">{item.email}</td>
      <td className="hidden md:table-cell">{item.role}</td>
      <td className="hidden lg:table-cell">{item.profile}</td>
      <td>
        <ActionButtons updateUrl={`/users/${item.id}`} deleteUrl="/"/>
      </td>
    </tr>
  )

  return (
    <div className="py-8 px-5">
      <Table columns={columns} data={users} renderRow={renderRow}/>
    </div>
  );
}