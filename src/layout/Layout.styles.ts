import styled from 'styled-components';

// The navigation bar at the top of every page
export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  justify-content: center;
  padding: 0.75rem;
  background: #0f3d5e;

  a {
    color: #ffffff;
    text-decoration: none;
    padding: 0.5rem 0.9rem;
    border-radius: 6px;
  }

  /* highlight the page you are on */
  a.active,
  a:hover {
    background: #1f8a8a;
  }
`;

// Centres the page content
export const Main = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem 1.25rem 3rem;
`;

// Responsive grid for cards
export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
`;

// A column that holds a card and the things under it
export const Item = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;

  /* the card grows so every card in a row is the same height */
  > div:first-of-type {
    flex: 1;
    max-width: none;
  }

  /* every card picture has the same shape, even if the screenshots differ */
  img {
    aspect-ratio: 2 / 1;
    object-fit: cover;
  }
`;

// Small pill-shaped tags for the tech list
export const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
  margin: 0;
  padding: 0;
  /* room for two lines of tags, so the links below line up */
  min-height: 3.4rem;
  align-content: flex-start;

  li {
    background: #e6f2f2;
    border-radius: 999px;
    padding: 0.2rem 0.7rem;
    font-size: 0.85rem;
  }
`;

export const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
`;

export const Footer = styled.footer`
  text-align: center;
  padding: 1rem;
  border-top: 1px solid #dddddd;
`;
