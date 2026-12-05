# Gyanee Jootun: Course Work Portfolio (Assignment 14)

A Create React App portfolio built with my UI Garden component library (React, TypeScript,
Styled Components and Storybook). It runs in Docker at <http://localhost:5575>.

Pages: Home (basic information), Work, Skills, Resources and Developer Setup.

## Run with Docker (localhost:5575)

You need Git and [Docker Desktop](https://www.docker.com/products/docker-desktop/), running.

1. Clone the repository and enter it:

   ```bash
   git clone https://github.com/gjootun/jootun_gyanee_coding_assignment14.git jootun_gyanee_portfolio
   cd jootun_gyanee_portfolio
   ```

2. Build the image (creates the production build):

   ```bash
   docker build -t jootun_gyanee_coding_assignment14 .
   ```

3. Create and start the container:

   ```bash
   docker run -d --name jootun_gyanee_coding_assignment14 -p 5575:5575 jootun_gyanee_coding_assignment14
   ```

4. Open <http://localhost:5575> (or <http://127.0.0.1:5575>).

The site files are served by nginx from the working directory `jootun_gyanee_final_site`.

Verify the name, port and working directory:

```bash
docker ps
docker exec jootun_gyanee_coding_assignment14 pwd
```

Stop and remove the container:

```bash
docker rm -f jootun_gyanee_coding_assignment14
```

## Run locally without Docker

Requires Node.js 20 or newer.

```bash
npm install          # also installs the Husky git hook (inside a Git repository)
npm start            # development server on http://localhost:3000
npm run storybook    # component library on http://localhost:6006
```

## Quality checks

| Check      | Command                | Husky pre-commit | GitHub Actions |
| ---------- | ---------------------- | ---------------- | -------------- |
| Formatting | `npm run format:check` | Yes              | Yes            |
| Linting    | `npm run lint`         | Yes              | Yes            |
| Unit tests | `npm run test:ci`      | Yes              | Yes            |
| Builds     | `npm run build`        | No               | Yes            |

GitHub Actions (`.github/workflows/build-checks.yml`) also builds Storybook and the Docker image.

## How the library is used

| Page            | Components                                                 |
| --------------- | ---------------------------------------------------------- |
| Home            | HeroImage, Text, Button                                    |
| Work            | Card, Dropdown, Label                                      |
| Skills          | Table, TableHeader, TableRow, TableCell, TableFooter, Text |
| Resources       | Card, Img, RadioButton                                     |
| Developer Setup | Table, TableRow, TableCell, Text                           |

Page content is kept in `src/data/portfolio.ts`.

The Work page also has two personal p5.js sketches. They run from `public/sketches`.

## Troubleshooting

| Problem                       | Solution                                            |
| ----------------------------- | --------------------------------------------------- |
| Container name already in use | `docker rm -f jootun_gyanee_coding_assignment14`    |
| Port 5575 already allocated   | Run `docker ps` and stop whatever is using the port |
| Cannot connect to Docker      | Open Docker Desktop and wait until it is running    |
