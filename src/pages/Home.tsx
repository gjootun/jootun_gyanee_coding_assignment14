import React from 'react';
import { useNavigate } from 'react-router-dom';
import HeroImage from '../components/HeroImage';
import Text from '../components/Text';
import Button from '../components/Button';
import Img from '../components/Img';
import { profile } from '../data/portfolio';
import { Row } from '../layout/Layout.styles';
import { openLink } from '../utils';
import { Header, Photo } from './Home.styles';

// Change these to your own files in public/images, for example '/images/cover.jpg'
const coverPicture = '/images/hero.svg';
const profilePicture = '/images/profile.jpg';

// Basic information
function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Header>
        <HeroImage imageUrl={coverPicture} title={profile.name} />
        <Photo>
          <Img src={profilePicture} alt={`Photo of ${profile.name}`} />
        </Photo>
      </Header>
      <h2>{profile.title}</h2>
      <Text text={profile.about} />
      <Text text={`Location: ${profile.location}`} />
      <Text text={`Languages: ${profile.languages}`} />
      <p>
        Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <Row>
        <Button label="See my work" onClick={() => navigate('/work')} />
        <Button label="GitHub" onClick={() => openLink(profile.github)} />
        <Button label="LinkedIn" onClick={() => openLink(profile.linkedin)} />
      </Row>
    </>
  );
}

export default Home;
