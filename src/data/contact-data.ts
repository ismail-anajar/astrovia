import servicesData from "@/data/service-data";

export const CONTACT_INTERESTS = servicesData.map((service) => service.title);

export const CONTACT_BUDGETS = ["<2k", "2-5k", "5-10k", "10-15k", "15-20k"] as const;
