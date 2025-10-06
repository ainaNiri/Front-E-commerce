import Image from "next/image";
import Link from "next/link";

export default function Menu() {

  const menuItems = [
    {
      label: "User Management",
      icon: "/profile.png",
      link: '/users'
    },
    {
      label: "Products",
      icon: "/assignment.png",
      link: '/products'
    },
    {
      label: "Orders",
      icon: "/calendar.png",
      link: "/orders"
    },
    {
      label: "Reviews",
      icon: "/lesson.png",
      link: "/reviews"
    },
    {
      label: "Reports",
      icon: "/attendance.png",
      link: "/reports"
    },
  ]
  return (
    <div className="flex flex-col w-[16%] max-2xl:w-[8%] 2xl:w-[16%] max-2xl:pt-12 h-screen bg-gray-900 items-start gap-5 pt-5">
      <span className="hidden 2xl:block w-full text-balance text-2xl text-center text-white mb-5">
        Ecommerce
      </span>
      {
        menuItems.map((item, index) => 
          <Link href={item.link} key={index} className="flex gap-2 items-center max-2xl:justify-center w-full h-10 2xl:px-15">
            <Image alt={item.label} src={item.icon} width={25} height={25}/> 
            <span className="hidden 2xl:block p-3 text-gray-400 rounded-2xl">
              {item.label}
            </span>
          </Link>
        )
      }
    </div>
  );
}