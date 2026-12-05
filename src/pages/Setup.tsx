import React from 'react';
import Table from '../components/Table';
import TableRow from '../components/TableRow';
import TableCell from '../components/TableCell';
import Text from '../components/Text';
import { setup } from '../data/portfolio';

// A two-column table of settings
function SettingsTable({ rows }: { rows: string[][] }) {
  return (
    <Table>
      <tbody>
        {rows.map(([name, value]) => (
          <TableRow key={name}>
            <TableCell header>{name}</TableCell>
            <TableCell>{value}</TableCell>
          </TableRow>
        ))}
      </tbody>
    </Table>
  );
}

// Developer setup: VS Code, terminal and preferred editor font
function Setup() {
  return (
    <>
      <h1>Developer Setup</h1>
      <h2>VS Code setup</h2>
      <SettingsTable rows={setup.vscode} />
      <h2>Terminal setup</h2>
      <SettingsTable rows={setup.terminal} />
      <h2>Preferred editor font</h2>
      <Text text={setup.font.name} />
      <pre style={{ fontFamily: `${setup.font.name}, monospace`, overflowX: 'auto' }}>
        {setup.font.sample}
      </pre>
    </>
  );
}

export default Setup;
