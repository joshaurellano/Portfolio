import React from 'react'
import { Row, Col, Container, Image } from 'react-bootstrap'
import hero from '../assets/hero.png'
import NavbarComponent from '../components/NavbarComponent'

function Home() {
  return (
    <div style={{ minHeight: '100vh', width: '100vw', overflowX: 'hidden', backgroundColor: '#1a1a2e' }}>
      <NavbarComponent />

      <Container className="mt-4">
        {/* ── HERO CARD ── */}
        <div style={{
          backgroundColor: '#1a3a2a',
          borderRadius: '16px',
          overflow: 'hidden',
          minHeight: '360px',
          position: 'relative',
        }}>
          <Row className="g-0 h-100">
            {/* Left: Text */}
            <Col lg={7} className="d-flex flex-column justify-content-center p-5">
              <p style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>👋</p>
              <h1 style={{
                color: '#ffffff',
                fontWeight: '800',
                fontSize: 'clamp(1.6rem, 4vw, 2.6rem)',
                lineHeight: 1.2,
                marginBottom: '1rem',
              }}>
                Hey, I'm Joshua<br />
                <span style={{ color: '#ffffff' }}>Student Developer.</span>
              </h1>
              <p style={{
                color: '#a8c4b0',
                fontSize: '0.95rem',
                maxWidth: '420px',
                lineHeight: 1.7,
                marginBottom: '1.75rem',
              }}>
                BS Information Systems student from the Philippines. I build full-stack
                web apps with FastAPI, React, and Flutter — shipping tools that solve real problems.
              </p>
              <div className="d-flex align-items-center gap-3 flex-wrap">
                <a href="/contact" style={{
                  backgroundColor: '#f5c842',
                  color: '#1a1a1a',
                  fontWeight: '700',
                  fontSize: '0.88rem',
                  padding: '0.6rem 1.4rem',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}>
                  HIRE ME →
                </a>
                <a href="/projects" style={{
                  color: '#a8c4b0',
                  fontSize: '0.88rem',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}>
                  <span style={{
                    width: '28px', height: '1px',
                    backgroundColor: '#a8c4b0',
                    display: 'inline-block'
                  }} />
                  ▶ View Projects
                </a>
              </div>
            </Col>

            {/* Right: Image flush to bottom */}
            <Col lg={5} className="d-flex align-items-end justify-content-center p-0">
              <Image
                src={hero}
                style={{
                  height: '100%',
                  maxHeight: '360px',
                  width: '100%',
                  objectFit: 'contain',
                  objectPosition: 'bottom center',
                }}
              />
            </Col>
          </Row>
        </div>

        {/* ── CLIENTS / STACK STRIP ── */}
        <Row className="mt-5 align-items-center gy-4">
          <Col lg={4}>
            <h4 style={{ color: '#ffffff', fontWeight: '800', fontSize: '1.4rem' }}>
              Building projects that<br /> matter, one commit at a time.
            </h4>
            <p style={{ color: '#7878a0', fontSize: '0.82rem', marginTop: '0.75rem', lineHeight: 1.7 }}>
              Open to freelance work and interesting collaborations across the Philippines and beyond.
            </p>
          </Col>
          <Col lg={8}>
            <Row className="g-3">
              {['FastAPI', 'React', 'Flutter', 'Supabase', 'Docker', 'GitHub'].map((tech) => (
                <Col xs={4} md={4} key={tech}>
                  <div style={{
                    backgroundColor: '#16161f',
                    border: '1px solid #2a2a3a',
                    borderRadius: '12px',
                    padding: '1rem',
                    textAlign: 'center',
                    color: '#a8c4b0',
                    fontWeight: '600',
                    fontSize: '0.9rem',
                  }}>
                    {tech}
                  </div>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Home