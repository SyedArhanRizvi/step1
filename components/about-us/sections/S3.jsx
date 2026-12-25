const METRICS = [
  ["1:1", "Personal Attention", "You work directly with the person leading your project, with specialists brought in when your project needs them."],
  ["Calls", "Enquiry Focus", "SEO, Meta Ads and Google Ads planned around calls, WhatsApp chats and genuine enquiries - not vanity traffic."],
  ["Clear", "Honest Reporting", "Plain-language updates on spend, enquiries and next steps, without inflated numbers or jargon."],
];

export default function S3() {
  return (
    <section className="w-full bg-[#F7F9F2] py-16 text-center text-[#011120] lg:py-24">
      <div className="mx-auto w-full mp-container">
        <div className="reveal mx-auto max-w-3xl">
          <h2>SEO, Google Ads and Meta Ads that bring <em className="serif-accent theme-gradient-text">customers to your door.</em></h2>
          <p className="mt-5 text-[#495464]">As an SEO agency and paid media partner for businesses in Greater Noida, Noida and Delhi NCR, we combine local search optimisation, Google Ads and Meta Ads with landing pages and WhatsApp follow-up - so every rupee of ad spend is tracked against calls and enquiries, never just impressions.</p>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {METRICS.map(([value, label, text]) => (
            <div key={label} className="reveal border-t border-[#011120]/15 pt-6">
              <span className="serif-accent theme-gradient-text text-6xl xl:text-7xl">{value}</span>
              <h3 className="mt-3">{label}</h3>
              <p className="mt-2 text-sm text-[#495464]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}