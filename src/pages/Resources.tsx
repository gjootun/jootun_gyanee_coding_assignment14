import React, { useState } from 'react';
import Card from '../components/Card';
import Img from '../components/Img';
import RadioButton from '../components/RadioButton';
import { resources } from '../data/portfolio';
import { Grid, Item, Row } from '../layout/Layout.styles';

const categories = ['All', 'Reference', 'Tool'];

// Resources: title, icon, summary and link
function Resources() {
  const [category, setCategory] = useState('All');
  const shown = resources.filter((r) => category === 'All' || r.category === category);

  return (
    <>
      <h1>Resources</h1>
      <Row role="radiogroup" aria-label="Filter resources">
        {categories.map((c) => (
          <RadioButton
            key={c}
            label={c}
            name="category"
            value={c}
            checked={category === c}
            onChange={() => setCategory(c)}
          />
        ))}
      </Row>
      <Grid>
        {shown.map((resource) => (
          <Item key={resource.title}>
            <Img src={resource.icon} alt={`${resource.title} icon`} width="64px" />
            <Card title={resource.title} content={resource.summary} />
            <a href={resource.link} target="_blank" rel="noopener noreferrer">
              Visit {resource.title}
            </a>
          </Item>
        ))}
      </Grid>
    </>
  );
}

export default Resources;
