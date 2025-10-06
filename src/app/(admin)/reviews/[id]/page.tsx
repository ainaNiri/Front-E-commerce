import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { IProduct } from "@/lib/interfaces/product";
import { IReview } from "@/lib/interfaces/review";
import Image from 'next/image';

interface ReviewDetailPageProps {
  params: {
    id: string;
  };
}

export default async function ReviewDetailPage({params}: ReviewDetailPageProps) {
  const { id } = await params;

  const productRes = await fetch(`http://127.0.0.1:3000/products/admin/${id}`);
  const product = await productRes.json() as IProduct;

  const reviewRes = await fetch(`http://127.0.0.1:3000/review/product/${id}`);
  const reviews = await reviewRes.json() as IReview[];

  return (
    <div className="p-8 gap-10 flex flex-col items-center w-full">
      <span className="text-lg font-bold">{product.name}</span>
      <Image alt={`product-review-image-${product.id}`} src={`http://localhost:3000/${product.imageUrl}`} width={250} height={250}/>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {
          reviews.map(item => 
            <Card key={item.id} className="bg-blue-100">
              <CardHeader>
                <CardTitle>
                 {item.user.email}
                </CardTitle>
                <CardDescription>
                  {`Rating: ${item.rating}`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="text-sm text-gray-400">{item.comment}</span>
              </CardContent>
            </Card>
          )
        }
      </div>
    </div>
  );
}