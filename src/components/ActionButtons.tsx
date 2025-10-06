import Link from "next/link";
import Image from "next/image";

interface ActionButtonProps {
  updateUrl: string;
  iconUpdate?: string;
  deleteUrl: string;
}

const ActionButtons = ({
  updateUrl,
  iconUpdate,
  deleteUrl
}: ActionButtonProps) => {
  return (
    <div className="flex flex-row gap-3">
      <Link href={updateUrl} className="rounded-2xl p-2 bg-blue-300">
        <Image src={iconUpdate ?? "/update.png"} alt="update" width={15} height={15}/>
      </Link>
      <Link href={deleteUrl} className="rounded-2xl p-2 bg-red-200">
        <Image src="/delete.png" alt="delete" width={15} height={15}/>
      </Link>
    </div>
  );
}

export default ActionButtons;