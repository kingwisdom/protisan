import { create } from "zustand";

const TOKEN_KEY = "mp_token";

const useAuthStore = create((set, get) => ({
    token: localStorage.getItem(TOKEN_KEY) || "",
    user: JSON.parse(localStorage.getItem("mp_user") || "null"),

    setToken: (token: string) => {
        localStorage.setItem(TOKEN_KEY, token);
        set({ token });
    },

    setUser: (user: any) => {
        localStorage.setItem("mp_user", JSON.stringify(user));
        set({ user });
    },

    logout: () => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem("mp_user");
        set({ token: null, user: null });
    },
}));

export default useAuthStore;
