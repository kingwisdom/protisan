import { Store, User } from "lucide-react";
import { Link } from "react-router";
import useAuthStore from "../../store/useAuthStore";


export default function Navbar() {
    const { user, logout }: any = useAuthStore();

    return (
        <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50">
            <div className="flex-1">
                <Link to="/" className="btn btn-ghost text-xl font-bold gap-2">
                    <Store size={22} /> TradeHub
                </Link>
            </div>
            <div className="flex-none gap-2">
                {user ? (
                    <>
                        <Link to="/dashboard" className="btn btn-ghost">Dashboard</Link>
                        <button onClick={logout} className="btn btn-error text-white">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn btn-ghost">Login</Link>
                        <Link to="/register" className="btn btn-primary text-white">Register</Link>
                    </>
                )}
                <div className="avatar placeholder">
                    <div className="bg-neutral text-neutral-content rounded-full w-10">
                        <User size={20} />
                    </div>
                </div>
            </div>
        </div>
    );
}