import React, { useState } from 'react';
import Card from '../components/Card';
import Dropdown from '../components/Dropdown';
import Label from '../components/Label';
import { Project, projects, sketches } from '../data/portfolio';
import { Grid, Item, Row, Tags } from '../layout/Layout.styles';

// Every technology used by any project, without repeats
const technologies = Array.from(new Set([...projects, ...sketches].flatMap((p) => p.tech))).sort();

const options = [
  { value: 'All', label: 'All technologies' },
  ...technologies.map((t) => ({ value: t, label: t })),
];

// A grid of project cards: title, description, image, links and tech list
function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <Grid>
      {items.map((project) => (
        <Item key={project.title}>
          <Card title={project.title} content={project.description} imageUrl={project.image} />
          <Tags aria-label={`Technologies used in ${project.title}`}>
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </Tags>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Run ${project.title}`}
            >
              Run it
            </a>
          )}
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
          >
            View on GitHub
          </a>
        </Item>
      ))}
    </Grid>
  );
}

// Work: course projects first, then personal creative coding
function Work() {
  const [filter, setFilter] = useState('All');
  const matches = (p: Project) => filter === 'All' || p.tech.includes(filter);
  const sections = [
    { heading: 'Course Projects', items: projects.filter(matches) },
    { heading: 'Creative Coding', items: sketches.filter(matches) },
  ];

  return (
    <>
      <h1>Work</h1>
      <Row>
        <Label text="Filter by technology:" />
        <Dropdown options={options} onChange={setFilter} />
      </Row>
      {sections
        .filter((section) => section.items.length > 0)
        .map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <ProjectGrid items={section.items} />
          </section>
        ))}
    </>
  );
}

export default Work;
