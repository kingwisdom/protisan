import SellForm from "../../components/forms/SellForm";

export default function Sell() {
    return (
        <div className="min-h-screen p-6">
            <h1 className="text-2xl font-bold text-center mb-6">
                Create a New Listing
            </h1>
            <SellForm />
        </div>
    );
}
