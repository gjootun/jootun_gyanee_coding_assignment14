import React from 'react';
import Table from '../components/Table';
import TableHeader from '../components/TableHeader';
import TableRow from '../components/TableRow';
import TableCell from '../components/TableCell';
import TableFooter from '../components/TableFooter';
import Text from '../components/Text';
import { skills } from '../data/portfolio';

// Skills: description, languages/frameworks and tools
function Skills() {
  return (
    <>
      <h1>Skills</h1>
      <Text text="What I have worked with in my program and projects." />
      <Table>
        <TableHeader>
          <TableRow>
            <TableCell header>Area</TableCell>
            <TableCell header>Description</TableCell>
            <TableCell header>Languages / frameworks</TableCell>
            <TableCell header>Tools</TableCell>
          </TableRow>
        </TableHeader>
        <tbody>
          {skills.map((skill) => (
            <TableRow key={skill.area}>
              <TableCell>{skill.area}</TableCell>
              <TableCell>{skill.description}</TableCell>
              <TableCell>{skill.languages}</TableCell>
              <TableCell>{skill.tools}</TableCell>
            </TableRow>
          ))}
        </tbody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={4}>{skills.length} skill areas</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </>
  );
}

export default Skills;
