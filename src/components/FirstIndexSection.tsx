import Link from 'next/link';
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { BiCalendar } from 'react-icons/bi';
import Image from 'next/image';

interface NewsData {
  category: string;
  title: string;
  slug: string;
  date: string;
  image: string;
  shortdescription?: string;
  description?: string;
}

interface Props {
  data: NewsData;
}

const FirstIndexSection: React.FC<Props> = ({ data }) => {
  if (!data) return null;

  return (
    <div
      id="first-index-section"
      className="first-index-section"
      style={{ backgroundColor: '#fff', color: '#000' }}
    >
      <Container>
        <Row className="align-items-center first-index-row">
          <Col
            md={6}
            xs={12}
            className="text-center d-flex flex-column justify-content-center py-3 py-md-5 px-3 px-md-2"
            style={{
              backgroundColor: '#fff',
              color: '#000',
            }}
          >
            <p
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '16px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontWeight: 400,
                marginBottom: '0.5rem',
                color: '#111',
              }}
            >
              {data.category}
            </p>

            <Link
              href={`/${data.category}/${data.slug}`}
              title={data.slug}
              className="text-decoration-none w-100"
              style={{ color: 'inherit' }}
            >
              <h1
                className="d-none d-sm-block hover-underline"
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: '30px',
                  fontWeight: 400,
                  letterSpacing: '0.5px',
                  lineHeight: 1.2,
                  marginBottom: '16px',
                }}
              >
                {data.title}
              </h1>
              <h1
                className="d-block d-sm-none hover-underline"
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: '22px',
                  fontWeight: 400,
                  letterSpacing: '0.5px',
                  lineHeight: 1.2,
                  marginBottom: '12px',
                }}
              >
                {data.title}
              </h1>
            </Link>

            <p
              className="d-none d-sm-block"
              style={{
                color: '#111',
                fontFamily: 'Times New Roman, serif',
                fontSize: '22px',
                fontWeight: 400,
                marginBottom: '10px',
                marginLeft: 'auto',
                marginRight: 'auto',
                maxWidth: '700px',
              }}
            >
              {data.shortdescription}
            </p>

            <p
              className="d-block d-sm-none"
              style={{
                color: '#111',
                fontFamily: 'Times New Roman, serif',
                fontSize: '15px',
                fontWeight: 400,
                marginBottom: '10px',
                marginLeft: 'auto',
                marginRight: 'auto',
                maxWidth: '100%',
              }}
            >
              {data.shortdescription}
            </p>

            <div
              style={{
                fontSize: '10px',
                marginTop: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <BiCalendar
                size={10}
                style={{ marginRight: '4px', color: '#999' }}
              />
              <span
                style={{
                  color: '#c0392b',
                  fontWeight: 500,
                  fontSize: '8px',
                }}
              >
                Published on
              </span>
              <span
                style={{
                  color: '#4d5459',
                  marginLeft: '4px',
                  fontSize: '8px',
                }}
              >
                {data.date}
              </span>
            </div>
          </Col>

          <Col
            md={6}
            xs={12}
            className="d-flex align-items-center justify-content-center pt-0 pb-3 py-md-2 px-3 px-md-2"
            style={{
              backgroundColor: '#fff',
            }}
          >
            {/* Desktop image */}
            <div
              className="d-none d-md-block"
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '100%',
                aspectRatio: '3 / 2',
              }}
            >
              <Image
                src={data.image}
                alt={data.title}
                title={data.title}
                fill
                priority={true}
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center 20%',
                }}
                sizes="50vw"
              />
            </div>

            {/* Mobile image */}
            <div
              className="d-block d-md-none w-100"
              style={{
                maxWidth: '480px',
              }}
            >
              <Image
                src={data.image}
                alt={data.title}
                title={data.title}
                width={1200}
                height={675}
                priority={true}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                }}
                sizes="100vw"
              />
            </div>
          </Col>


        </Row>
      </Container>
    </div>
  );
};

export default FirstIndexSection;
