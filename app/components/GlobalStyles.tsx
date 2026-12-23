'use client';

import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  :root {
    --red: #E51E2A;
    --black: #000000;
    --panel: #1A1A1A;
    --white: #FFFFFF;
    --text-muted: rgba(255, 255, 255, 0.8);
  }

  html {
    font-size: 16px;
    font-family: 'Open Sans', sans-serif;
    font-weight: 400;
    font-style: normal;
  }

  img {
    max-width: 100%;
  }

  h1, h2, h3, h4 {
    font-family: 'Montserrat', sans-serif;
    font-weight: 700;
  }

  ul, li, p {
    font-family: 'Open Sans', sans-serif;
    line-height: 1.8rem;
  }
`;

export default GlobalStyles;
