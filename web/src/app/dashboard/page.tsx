'use client'
import withAuth from "@/components/AuthHoc";
import Dashboard from "@/components/Dashboard";

const DashboardComp = () => {
    return <Dashboard />
}

export default withAuth(DashboardComp);