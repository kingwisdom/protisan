import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { fetchMe, updateProfile } from '../services/profileService';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';

export default function ProfileEdit() {
    const { data: me, isLoading } = useQuery({ queryKey: ['me'], queryFn: fetchMe });
    const navigate = useNavigate();
    const mutation = useMutation({ mutationFn: updateProfile, onSuccess: (d) => { toast.success('Profile updated'); navigate(`/users/${d.id}`); } });

    const [form, setForm] = useState<any>({ name: me?.name || '', phone: me?.phone || '', bio: me?.bio || '', location: me?.location || '', avatar: null });

    if (isLoading) return <div>Loading...</div>;

    const onSubmit = async (e: any) => {
        e.preventDefault();
        const fd = new FormData();
        fd.append('name', form.name);
        fd.append('phone', form.phone || '');
        fd.append('bio', form.bio || '');
        fd.append('location', form.location || '');
        if (form.avatar) fd.append('avatar', form.avatar);

        mutation.mutate(fd);
    };

    return (
        <div className="container mx-auto p-6 max-w-xl">
            <h1 className="text-2xl font-semibold mb-4">Edit Profile</h1>
            <form onSubmit={onSubmit} className="space-y-3">
                <input name="name" className="input input-bordered w-full" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input name="phone" className="input input-bordered w-full" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <textarea name="bio" className="textarea textarea-bordered w-full" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
                <input name="location" className="input input-bordered w-full" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
                <input type="file" accept="image/*" onChange={(e: any) => setForm({ ...form, avatar: e.target.files[0] })} />
                <button type="submit" className="btn btn-primary" disabled={isLoading}>{isLoading ? 'Saving...' : 'Save Profile'}</button>
            </form>
        </div>
    );
}
