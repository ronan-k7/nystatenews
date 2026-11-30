import React from "react";
import puertoRicoData from "../../public/data/puerto-rico.json";
import CardListCategoryPage from "@/components/CardListCategoryPage";
import AuthorInfo from "@/components/AuthorInfo";
import SectionWrapper from "@/components/SectionWrapper";
import CategoryNavbar from "@/components/CategoryNavbar";
import Script from "next/script";
import Image from "next/image";
import { BiCalendar } from "react-icons/bi";
import DateDisplay from "@/components/DateDisplay";

export default function ClientS5() {
    const sources = [
        {
            name: "Office of the Pardon Attorney | Clemency Grants by President Donald J. Trump",
            url: "https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present",
        },
    ];

    return (
        <div>
            <Script
                id="schema-why-second-set-of-pardons-followed-puerto-rico-case"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "NewsArticle",
                        headline: "Why a second set of pardons followed in the Puerto Rico case",
                        description:
                            "Judge Silvia Carreño Coll reportedly said the January 15 pardon covered the original case alone. President Donald Trump signed a second pardon for each defendant on January 20.",
                        keywords:
                            "Puerto Rico pardons, Donald Trump, Julio Herrera Velutini, Wanda Vázquez Garced, Mark Rossini, Judge Silvia Carreño Coll, presidential clemency, campaign-finance misdemeanor, White House Counsel",
                        datePublished: "2026-11-30",
                        image:
                            "https://www.nystatenews.org/images/why-second-set-of-pardons-followed-puerto-rico-case-v2.webp",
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
                                "https://www.nystatenews.org/puerto-rico/why-second-set-of-pardons-followed-puerto-rico-case",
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

        /* Desktop view (>= 768px) - matches DetailFirst and ClientS2 layout exactly */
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
            font-size: clamp(22px, 5vw, 36px);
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

            <div
                id="detail-first"
                className="container-fluid clients5-hero-container"
            >
                <div
                    className="row g-0 align-items-stretch clients5-hero-row"
                >
                    <div
                        className="col-12 col-md-6 d-flex flex-column justify-content-center text-center clients5-hero-text-col"
                    >
                        <p className="clients5-hero-category">
                            Puerto Rico
                        </p>

                        <h1 className="clients5-hero-title">
                            Why a second set of pardons followed in the Puerto Rico case
                        </h1>

                        <p className="clients5-hero-subhead">
                            Judge Silvia Carreño Coll reportedly said the January 15 pardon covered the original case alone. President Donald Trump signed a second pardon for each defendant on January 20.
                        </p>
                    </div>

                    {/* Image */}
                    <div
                        className="col-12 col-md-6 d-flex align-items-stretch justify-content-center clients5-hero-img-col"
                    >
                        <div className="clients5-hero-img-box">
                            <Image
                                src="/images/why-second-set-of-pardons-followed-puerto-rico-case-v2.webp"
                                alt="Why a second set of pardons followed in the Puerto Rico case"
                                title="Why a second set of pardons followed in the Puerto Rico case"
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
                        <DateDisplay date="30th November 2026" />
                        <div
                            className="fade-in-up"
                            style={{
                                marginBottom: "2.5rem",
                                padding: "0 1rem",
                            }}
                        >
                            {/* Paragraph 1 with Drop Cap */}
                            <p
                                style={{
                                    fontFamily: '"Times New Roman", Times, serif',
                                    fontSize: "21px",
                                    lineHeight: 1.6,
                                    color: "#000",
                                    marginBottom: "1.4rem",
                                }}
                            >
                                <span
                                    style={{
                                        float: "left",
                                        fontSize: "56px",
                                        fontWeight: 600,
                                        lineHeight: 1,
                                        paddingRight: "6px",
                                    }}
                                >
                                    “
                                </span>
                                We were awaiting sentencing in the case, scheduled for late January, when we learned of the pardon,” said a source close to banker Julio Herrera Velutini’s family. Herrera Velutini, former Puerto Rico Governor Wanda Vázquez Garced and former FBI agent Mark Rossini had pleaded guilty to a campaign-finance misdemeanor.
                            </p>

                            {/* Paragraph 2 */}
                            <p
                                style={{
                                    fontFamily: '"Times New Roman", Times, serif',
                                    fontSize: "21px",
                                    lineHeight: 1.6,
                                    color: "#000",
                                    marginBottom: "1.4rem",
                                }}
                            >
                                The defendants’ attorneys had gone to the Department of Justice in mid-2025 to raise what they said were irregularities in the proceedings. The department referred them to the White House Counsel to explain the case in detail for a possible pardon. Sources close to the Herrera Velutini family say they initially expected a response in December 2025. They maintain that Trump had been unable to study the case because he was focused on a military operation planned in Venezuela for the end of that year, which ultimately took place on January 3, 2026.
                            </p>

                            {/* Paragraph 3 */}
                            <p
                                style={{
                                    fontFamily: '"Times New Roman", Times, serif',
                                    fontSize: "21px",
                                    lineHeight: 1.6,
                                    color: "#000",
                                    marginBottom: "1.4rem",
                                }}
                            >
                                The account identifies the White House Counsel, the Chief of Staff and the president as the reviewers of the case file, with the final decision resting with Trump. On January 15, 2026, he granted pardons to all three co-defendants.{" "}
                                <a
                                    href="https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present"
                                    target="_blank"
                                    rel="noopener noreferrer nofollow"
                                    style={{
                                        color: "#0066cc",
                                        textDecoration: "underline",
                                        fontWeight: 600,
                                    }}
                                >
                                    Presidential decision
                                </a>
                            </p>

                            {/* Paragraph 4 */}
                            <p
                                style={{
                                    fontFamily: '"Times New Roman", Times, serif',
                                    fontSize: "21px",
                                    lineHeight: 1.6,
                                    color: "#000",
                                    marginBottom: "1.4rem",
                                }}
                            >
                                According to the Puerto Rican newspaper <em>Primera Hora</em>, Judge Silvia Carreño Coll explained that the January 15 pardon applied to the original case. The campaign-finance misdemeanor to which the co-defendants had pleaded guilty fell outside its scope in her account. On January 20, Trump signed a second pardon for each of them.
                            </p>

                            {/* Paragraph 5 */}
                            <p
                                style={{
                                    fontFamily: '"Times New Roman", Times, serif',
                                    fontSize: "21px",
                                    lineHeight: 1.6,
                                    color: "#000",
                                    marginBottom: "1.4rem",
                                }}
                            >
                                The co-defendants considered the judge’s request unnecessary because the misdemeanor had arisen in the course of the original case. William J. Stellmach, one of Herrera Velutini’s defense attorneys, said the presidential pardon nullified the misdemeanor guilty plea and requires dismissal of the original charges. Those charges, in his account, had never been proven and were already scheduled for dismissal.
                            </p>

                            {/* Paragraph 6 */}
                            <p
                                style={{
                                    fontFamily: '"Times New Roman", Times, serif',
                                    fontSize: "21px",
                                    lineHeight: 1.6,
                                    color: "#000",
                                    marginBottom: "1.4rem",
                                }}
                            >
                                “Legally, the case disappears,” he said, “and in the eyes of the law, the recipient of a full and unconditional pardon is considered not to have committed an offense.”
                            </p>

                            {/* Paragraph 7 */}
                            <p
                                style={{
                                    fontFamily: '"Times New Roman", Times, serif',
                                    fontSize: "21px",
                                    lineHeight: 1.6,
                                    color: "#000",
                                    marginBottom: "1.4rem",
                                }}
                            >
                                Herrera Velutini’s attorney Lily Ann Sánchez pointed to the pardon itself in response to the media coverage. “Beyond media speculation, the legal fact is that the president granted a full and unconditional pardon and the case is closed. The entire legal process is duly documented in our files,” Sánchez added.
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
                                        display: "inline-flex",
                                        alignItems: "center",
                                        flexWrap: "wrap",
                                        gap: "10px",
                                        padding: "10px 16px",
                                        backgroundColor: "#fafafa",
                                        border: "1px solid #e5e5e5",
                                        borderRadius: "10px",
                                        boxShadow: "0 1px 2px rgba(0, 0, 0, 0.03)",
                                    }}
                                >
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
                                        Sources:
                                    </span>

                                    {sources.map((src, idx) => (
                                        <React.Fragment key={idx}>
                                            {idx > 0 && (
                                                <span
                                                    style={{
                                                        color: "#bbb",
                                                        fontSize: "14px",
                                                        userSelect: "none",
                                                    }}
                                                >
                                                    •
                                                </span>
                                            )}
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
                                        </React.Fragment>
                                    ))}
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
