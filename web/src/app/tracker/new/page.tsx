'use client'
import withAuth from "@/components/AuthHoc";
import DefineTracker from "@/components/DefineTracker";

const Tracker = () => {
    return <DefineTracker />
}

export default withAuth(Tracker);