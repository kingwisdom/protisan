import { useQuery } from '@tanstack/react-query';
import { fetchUserProfile } from '../services/profileService';
import ListingCard from '../components/listings/ListingCard';
import { useParams } from 'react-router';

export default function ProfileView() {
    const { id } = useParams();
    const { data, isLoading } = useQuery({ queryKey: ['profile', id], queryFn: () => fetchUserProfile(Number(id)) });

    if (isLoading) return <div>Loading...</div>;
    const user = data;
    const listings = user?.listings || [];

    return (
        <div className="container mx-auto p-6">
            <div className="flex items-center gap-4">
                <img src={user.avatar ? `/storage/${user.avatar}` : '/avatar-placeholder.png'} className="w-24 h-24 rounded-full object-cover" />
                <div>
                    <h2 className="text-2xl font-semibold">{user.name}</h2>
                    <p className="text-sm text-gray-500">{user.location}</p>
                    <p className="mt-2">{user.bio}</p>
                </div>
            </div>

            <h3 className="mt-6 text-xl font-semibold">Listings</h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {listings.map((l: any) => <ListingCard key={l.id} listing={l} />)}
            </div>
        </div>
    );
}
