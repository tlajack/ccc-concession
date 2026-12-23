'use client';

import Image from 'next/image';
import styled from 'styled-components';
import { cocktails } from './cocktails';

const Layout = styled.main`
  background-color: var(--black);
  color: var(--white);
  min-height: 100vh;
`;

const Header = styled.header`
  padding: 2rem 1rem 1.5rem;
  text-align: center;
  background: linear-gradient(rgba(0, 0, 0, 0.2), var(--black)),
    url('/images/coliseum-exterior.jpg') center / cover no-repeat;

  .logo {
    display: block;
    width: 200px;
    height: auto;
    margin: 0 auto 1.25rem;
  }

  h1 {
    font-size: 2rem;
    line-height: 1.2;
  }
`;

const MenuContainer = styled.div`
  max-width: 620px;
  padding: 0 1rem 1rem;
  margin: auto;
`;

const Card = styled.section`
  background-color: var(--panel);
  padding: 1.5rem 1rem;
  border-radius: 1rem;
  margin-bottom: 1rem;
  text-align: center;

  .drink {
    display: block;
    width: 100%;
    max-width: 400px;
    height: auto;
    margin: 0 auto 1rem;
  }

  h2 {
    font-size: 1.6rem;
    line-height: 1.2;
    text-transform: uppercase;
    margin-bottom: 0.5rem;
  }

  .note {
    font-size: 1rem;
    white-space: nowrap;
  }

  p {
    color: var(--text-muted);
  }

  .subtitle {
    color: var(--white);
    font-size: 0.875rem;
    line-height: 1.4;
    margin-bottom: 0.5rem;
  }
`;

export default function CocktailMenu() {
  return (
    <Layout>
      <Header>
        <Image
          className="logo"
          src="/images/logo-coca-cola-coliseum-red.png"
          alt="Coca-Cola Coliseum"
          width={640}
          height={296}
          priority
        />
        <h1>Signature Cocktails</h1>
      </Header>

      <MenuContainer>
        {cocktails.map(({ name, note, subtitle, image, ingredients }, index) => (
          <Card key={name}>
            <Image
              className="drink"
              src={image}
              alt={name}
              width={800}
              height={900}
              sizes="(max-width: 460px) 90vw, 400px"
              priority={index === 0}
            />
            <h2>
              {name}
              {note && <span className="note"> {note}</span>}
            </h2>
            {subtitle && <p className="subtitle">{subtitle}</p>}
            <p>{ingredients.join(', ')}</p>
          </Card>
        ))}
      </MenuContainer>
    </Layout>
  );
}
