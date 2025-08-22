'use client'
import withAuth from "@/components/AuthHoc";
import LiveTranscript from "@/components/LiveTranscript";

const Transcript = ({ params }: any) => {
    const { id } = params;

    return <LiveTranscript id={id} />
}

export default withAuth(Transcript);