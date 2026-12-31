import { ImageResponse } from 'next/og';

export const alt =
  'Furqan Ahmad Basra - Systems & Applied AI Engineer';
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
          backgroundColor: '#0B0B0A',
          color: '#F3F2EE',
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
                width: '44px',
                height: '44px',
                borderRadius: '10px',
                backgroundColor: '#E8551E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 700,
                color: '#FFFFFF',
              }}
            >
              FB
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '21px', fontWeight: 600, color: '#F3F2EE' }}>
                Furqan Ahmad Basra
              </span>
              <span
                style={{
                  fontSize: '13px',
                  color: '#A7A49B',
                }}
              >
                Systems &amp; Applied AI Engineer · NUST Islamabad
              </span>
            </div>
          </div>

          <div
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              backgroundColor: '#161613',
              border: '1px solid #262521',
              fontSize: '14px',
              fontWeight: 500,
              color: '#A7A49B',
            }}
          >
            furqanahmadbasra.vercel.app
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '980px' }}>
          <div
            style={{
              fontSize: '58px',
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.035em',
              color: '#F3F2EE',
            }}
          >
            Building from compilers and zero-STL C++ engines up to offline Edge AI.
          </div>
          <div
            style={{
              fontSize: '22px',
              lineHeight: 1.45,
              color: '#A7A49B',
              maxWidth: '900px',
            }}
          >
            Offline Edge AI &amp; SLMs · Intent-Gated RAG · Lamport CRDTs · Multi-Pass LLVM IR
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '24px',
            borderTop: '1px solid #262521',
            fontSize: '15px',
            color: '#757269',
          }}
        >
          <span>23 Engineered Systems &amp; Executable Browser Proofs</span>
          <span>Python · PyTorch · C/C++ · TypeScript · Next.js · LLVM IR</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
