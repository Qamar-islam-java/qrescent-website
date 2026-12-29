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