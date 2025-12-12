import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { UserPlus, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { register as registerUser } from "../../services/authService";
import useAuthStore from "../../store/useAuthStore";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { useState } from "react";
import { Link, useNavigate } from "react-router";

export default function Register() {
    const navigate = useNavigate();
    const { setToken, setUser }: any = useAuthStore();
    const [showPassword, setShowPassword] = useState(false);

    const { register, handleSubmit, watch, formState: { errors } } = useForm();

    const mutation = useMutation({
        mutationFn: registerUser,
        onSuccess: (res) => {
            const { access_token, user } = res.data;
            setToken(access_token);
            setUser(user);
            toast.success(`Account created! Welcome, ${user.name}`);
            navigate("/dashboard");
        },
        onError: (err: any) => {
            toast.error(err.response?.data?.message || "Registration failed");
        },
    });

    const onSubmit = (data: any) => mutation.mutate(data);

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200">
            <div className="card w-full max-w-md shadow-xl bg-base-100">
                <div className="card-body">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <UserPlus size={26} className="text-primary" />
                        <h2 className="text-2xl font-bold">Create an Account</h2>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Input
                            label="Full Name"
                            {...register("name", { required: "Name is required" })}
                            placeholder="Enter your name"
                            error={errors.name?.message}
                        />

                        <Input
                            label="Email Address"
                            type="email"
                            {...register("email", { required: "Email is required" })}
                            placeholder="Enter your email"
                            error={errors.email?.message}
                        />

                        <div className="relative">
                            <Input
                                label="Password"
                                type={showPassword ? "text" : "password"}
                                {...register("password", { required: "Password is required" })}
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

                        <Input
                            label="Confirm Password"
                            type={showPassword ? "text" : "password"}
                            {...register("password_confirmation", {
                                validate: (val) =>
                                    val === watch("password") || "Passwords do not match",
                            })}
                            placeholder="Confirm your password"
                            error={errors.password_confirmation?.message}
                        />

                        <Button
                            type="submit"
                            className="w-full mt-3 flex items-center justify-center gap-2"
                            disabled={mutation.isPending}
                        >
                            {mutation.isPending && (
                                <span className="loading loading-spinner loading-sm"></span>
                            )}
                            <UserPlus size={18} /> Register
                        </Button>
                    </form>

                    <div className="text-center mt-4 text-sm">
                        Already have an account?{" "}
                        <Link to="/login" className="text-primary font-semibold">
                            Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
