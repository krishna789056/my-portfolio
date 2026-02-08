import { portfolio } from "../data/portfolio";

export default function Contact() {
  const { contact } = portfolio;

  return (
    <section id="contact" className="mx-auto max-w-5xl px-4 py-16">
      <p className="text-white/60 mb-2">Contact</p>
      <h2 className="text-3xl font-semibold">Let’s talk</h2>
      <p className="mt-3 text-white/70 max-w-2xl">
        If you want to discuss a full-stack role, a project, or a collaboration, send a message.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left: contact links */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h3 className="text-lg font-semibold">Reach me</h3>

          <div className="mt-4 space-y-3 text-white/80">
            <div>
              <div className="text-white/50 text-sm">Email</div>
              <a className="hover:text-white" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </div>

            <div>
              <div className="text-white/50 text-sm">LinkedIn</div>
              <a className="hover:text-white" href={contact.linkedin} target="_blank" rel="noreferrer">
                {contact.linkedin}
              </a>
            </div>
          </div>
        </div>

        {/* Right: Netlify form */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h3 className="text-lg font-semibold">Send a message</h3>

          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            className="mt-4 space-y-4"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden">
              <label>
                Don’t fill this: <input name="bot-field" />
              </label>
            </p>

            <div>
              <label className="text-sm text-white/70">Name</label>
              <input
                name="name"
                required
                className="mt-1 w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 outline-none focus:border-white/30"
              />
            </div>

            <div>
              <label className="text-sm text-white/70">Email</label>
              <input
                name="email"
                type="email"
                required
                className="mt-1 w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 outline-none focus:border-white/30"
              />
            </div>

            <div>
              <label className="text-sm text-white/70">Message</label>
              <textarea
                name="message"
                rows="5"
                required
                className="mt-1 w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 outline-none focus:border-white/30"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-white text-black font-medium py-2 hover:opacity-90"
            >
              Submit
            </button>
          </form>

          <p className="mt-3 text-xs text-white/50">
            This form will start working after you deploy to Netlify.
          </p>
        </div>
      </div>
    </section>
  );
}
