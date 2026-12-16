import config from '../../config.json';

export function HomePage() {
  return <h1>{config.siteName}</h1>;
}
