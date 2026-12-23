import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: '1rem' }}>
      <Image
        src="/images/logo-coca-cola-coliseum-red.png"
        alt="Coca-Cola Coliseum"
        width={640}
        height={296}
        priority
        style={{ width: '220px', height: 'auto', marginBottom: '1rem' }}
      />

      <p>Coca-Cola Coliseum Online Menu:</p>
      <ul style={{ paddingLeft: '1.5rem' }}>
        <li>
          <Link href="/cocktail">Signature Cocktails</Link>
        </li>
      </ul>
    </main>
  );
}
