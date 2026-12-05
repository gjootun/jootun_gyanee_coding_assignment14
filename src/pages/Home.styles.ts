import styled from 'styled-components';

// LinkedIn-style header: a cover picture with a round photo overlapping it
export const Header = styled.header`
  /* shorter cover than the default banner */
  > div:first-child {
    height: 260px;
    border-radius: 8px;
  }

  @media (max-width: 600px) {
    > div:first-child {
      height: 180px;
    }
  }
`;

export const Photo = styled.div`
  position: relative;
  width: 160px;
  height: 160px;
  margin: -80px 0 0 1.5rem;

  img {
    width: 100%;
    height: 100%;
    /* crop the picture to fill the circle without stretching */
    object-fit: cover;
    border-radius: 50%;
    border: 4px solid #ffffff;
    box-sizing: border-box;
  }

  @media (max-width: 600px) {
    width: 120px;
    height: 120px;
    margin-top: -60px;
  }
`;
