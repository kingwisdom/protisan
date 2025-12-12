import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { Select } from "../ui/Select";


interface FilterState {
    keyword?: string;
    category?: string;
    location?: string;
    min_price?: string;
    max_price?: string;
    sort?: string;
}

interface Props {
    onFilter: (filters: FilterState) => void;
}

export default function FilterBar({ onFilter }: Props) {
    const [filters, setFilters] = useState<FilterState>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    return (
        <div className="bg-base-100 p-4 rounded-xl shadow-sm flex flex-wrap gap-3 items-end">
            <Input placeholder="Search..." name="keyword" onChange={handleChange} />
            <Select name="category" onChange={handleChange}>
                <option value="">All Categories</option>
                <option value="Vehicles">Vehicles</option>
                <option value="Property">Property</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
            </Select>
            <Input placeholder="Location" name="location" onChange={handleChange} />
            <Input placeholder="Min Price" name="min_price" type="number" onChange={handleChange} />
            <Input placeholder="Max Price" name="max_price" type="number" onChange={handleChange} />
            <Select name="sort" onChange={handleChange}>
                <option value="">Latest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
            </Select>
            <Button onClick={() => onFilter(filters)}>Search</Button>
        </div>
    );
}
