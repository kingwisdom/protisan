import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query"; //
import { LogIn, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { login } from "../../services/authService";
import useAuthStore from "../../store/useAuthStore";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { useState } from "react";
import { Link, useNavigate } from "react-router";

export default function Login() {
    const navigate = useNavigate();
    const { setToken, setUser }: any = useAuthStore();
    const [showPassword, setShowPassword] = useState(false);

    const { register: formRegister, handleSubmit, formState: { errors } } = useForm();

    const mutation = useMutation({
        mutationFn: login,
        onSuccess: (res) => {
            const { access_token, user } = res.data;
            setToken(access_token);
            setUser(user);
            toast.success(`Welcome back, ${user.name}!`);
            navigate("/");
        },
        onError: (err: any) => {
            console.log(err);
            toast.error(err?.response?.data?.message || "Invalid credentials");
        },
    });

    const onSubmit = (data: any) => mutation.mutate(data);

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200">
            <div className="card w-full max-w-md shadow-xl bg-base-100">
                <div className="card-body">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <LogIn size={26} className="text-primary" />
                        <h2 className="text-2xl font-bold">Welcome Back</h2>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Input
                            label="Email Address"
                            {...formRegister("email", { required: "Email is required" })}
                            placeholder="Enter your email"
                            error={errors.email?.message}
                        />

                        <div className="relative">
                            <Input
                                label="Password"
                                type={showPassword ? "text" : "password"}
                                {...formRegister("password", { required: "Password is required" })}
                                placeholder="Enter your password"
                                error={errors.password?.message}
                            />
                            <button
                                type="button"
                                className="absolute right-3 bottom-3 text-gray-500 hover:text-primary"
                                onClick={() => setShowPassword((s) => !s)}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        <Button
                            type="submit"
                            className="w-full mt-3 flex items-center justify-center gap-2"
                            disabled={mutation.isPending}
                        >
                            {mutation.isPending && (
                                <span className="loading loading-spinner loading-sm"></span>
                            )}
                            <LogIn size={18} /> Login
                        </Button>
                    </form>

                    <div className="text-center mt-4 text-sm">
                        Don’t have an account?{" "}
                        <Link to="/register" className="text-primary font-semibold">
                            Register
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
