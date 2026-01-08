import { ContactFormClient } from "./ContactFormClient";

export function Contact() {
    return (
        <section id="contact" className="py-24 container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16">
                <div>
                    <span className="text-indigo-400 font-mono text-xs mb-2 tracking-widest uppercase block">Get in Touch</span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's build something <br />extraordinary.</h2>
                    <p className="text-muted-foreground text-lg mb-8">
                        Have a project in mind? I'm currently available for freelance work and consulting. Send me a message and let's discuss how we can work together.
                    </p>

                    <div className="space-y-4 text-muted-foreground">
                        <p>Berlin, Germany (Remote Worldwide)</p>
                        <p>
                            <a href="mailto:contact@karimlazaar.com" className="hover:text-primary transition-colors">
                                contact@karimlazaar.com
                            </a>
                        </p>
                    </div>
                </div>

                <div className="bg-zinc-900/30 p-8 rounded-2xl border border-white/5 shadow-2xl backdrop-blur-sm">
                    <ContactFormClient />
                </div>
            </div>
        </section>
    );
}
