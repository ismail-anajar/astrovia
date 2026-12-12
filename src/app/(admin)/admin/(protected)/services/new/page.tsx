import Link from "next/link";

import ServiceForm from "@/components/admin/ServiceForm";

export const metadata = { title: "New Service" };

export default function NewServicePage() {
  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>New service</h1>
          <p>Upload an image and publish it to the site.</p>
        </div>
        <Link href="/admin/services" className="admin-btn-secondary">
          Back to services
        </Link>
      </div>
      <div className="admin-card">
        <ServiceForm />
      </div>
    </>
  );
}
