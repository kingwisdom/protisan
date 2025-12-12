import { Heart, ShoppingCart } from "lucide-react";
export default function Card({ title, price, image, description }: any) {
    return (
        <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-all">
            <figure><img src={image} alt={title} className="h-48 w-full object-cover" /></figure>
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <p className="text-sm text-gray-500 line-clamp-2">{description}</p>
                <div className="flex items-center justify-between mt-2">
                    <span className="text-lg font-bold text-primary">₦{price}</span>
                    <div className="flex gap-2">
                        <button className="btn btn-sm btn-ghost"><Heart size={18} /></button>
                        <button className="btn btn-sm btn-primary text-white"><ShoppingCart size={18} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
}