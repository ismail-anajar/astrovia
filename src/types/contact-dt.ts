export interface ContactFormValues {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    website?: string;
    interests: string[];
    budget: string;
    exact?: string;
    timeline?: string;
    message: string;
    /**
     * Hidden anti-spam field. People never see or fill it.
     */
    honeypot?: string;
}

export type ContactFieldErrors = Partial<
    Record<keyof ContactFormValues, string>
>;

export type ContactApiResponse =
    | { success: true; id: string }
    | {
          success: false;
          message: string;
          fieldErrors?: ContactFieldErrors;
      };
