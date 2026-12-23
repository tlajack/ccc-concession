import type { Metadata } from 'next';
import CocktailMenu from './CocktailMenu';

export const metadata: Metadata = {
  title: 'Signature Cocktails',
};

export default function CocktailPage() {
  return <CocktailMenu />;
}
