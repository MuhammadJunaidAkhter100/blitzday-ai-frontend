'use client'
import Index from "@/components/Authentication/Index"
import { isUserLoggedIn } from "@/utils/methods";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";

const Login = () => {
    const router = useRouter()
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (isUserLoggedIn()) {
            router.push("/dashboard")
        } else {
            setLoading(false);
        }
    }, [])

    return !loading && <>
        <ToastContainer />
        <Index />
    </>
}

export default Login;