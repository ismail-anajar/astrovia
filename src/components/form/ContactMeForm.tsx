"use client";

import { useForm, useWatch } from "react-hook-form";
import { toast } from "react-toastify";
import { ButtonArrowIcon } from "@/svg";
import BrandSpinner from "@/components/common/BrandSpinner";
import { CONTACT_BUDGETS, CONTACT_INTERESTS } from "@/data/contact-data";
import type {
    ContactApiResponse,
    ContactFormValues,
} from "@/types/contact-dt";

const ContactMeForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
        control,
        setError,
    } = useForm<ContactFormValues>({
        defaultValues: {
            interests: [],
        },
    });

    useWatch({ control, name: "interests" });

    const onSubmit = async (values: ContactFormValues) => {
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(values),
            });

            const data = (await response
                .json()
                .catch(() => null)) as ContactApiResponse | null;

            if (!response.ok || !data?.success) {
                if (data && !data.success) {
                    if (data.fieldErrors) {
                        Object.entries(data.fieldErrors).forEach(
                            ([field, message]) => {
                                setError(field as keyof ContactFormValues, {
                                    type: "server",
                                    message,
                                });
                            }
                        );
                    }

                    toast.error(data.message);
                } else {
                    toast.error(
                        "Something went wrong while sending your message. Please try again."
                    );
                }

                return;
            }

            toast.success(
                "Message sent successfully! We'll get back to you soon."
            );
            reset();
        } catch {
            toast.error(
                "Unable to send your message. Check your connection and try again."
            );
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input
                type="text"
                hidden
                tabIndex={-1}
                autoComplete="off"
                {...register("honeypot")}
            />

            <h4 className="tp-contact-me-title tp-ff-sequel-semi-bold mb-25">
                Connect with Me...
            </h4>

            {/* Name */}
            <div className="mb-15">
                <input
                    type="text"
                    className="tp-input"
                    placeholder="Name"
                    autoComplete="name"
                    maxLength={100}
                    {...register("name", { required: "Name is required" })}
                />
                {errors.name && (
                    <span className="form-error">{errors.name.message}</span>
                )}
            </div>

            {/* Email */}
            <div className="mb-15">
                <input
                    type="email"
                    className="tp-input"
                    placeholder="Your Email"
                    autoComplete="email"
                    maxLength={254}
                    {...register("email", {
                        required: "Email is required",
                        pattern: {
                            value: /^\S+@\S+$/i,
                            message: "Invalid email address",
                        },
                    })}
                />
                {errors.email && (
                    <span className="form-error">{errors.email.message}</span>
                )}
            </div>
            <div className="mb-15">
                <input
                    type="tel"
                    className="tp-input"
                    placeholder="Phone Number (optional)"
                    autoComplete="tel"
                    maxLength={40}
                    {...register("phone")}
                />
                {errors.phone && (
                    <span className="form-error">{errors.phone.message}</span>
                )}
            </div>
            <div className="mb-15">
                <input
                    type="text"
                    className="tp-input"
                    placeholder="Company Name"
                    autoComplete="organization"
                    maxLength={120}
                    {...register("company")}
                />
            </div>
            <div className="mb-45">
                <input
                    type="text"
                    className="tp-input"
                    placeholder="Company Website"
                    autoComplete="url"
                    maxLength={300}
                    {...register("website")}
                />
            </div>
            <h4 className="tp-contact-me-title tp-ff-sequel-semi-bold mb-25">
                {`I'm`} Interested in...
            </h4>

            {/* Interests */}
            <div className="mb-45">
                <div className="tp-contact-me-category mr-180">
                    {CONTACT_INTERESTS.map((item) => (
                        <label key={item}>
                            <input
                                type="checkbox"
                                value={item}
                                {...register("interests", {
                                    validate: (v) =>
                                        v.length > 0 ||
                                        "Select at least one interest",
                                })}
                            />
                            <span>{item}</span>
                        </label>
                    ))}
                </div>
                {errors.interests && (
                    <span className="form-error">
                        {errors.interests.message}
                    </span>
                )}
            </div>
            <h4 className="tp-contact-me-title tp-ff-sequel-semi-bold mb-25">
                MY Budget Is :
            </h4>

            {/* Budget */}
            <div className="mb-50">
                <div className="tp-contact-me-category tp-contact-me-budget">
                    {CONTACT_BUDGETS.map((item) => (
                        <label key={item}>
                            <input
                                type="radio"
                                value={item}
                                {...register("budget", {
                                    required: "Please select a budget",
                                })}
                            />
                            <span>{item}</span>
                        </label>
                    ))}
                </div>
                {errors.budget && (
                    <span className="form-error">{errors.budget.message}</span>
                )}
            </div>

            <input
                type="text"
                className="tp-input mb-15"
                placeholder="Do you have an exact budget?"
                maxLength={100}
                {...register("exact")}
            />

            <input
                type="text"
                className="tp-input mb-15"
                placeholder="What is your timeline ?"
                maxLength={100}
                {...register("timeline")}
            />

            {/* Message */}
            <div className="mb-30">
                <textarea
                    className="tp-input tp-textarea"
                    placeholder="Message"
                    maxLength={5000}
                    {...register("message", {
                        required: "Message is required",
                        minLength: {
                            value: 10,
                            message: "Message must be at least 10 characters",
                        },
                    })}
                />
                {errors.message && (
                    <span className="form-error">
                        {errors.message.message}
                    </span>
                )}
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="tp-btn tp-btn-red tp-btn-xl tp-ff-inter d-inline-block"
            >
                <span>
                    <span className="text-1">
                        {isSubmitting ? "Sending..." : "Submit Message"}
                    </span>
                    <span className="text-2">
                        {isSubmitting ? "Sending..." : "Submit Message"}
                    </span>
                </span>
                {isSubmitting ? (
                    <BrandSpinner size={16} className="ast-spinner--light" />
                ) : (
                    <i>
                        <ButtonArrowIcon />
                        <ButtonArrowIcon />
                    </i>
                )}
            </button>
        </form>
    );
};

export default ContactMeForm;
