import { ImageResponse } from 'next/og';

export const alt =
  'Furqan Ahmad Basra — AI Developer, Applied ML & Systems Software Engineer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#07080B',
          backgroundImage:
            'radial-gradient(circle at 82% 24%, rgba(18, 0, 148, 0.55), transparent 58%), radial-gradient(circle at 18% 85%, rgba(239, 85, 20, 0.22), transparent 52%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: '#EF5514',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              FB
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '22px', fontWeight: 700, color: '#FFFFFF' }}>
                Furqan Ahmad Basra
              </span>
              <span
                style={{
                  fontSize: '13px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#A1AABD',
                }}
              >
                AI Developer · Applied ML &amp; Systems Engineer
              </span>
            </div>
          </div>

          <div
            style={{
              padding: '10px 20px',
              borderRadius: '999px',
              backgroundColor: '#120094',
              border: '1px solid rgba(255,255,255,0.18)',
              fontSize: '14px',
              fontWeight: 600,
              color: '#FFFFFF',
            }}
          >
            furqanahmadbasra.vercel.app
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '960px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              display: 'flex',
              flexWrap: 'wrap',
            }}
          >
            <span>Engineering AI &amp; software beneath the&nbsp;</span>
            <span style={{ color: '#EF5514' }}>abstraction.</span>
          </div>
          <div
            style={{
              fontSize: '24px',
              lineHeight: 1.45,
              color: '#CBD5E1',
              maxWidth: '880px',
            }}
          >
            Quantized Edge Inference · Neural RAG &amp; Retrieval · Distributed CRDTs · Multi-Pass Compilers
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <div style={{ display: 'flex', gap: '12px' }}>
            {['Python & PyTorch', 'Next.js & TypeScript', 'C++ & LLVM IR', 'RAG & Agentic AI'].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    fontSize: '15px',
                    color: '#E2E8F0',
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>
          <span style={{ fontSize: '15px', color: '#A1AABD' }}>
            NUST · Islamabad · Global Remote
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
