import { useState } from "react";

const PageContact = () => {
    const [success, setSuccess] = useState(false);

    return (
        <main className="page">
            <section className="section-container">
                <h2>Contact</h2>

                <form
                    action="https://formspree.io/f/mqezkkek"
                    method="POST"
                    className="contact-form"
                    onSubmit={() => setSuccess(true)}
                >
                    <div className="form-group">
                        <label htmlFor="name">Nom</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Votre nom"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Votre email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="subject">Sujet</label>
                        <input
                            id="subject"
                            name="subject"
                            type="text"
                            placeholder="Sujet du message"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            placeholder="Votre message"
                            required
                        />
                    </div>

                    <button type="submit" className="btn-submit">
                        Envoyer
                    </button>

                    {success && (
                        <p className="success">
                            ✅ Message envoyé avec succès !
                        </p>
                    )}
                </form>
            </section>
        </main>
    );
};

export default PageContact;
