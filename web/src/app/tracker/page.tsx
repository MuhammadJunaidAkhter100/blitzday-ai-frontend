'use client'
import withAuth from "@/components/AuthHoc";
import TagsTable from "@/components/Tracker";

const Tracker = () => {
    return <TagsTable />
}

export default withAuth(Tracker);