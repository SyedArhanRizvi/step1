const FEATURES = [
  ["Personal Attention, Specialist Support", "Your project is led personally from start to finish, while SEO experts, Google Ads and Meta Ads specialists, designers and developers join as specialists when your project needs them."],
  ["Built for Enquiries, Not Vanity Metrics", "Every SEO and advertising plan starts with the enquiries your business needs - calls, WhatsApp chats and form submissions - then works backwards to keywords, ads and landing pages."],
  ["Transparent Reporting", "Clear reports on ad spend, search visibility and enquiries received, in plain language. No inflated numbers, no guaranteed-ranking promises no agency can honestly make."],
  ["Local SEO for Delhi NCR", "Based in Greater Noida, we understand how customers search in Noida, Greater Noida, Ghaziabad and Delhi - and we optimise your Google Business Profile, local keywords and landing pages for those searches."],
];

export default function S5() {
  return (
    <section className="w-full bg-[#011120] py-16 text-white lg:py-24">
      <div className="mx-auto grid w-full mp-container gap-10 lg:grid-cols-[0.8fr_1.2fr] xl:gap-20">
        <h2 className="self-start lg:sticky lg:top-28">Why Businesses in Greater Noida, Noida &amp; Delhi NCR Choose <em className="serif-accent theme-gradient-text">Marketing Potter</em></h2>
        <div>
          {FEATURES.map(([title, text]) => (
            <div key={title} className="reveal border-t border-white/15 py-7">
              <h3>{title}</h3>
              <p className="mt-3 text-white/70">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}