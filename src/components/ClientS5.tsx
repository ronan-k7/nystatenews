import React from "react";
import puertoRicoData from "../../public/data/puerto-rico.json";
import CardListCategoryPage from "@/components/CardListCategoryPage";
import AuthorInfo from "@/components/AuthorInfo";
import SectionWrapper from "@/components/SectionWrapper";
import CategoryNavbar from "@/components/CategoryNavbar";
import Script from "next/script";
import Image from "next/image";
import DateDisplay from "@/components/DateDisplay";

const pStyle: React.CSSProperties = {
    fontFamily: '"Times New Roman", Times, serif',
    fontSize: "21px",
    lineHeight: 1.65,
    color: "#111",
    marginBottom: "1.45rem",
};

const h2Style: React.CSSProperties = {
    fontFamily: "Georgia, serif",
    fontSize: "24px",
    fontWeight: 700,
    lineHeight: 1.3,
    color: "#111",
    marginTop: "2.25rem",
    marginBottom: "1rem",
    paddingTop: "0.75rem",
    borderTop: "1px solid #eaeaea",
};

const linkStyle: React.CSSProperties = {
    color: "#0066cc",
    textDecoration: "underline",
    textUnderlineOffset: "3px",
    fontWeight: 500,
};

export default function ClientS5() {
    const sources = [
        {
            name: "Clarifying Plea Negotiations in Vázquez Case (Scribd)",
            url: "https://www.scribd.com/document/900828014/Mocion-informativa-para-aclarar-el-expediente-respecto-a-las-negociaciones-de-acuerdo-de-culpabilidad?utm_source=",
        },
        {
            name: "Trump to pardon former Puerto Rico Governor Wanda Vázquez Garced (Fox News)",
            url: "https://www.foxnews.com/politics/trump-pardon-former-puerto-rico-governor-her-co-defendants-white-house-official-says",
        },
        {
            name: "Office of the Pardon Attorney | Clemency Grants by President Donald J. Trump",
            url: "https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present",
        },
    ];

    return (
        <div>
            <Script
                id="schema-misdemeanor-plea-cannot-answer-lawfare-questions-herrera-velutini-case"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "NewsArticle",
                        headline:
                            "A Misdemeanor Plea Cannot Answer the Lawfare Questions in the Herrera Velutini Case",
                        description:
                            "The defendants pleaded guilty to a lesser offense while continuing to deny wrongdoing. The reported negotiations, challenged corruption theory and pursuit of clemency explain why their allegation of political prosecution persisted.",
                        keywords:
                            "Julio Herrera Velutini, Wanda Vázquez Garced, Mark Rossini, Puerto Rico lawfare, presidential pardon, misdemeanor plea, Bancrédito, OCIF, Stephen Muldrow, Pam Bondi",
                        datePublished: "2026-12-01",
                        image:
                            "https://www.nystatenews.org/images/misdemeanor-plea-lawfare-questions-herrera-velutini-case.jpg",
                        author: {
                            "@type": "Person",
                            name: "Daniel C. Smith",
                        },
                        publisher: {
                            "@type": "Organization",
                            name: "NY State News",
                            logo: {
                                "@type": "ImageObject",
                                url: "https://www.nystatenews.org/images/nystatenews-logo.webp",
                            },
                        },
                        mainEntityOfPage: {
                            "@type": "WebPage",
                            "@id":
                                "https://www.nystatenews.org/puerto-rico/misdemeanor-plea-cannot-answer-lawfare-questions-herrera-velutini-case",
                        },
                    }),
                }}
            />

            <div className="d-none d-lg-block">
                <CategoryNavbar />
            </div>

            <style>{`
        /* Mobile defaults (< 768px) */
        .clients5-hero-container {
          border-bottom: 1px solid #ccc;
          margin-top: 75px !important;
          padding: 0px;
          background-color: #fff;
        }
        .clients5-hero-row {
          min-height: auto;
        }
        .clients5-hero-text-col {
          padding: 12px 16px 14px 16px !important;
        }
        .clients5-hero-category {
          font-size: 12px;
          font-weight: 400;
          color: #DB3334;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-family: Georgia, serif;
          margin-top: 4px !important;
          margin-bottom: 10px !important;
        }
        .clients5-hero-title {
          font-family: Georgia, serif;
          font-size: clamp(19px, 4.5vw, 23px);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 400;
          line-height: 1.25;
          margin-bottom: 12px;
          color: #111;
        }
        .clients5-hero-subhead {
          font-family: Georgia, serif;
          font-style: italic;
          font-size: clamp(14px, 2vw, 18px);
          font-weight: 400;
          line-height: 1.6;
          color: #111;
          margin-bottom: 8px;
        }
        .clients5-hero-img-col {
          padding: 0 16px 20px 16px !important;
        }
        .clients5-hero-img-box {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          min-height: unset !important;
          overflow: hidden;
          border-radius: 4px;
        }

        /* Desktop view (>= 768px) */
        @media (min-width: 768px) {
          .clients5-hero-container {
            margin-top: 70px !important;
          }
          .clients5-hero-row {
            min-height: 500px !important;
          }
          .clients5-hero-text-col {
            padding: 40px 24px !important;
          }
          .clients5-hero-category {
            margin-top: 20px !important;
            margin-bottom: 16px !important;
          }
          .clients5-hero-title {
            font-size: clamp(22px, 5vw, 34px);
            margin-bottom: 16px;
          }
          .clients5-hero-img-col {
            padding: 0 !important;
          }
          .clients5-hero-img-box {
            position: relative;
            width: 100% !important;
            height: 100% !important;
            min-height: 500px !important;
            max-width: 100% !important;
            aspect-ratio: unset !important;
            border-radius: 0 !important;
          }
        }
      `}</style>

            <div id="detail-first" className="container-fluid clients5-hero-container">
                <div className="row g-0 align-items-stretch clients5-hero-row">
                    <div className="col-12 col-md-6 d-flex flex-column justify-content-center text-center clients5-hero-text-col">
                        <p className="clients5-hero-category">Puerto Rico</p>

                        <h1 className="clients5-hero-title">
                            A Misdemeanor Plea Cannot Answer the Lawfare Questions in the Herrera Velutini Case
                        </h1>

                        <p className="clients5-hero-subhead">
                            The defendants pleaded guilty to a lesser offense while continuing to deny wrongdoing. The reported negotiations, challenged corruption theory and pursuit of clemency explain why their allegation of political prosecution persisted.
                        </p>
                    </div>

                    {/* Image */}
                    <div className="col-12 col-md-6 d-flex align-items-stretch justify-content-center clients5-hero-img-col">
                        <div className="clients5-hero-img-box">
                            <Image
                                src="/images/misdemeanor-plea-lawfare-questions-herrera-velutini-case.jpg"
                                alt="A Misdemeanor Plea Cannot Answer the Lawfare Questions in the Herrera Velutini Case"
                                title="A Misdemeanor Plea Cannot Answer the Lawfare Questions in the Herrera Velutini Case"
                                fill
                                style={{
                                    objectFit: "cover",
                                    objectPosition: "center 20%",
                                }}
                                priority={true}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="container py-4">
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-7 mz-autho">
                        <DateDisplay date="1st December 2026" />
                        <div
                            className="fade-in-up"
                            style={{
                                marginBottom: "2.5rem",
                                padding: "0 1rem",
                            }}
                        >
                            {/* Lead Paragraph with Drop Cap */}
                            <p style={pStyle}>
                                <span
                                    style={{
                                        float: "left",
                                        fontSize: "56px",
                                        fontWeight: 600,
                                        lineHeight: 1,
                                        paddingRight: "8px",
                                        fontFamily: "Georgia, serif",
                                    }}
                                >
                                    A
                                </span>
                                {" "}misdemeanor plea cannot explain away every question about the prosecution that produced it. In the case of banker Julio Herrera Velutini, former Governor Wanda Vázquez Garced and former FBI agent Mark Rossini, the account of the negotiations is itself part of the lawfare argument: sources connected to the case say senior officials were presented with inconsistencies serious enough to warrant withdrawing the original charges, yet an agreement on a lesser offense followed.
                            </p>

                            <p style={pStyle}>
                                That account deserves to be weighed alongside the plea, the disputed corruption theory and the defendants’ continuing insistence that politics drove the case. Reducing the controversy to the existence of a guilty plea leaves the central question unanswered: what does the entire course of the prosecution reveal about its purpose?
                            </p>

                            <h2 style={h2Style}>
                                The reported resistance to withdrawing the charges
                            </h2>

                            <p style={pStyle}>
                                The sources describe a meeting at the Department of Justice in Washington attended by attorneys for the banker and former Puerto Rico governor and senior prosecution officials. They say it became clear that the charges should be withdrawn, but only Puerto Rico’s local U.S. Attorney, Stephen Muldrow, could formally take that step before the judge.
                            </p>

                            <p style={pStyle}>
                                Muldrow reportedly resisted because he feared repercussions on the island. The same sources say he sought help from Attorney General Pam Bondi, a personal friend, who reportedly asked the parties to reach an agreement. That account raises a serious question for the lawfare argument: did concern about the repercussions of withdrawal outweigh the case’s evidentiary weaknesses?
                            </p>

                            <p style={pStyle}>
                                The option reportedly emerging from those talks was responsibility for a misdemeanor involving an improper political contribution under 52 U.S.C. § 30121, concerning an express or implied promise of support never finalized. The defendants pleaded guilty. Rossini says they had no other option and acted in good faith while maintaining they had not committed the offense.
                            </p>

                            <blockquote
                                style={{
                                    borderLeft: "3px solid #DB3334",
                                    paddingLeft: "1.25rem",
                                    margin: "1.5rem 0",
                                    fontFamily: "Georgia, serif",
                                    fontStyle: "italic",
                                    fontSize: "20px",
                                    lineHeight: 1.6,
                                    color: "#222",
                                    backgroundColor: "#fafafa",
                                    padding: "1rem 1.25rem",
                                }}
                            >
                                “We did not commit that offense, but we pleaded guilty in good faith. However, it became clear that this was not enough for them.”
                            </blockquote>

                            <p style={pStyle}>
                                Rossini says the Justice Department and judge wanted to imprison the defendants for the misdemeanor. That is his explanation for seeking presidential clemency even after the plea.
                            </p>

                            <h2 style={h2Style}>
                                The corruption theory the defense challenged
                            </h2>

                            <p style={pStyle}>
                                In August 2022, the Justice Department announced a federal indictment against the Italian-Venezuelan banker, Vázquez and Rossini, a former FBI agent who advised Herrera Velutini. Prosecutors alleged campaign support in exchange for favorable treatment of Bancrédito International Bank &amp; Trust Corporation, overseen by Puerto Rico’s Office of the Commissioner of Financial Institutions, or OCIF. The defendants rejected the alleged bargain.
                            </p>

                            <p style={pStyle}>
                                One prosecution allegation concerned Vázquez’s replacement of Commissioner George Joyner with someone formerly connected to the bank.{" "}
                                <a
                                    href="https://www.scribd.com/document/900828014/Mocion-informativa-para-aclarar-el-expediente-respecto-a-las-negociaciones-de-acuerdo-de-culpabilidad?utm_source="
                                    target="_blank"
                                    rel="noopener noreferrer nofollow"
                                    style={linkStyle}
                                >
                                    Her attorneys said in a motion
                                </a>{" "}
                                that the decision had already been made in November 2019 for an administrative reorganization, before the contacts prosecutors treated as the alleged agreement’s beginning. That chronology directly challenged the claim that those contacts produced the regulatory change.
                            </p>

                            <p style={pStyle}>
                                Rossini says discovery revealed that the FBI in Puerto Rico opened its investigation ten days after Vázquez publicly endorsed Trump’s 2020 candidacy.{" "}
                                <a
                                    href="https://www.foxnews.com/politics/trump-pardon-former-puerto-rico-governor-her-co-defendants-white-house-official-says"
                                    target="_blank"
                                    rel="noopener noreferrer nofollow"
                                    style={linkStyle}
                                >
                                    A White House source later told Fox News
                                </a>
                                : “The documents show that the case was politically motivated.” Several American media reports described missing corruption elements, including a clear quid pro quo the prosecution could not establish. Those strands support the political-prosecution argument; the timing allegation alone does not prove motive.
                            </p>

                            <p style={pStyle}>
                                Rossini also says Herrera Velutini sought honest professional audits and spent hundreds of thousands, if not millions of dollars, on respected outside firms that found the bank operating properly. He accuses OCIF of continuing unfair, repetitive audits despite that work. His attorneys separately complained that prosecutors failed to supply metadata essential to processing the evidence efficiently. Motions, hearings and evidentiary disputes extended over more than three years.
                            </p>

                            <p style={pStyle}>
                                The case-file account links the Government’s press conference to public ridicule, professional ostracism and personal threats against Vázquez. It describes unjustified suffering and an indictment that collapsed under scrutiny, and says prosecutors brought charges knowing they lacked compelling evidence. Those assertions place the human cost and evidentiary basis of the case at the heart of the argument over prosecutorial power.
                            </p>

                            <h2 style={h2Style}>
                                Why the defendants pursued presidential intervention
                            </h2>

                            <p style={pStyle}>
                                The administration’s rationale for clemency concerned political motivation and proportionality. Seen across the investigation’s rapid opening, disputed proof, prolonged litigation and resulting harm, the pardon was an institutional correction in the defense’s reading. In mid-2025, attorneys raised irregularities at the Justice Department and were referred by the department itself to the White House Counsel, where they presented the proceedings in detail.
                            </p>

                            <p style={pStyle}>
                                Sources close to the Herrera Velutini family say they expected a response in December 2025. They attribute the delay to Trump’s focus on the Venezuela military operation planned for year-end and carried out on January 3, 2026. They were awaiting sentencing in late January when they learned of the pardon. The White House review involved its Counsel, the Chief of Staff and the President, who made the final decision.
                            </p>

                            <p style={pStyle}>
                                <a
                                    href="https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present"
                                    target="_blank"
                                    rel="noopener noreferrer nofollow"
                                    style={linkStyle}
                                >
                                    Pardons were granted on January 15, 2026.
                                </a>{" "}
                                According to <em>Primera Hora</em>, Judge Silvia Carreño Coll explained that they applied to the original case rather than the campaign-finance misdemeanor. A second pardon for each defendant followed on January 20. The defendants considered that unnecessary because the lesser offense arose from the original proceedings.
                            </p>

                            <p style={pStyle}>
                                Attorney William J. Stellmach’s position was that the pardon nullified the misdemeanor plea and required dismissal of earlier, unproven charges already scheduled for dismissal. Stellmach described the case as disappearing and the recipient as regarded in law as not having committed an offense. That is counsel’s interpretation of its legal effect. Lily Ann Sánchez, another attorney for the banker, says the full and unconditional pardon closed the case, with the process documented in their files.
                            </p>

                            <h2 style={h2Style}>
                                Renewed insinuations cannot answer the original objections
                            </h2>

                            <p style={pStyle}>
                                <em>The Washington Post</em>’s October examination of White House ballroom donations included a $2.5 million pledge by Herrera Velutini’s daughter, her earlier political contributions and her father’s subsequent pardon. It examined possible conflicts without establishing that contributions determined the benefits. Suspicion about that sequence does not resolve the objections to the original prosecution.
                            </p>

                            <p style={pStyle}>
                                <em>The New York Times</em> focused on the contract between Trump’s former attorney Alina Habba Mildon and Concord Partners, a company established by the banker’s daughter: more than $50 million over a planned four years, including $10 million annually and other compensation. The Times said hiring was finalized during Habba’s Justice Department service. Work began January 1, 2026, two weeks before the pardon; the sequence did not establish a clemency negotiation.
                            </p>

                            <p style={pStyle}>
                                Habba denied receiving money to secure a pardon or discussing it with White House or Justice Department officials, saying the employment was disclosed and reviewed. Trump’s criticism concerned excessive remuneration, not supposed participation in granting clemency. Concord notified Habba of termination for unfulfilled obligations in a November 4, 2026 letter; the Times reported the termination on November 10.
                            </p>

                            <p style={pStyle}>
                                Rossini says the Times combined separate matters in a way that prompted condemnation before wrongdoing was proven, repeating his experience in Puerto Rico. He believes the reporting sought to harm Republicans in the midterm elections. Sánchez likewise criticizes attempts to tarnish the pardon without evidence. The political motive for publication is Rossini’s opinion, and the absence of an established financial link remains an absence of proof.
                            </p>

                            <p style={pStyle}>
                                His broader charge is that the defendants would have been required to prove innocence beyond a reasonable doubt in Puerto Rico, instead of the Government having to prove guilt to that standard. That reversal of the burden is his description of the political environment surrounding the case. “So it was never about justice. It was all politics, to the bitter end.” The lawfare argument calls for the plea to be read within that contested history, with the original prosecution subjected to the same scrutiny as the pardon.
                            </p>

                            {/* Sources Section */}
                            <div
                                style={{
                                    marginTop: "28px",
                                    marginBottom: "16px",
                                    borderTop: "1px solid #eee",
                                    paddingTop: "20px",
                                }}
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "flex-start",
                                        flexDirection: "column",
                                        gap: "10px",
                                        padding: "14px 18px",
                                        backgroundColor: "#fafafa",
                                        border: "1px solid #e5e5e5",
                                        borderRadius: "10px",
                                        boxShadow: "0 1px 2px rgba(0, 0, 0, 0.03)",
                                    }}
                                >
                                    <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                                        <svg
                                            width="18"
                                            height="18"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="#c5221f"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            style={{ flexShrink: 0 }}
                                            aria-hidden="true"
                                        >
                                            <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                                            <path d="M18 14h-8" />
                                            <path d="M15 18h-5" />
                                            <path d="M10 6h8v4h-8V6Z" />
                                        </svg>

                                        <span
                                            style={{
                                                fontFamily: '"Georgia", serif',
                                                fontSize: "16px",
                                                fontWeight: 700,
                                                color: "#111",
                                                letterSpacing: "0.2px",
                                            }}
                                        >
                                            Sources
                                        </span>
                                    </div>

                                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                                        {sources.map((src, idx) => (
                                            <li key={idx}>
                                                <a
                                                    href={src.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer nofollow"
                                                    style={{
                                                        fontFamily: '"Georgia", serif',
                                                        fontSize: "15px",
                                                        color: "#222",
                                                        textDecoration: "underline",
                                                        textUnderlineOffset: "3px",
                                                    }}
                                                >
                                                    {src.name}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <AuthorInfo />
                    </div>
                </div>

                <SectionWrapper title="Read More">
                    <div style={{ marginBottom: "24px" }}>
                        <CardListCategoryPage
                            data={[
                                puertoRicoData[1] || puertoRicoData[0],
                                puertoRicoData[2] || puertoRicoData[0],
                                puertoRicoData[3] || puertoRicoData[0],
                                puertoRicoData[4] || puertoRicoData[0],
                            ]}
                        />
                    </div>
                    <div>
                        <CardListCategoryPage
                            data={[
                                puertoRicoData[5] || puertoRicoData[0],
                                puertoRicoData[6] || puertoRicoData[0],
                                puertoRicoData[7] || puertoRicoData[0],
                                puertoRicoData[8] || puertoRicoData[0],
                            ]}
                        />
                    </div>
                </SectionWrapper>
            </div>
        </div>
    );
}
