import { notFound } from "next/navigation";
import { Metadata } from "next";

import ServiceDetailsIntro from "@/components/service/ServiceDetailsIntro";
import { getServiceById } from "@/lib/content";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const service = await getServiceById(Number.parseInt(id, 10));

    return { title: service ? service.title : "Service Details" };
}

export default async function ServiceDetails({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const serviceId = Number.parseInt(id, 10);
    const service = await getServiceById(serviceId);

    if (!service) {
        notFound();
    }

    return (
        <main>
            <ServiceDetailsIntro service={service} />
        </main>
    );
}
