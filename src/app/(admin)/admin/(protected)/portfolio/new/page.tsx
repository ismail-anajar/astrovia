import Link from "next/link";

import PortfolioForm from "@/components/admin/PortfolioForm";

export const metadata = { title: "New Project" };

export default function NewPortfolioProjectPage() {
  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>New project</h1>
          <p>Set a home order, grid order, or both to place the project.</p>
        </div>
        <Link href="/admin/portfolio" className="admin-btn-secondary">
          Back to portfolio
        </Link>
      </div>
      <div className="admin-card">
        <PortfolioForm />
      </div>
    </>
  );
}
