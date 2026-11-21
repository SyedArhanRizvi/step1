import React from "react";
import S1 from "./sections/S1";
import S2 from "./sections/S2";
import S3 from "./sections/S3";
import S4 from "./sections/S4";
import S5 from "./sections/S5";
import S9 from "./sections/S9";
import S6 from "../services/website-development/sections/S6";
import S7 from "./sections/S7";
import S8 from "./sections/S8";
import CampaignServices from "./sections/CampaignServices";

function DigitalMarketingPage() {
  const DIGITAL_MARKETING_FAQS = [
    {
      id: 1,
      question:
        "What digital marketing services does Marketing Potter provide?",
      answer:
        "Marketing Potter provides digital marketing services designed to improve online visibility, attract relevant audiences, and create business opportunities. Our services include Search Engine Optimization (SEO), Google Ads, Meta Ads, social media marketing, performance marketing, lead generation, and conversion-focused website development. We bring these capabilities together through a strategy based on your business objectives, target audience, industry, and available marketing budget.",
    },
    {
      id: 2,
      question:
        "How do I choose the right digital marketing agency for my business?",
      answer:
        "Choosing a digital marketing agency starts with understanding your business goals and identifying the marketing activities needed to achieve them. Look for an agency that can explain its strategy, define the services and deliverables included, discuss tracking and reporting, and communicate how performance will be evaluated. Marketing Potter combines SEO, paid advertising, social media marketing, website development, and lead generation to help businesses build a coordinated digital growth strategy rather than treating each marketing channel as an isolated activity.",
    },
    {
      id: 3,
      question:
        "Which digital marketing strategy is best for my business: SEO, Google Ads, or Meta Ads?",
      answer:
        "The right digital marketing strategy depends on your audience, products or services, competition, budget, and business objectives. SEO helps improve organic visibility when people search for relevant information, products, or services. Google Ads can reach people actively searching for specific solutions, while Meta Ads can introduce your brand to relevant audiences across Facebook and Instagram. Marketing Potter evaluates your requirements and can recommend an individual channel or a combination of organic and paid marketing based on your goals.",
    },
    {
      id: 4,
      question:
        "How can digital marketing help my business generate qualified leads?",
      answer:
        "Digital marketing supports lead generation by connecting your business with people who are more likely to need your products or services. SEO attracts relevant organic search traffic, Google Ads targets search demand, and Meta Ads can reach audiences based on campaign objectives and targeting options. Conversion-focused landing pages, clear calls to action, enquiry forms, and conversion tracking help turn relevant visits into measurable enquiries. Marketing Potter plans these activities around your target customers and the actions that matter to your business, while lead quality also depends on your offer, audience, and follow-up process.",
    },
    {
      id: 5,
      question:
        "How long does SEO take to show results for a business website?",
      answer:
        "SEO is a long-term process, and the time required to see meaningful improvements depends on your website's current condition, industry competition, keyword difficulty, content quality, technical issues, and existing search visibility. Marketing Potter approaches SEO through keyword research, search intent analysis, technical SEO, on-page optimisation, content improvements, and relevant off-page activities. Organic visibility develops over time, so we focus on measurable progress and ongoing improvements rather than promising guaranteed rankings or a fixed position on Google.",
    },
    {
      id: 6,
      question: "What is the difference between Google Ads and Meta Ads?",
      answer:
        "Google Ads primarily helps businesses reach people through search queries, shopping results, video placements, display advertising, and other Google advertising formats. Meta Ads allows businesses to advertise across Facebook and Instagram using audience targeting, creative campaigns, lead forms, and conversion objectives. Google Ads can capture existing search demand, while Meta Ads can help build awareness, generate interest, and encourage action among relevant audiences. Marketing Potter can manage both platforms according to your business objectives and campaign requirements.",
    },
    {
      id: 7,
      question:
        "Can you manage both Google Ads and Meta Ads campaigns together?",
      answer:
        "Yes. Marketing Potter can plan and manage Google Ads and Meta Ads as part of a coordinated performance marketing strategy. Google Search campaigns can target relevant search demand, while Facebook and Instagram campaigns can support brand discovery, lead generation, product promotion, and retargeting. We consider campaign objectives, audience overlap, advertising budgets, creative requirements, landing pages, and conversion tracking when planning the channels. This helps evaluate how different campaigns contribute to your overall marketing objectives.",
    },
    {
      id: 8,
      question: "What is included in your social media marketing services?",
      answer:
        "Social media marketing focuses on building your brand's presence and connecting with relevant audiences across social platforms. Depending on the agreed scope, it can include social media strategy, audience research, content planning, creative content, post and campaign coordination, and engagement-focused activities. At Marketing Potter, social media marketing works alongside SEO and performance marketing to support brand awareness, customer engagement, and business growth. Organic social media management and paid advertising are different activities and can be planned separately.",
    },
    {
      id: 9,
      question: "Do you provide Google Ads and Meta Ads conversion tracking?",
      answer:
        "Conversion tracking can be included in your campaign setup and optimisation scope. Depending on your website and marketing requirements, this may involve Google Analytics 4 (GA4), Google Tag Manager, Google Ads conversion tracking, Meta Pixel, and relevant conversion events. These tools help measure actions such as form submissions, phone enquiries, purchases, and other important interactions. We also consider tracking accuracy and the available data before using campaign performance to make optimisation decisions.",
    },
    {
      id: 10,
      question:
        "How do you measure digital marketing performance and report results?",
      answer:
        "Digital marketing performance should be evaluated against your actual business goals rather than impressions and clicks alone. Depending on your strategy, we can review organic traffic, search visibility, keyword performance, advertising spend, enquiries, qualified leads, conversion rates, and other relevant campaign metrics. Tools such as Google Analytics 4, Google Search Console, Google Ads reporting, and Meta Ads reporting help provide performance insights. Marketing Potter uses campaign analysis and reporting to identify what is working, where improvements are needed, and what actions should be considered next.",
    },
    {
      id: 11,
      question:
        "Do I need a landing page or a professional website to run digital marketing campaigns?",
      answer:
        "A suitable website or landing page is important because it gives potential customers a place to understand your offer and take the next step. Advertising can bring relevant visitors, but a confusing page, slow experience, unclear messaging, or difficult enquiry process can reduce conversion opportunities. Marketing Potter develops conversion-focused websites and landing pages with mobile-friendly layouts, clear service information, relevant calls to action, and SEO-friendly structure. We can also review your existing website to identify improvements that support your SEO and advertising campaigns.",
    },
    {
      id: 12,
      question: "How much does digital marketing cost for a small business?",
      answer:
        "The cost of digital marketing depends on the services required, industry competition, campaign objectives, website condition, content requirements, and the amount of ongoing work involved. SEO, social media marketing, and paid advertising have different resource and management requirements. For paid campaigns, advertising spend is separate from agency management fees unless a proposal explicitly states otherwise. Marketing Potter reviews your business goals, target market, and available budget before recommending a suitable strategy and defining the associated services and deliverables.",
    },
    {
      id: 13,
      question:
        "Does Marketing Potter provide digital marketing for startups, D2C brands, and B2B companies?",
      answer:
        "Yes. Marketing Potter works with businesses at different stages, including startups, direct-to-consumer (D2C) brands, B2B companies, and established businesses. The strategy depends on how your customers discover, evaluate, and purchase your products or services. A D2C brand may benefit from a combination of Meta Ads, Google Shopping, conversion optimisation, and SEO, while a B2B business may prioritise search visibility, lead generation, relevant landing pages, and performance measurement. We plan marketing activities around your business model and target audience.",
    },
    {
      id: 14,
      question:
        "Can you help my local business attract customers through digital marketing in Delhi NCR?",
      answer:
        "Yes. Marketing Potter provides digital marketing services for businesses in Delhi NCR and can help local companies improve their online visibility and attract relevant enquiries. Depending on your business, this may include local SEO, location-focused service pages, Google Business Profile optimisation where applicable, Google Ads targeting relevant service areas, and conversion-focused website improvements. The strategy considers your service locations, target customers, competition, and business objectives. We also support businesses across India and brands targeting international audiences.",
    },
    {
      id: 15,
      question:
        "Can digital marketing help my business reach customers outside India?",
      answer:
        "Yes. Digital marketing can help your business reach audiences in other countries through international SEO, relevant website content, Google Ads, Meta Ads, and targeted social media strategies. Successful expansion requires more than simply increasing your advertising reach. You need to consider the target market, search behaviour, competition, language, pricing, customer expectations, and campaign budget. Marketing Potter can help plan organic and paid marketing activities around the locations and audience segments your business wants to reach.",
    },
    {
      id: 16,
      question:
        "Can I get a digital marketing audit or consultation before hiring Marketing Potter?",
      answer:
        "Yes. Marketing Potter offers a complimentary 30-minute growth consultation to help you understand potential opportunities in your existing digital presence. During the discussion, we can review your website and available campaign information, identify areas that may need improvement, and discuss opportunities to strengthen search visibility, attract relevant leads, and improve conversions. You can explore our recommendations without committing to a marketing package. The consultation includes practical initial insights rather than a guarantee of specific rankings, leads, or revenue.",
    },
  ];

  return (
    <>
      <S1></S1>
      <S2></S2>
      <S3></S3>
      <S4></S4>
      <CampaignServices />
      <S5></S5>
      <div className="pt-20 sm:pt-28 background-color2">
        <S6></S6>
      </div>
      <S8 faqs={DIGITAL_MARKETING_FAQS} para="Everything you need to know about our growth architecture, digital marketing, and conversion strategy."></S8>
      <S9></S9>
    </>
  );
}

export default DigitalMarketingPage;
