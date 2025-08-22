'use client'
import withAuth from "@/components/AuthHoc";
import TrackerDetails from "@/components/TrackerDetails/page";

const Tracker = ({ params }: any) => {
    const { id } = params;

    return <TrackerDetails id={id} />
}

export default withAuth(Tracker);