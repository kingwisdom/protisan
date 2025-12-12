import Container from "../components/layouts/Container";
import Card from "../components/ui/Card";

export default function Landing() {
    const listings = [
        { id: 1, title: "iPhone 14 Pro", price: "850000", image: "/images/iphone.jpg", description: "Slightly used, perfect condition" },
        { id: 2, title: "Toyota Corolla 2012", price: "3200000", image: "/images/car.jpg", description: "Neatly used with valid papers" },
    ];


    return (
        <Container>
            <h1 className="text-3xl font-bold mb-6">Explore Marketplace</h1>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {listings.map((item) => (
                    <Card key={item.id} {...item} />
                ))}
            </div>
        </Container>
    );
}