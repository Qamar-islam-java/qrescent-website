import React, { useState } from 'react';
import { useForm, ValidationError } from "@formspree/react";

export default function ContactForm() {
    const [state, handleSubmit] = useForm("xvkrllga");

    if (state.succeeded) {
        return (
            <p role="status" className="form-note">
                Thank you for contacting Qrescent Software Solutions!
                Your message has been submitted successfully.
            </p>
        );
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Name
                <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    required
                />
            </label>

            <label>
                Email
                <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                />
            </label>

            <ValidationError
                field="email"
                errors={state.errors}
            />

            <label>
                Phone Number (optional)
                <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="Your phone number"
                />
            </label>

            <ValidationError
                field="phone"
                errors={state.errors}
            />

            <label>
                WhatsApp Number (optional)
                <input
                    type="tel"
                    name="whatsapp"
                    placeholder="Your WhatsApp number"
                />
            </label>

            <ValidationError
                field="whatsapp"
                errors={state.errors}
            />

            <label>
                Subject
                <select name="subject" defaultValue="" required>
                    <option value="" disabled>Select a subject</option>
                    <option>General Inquiry</option>
                    <option>Product Information</option>
                    <option>Pricing &amp; Subscription</option>
                    <option>Technical Support</option>
                    <option>Request a Demo</option>
                    <option>Partnership</option>
                    <option>Other</option>
                </select>
            </label>

            <ValidationError
                field="subject"
                errors={state.errors}
            />

            <label>
                Message
                <textarea
                    name="message"
                    rows="4"
                    placeholder="Tell us about your project"
                    required
                />
            </label>

            <ValidationError
                field="message"
                errors={state.errors}
            />

            <ValidationError errors={state.errors} />

            <button
                className="btn gold"
                type="submit"
                disabled={state.submitting}
            >
                {state.submitting ? "Sending..." : "Send Message →"}
            </button>
        </form>
    );
}