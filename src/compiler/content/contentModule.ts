import type { Content } from '../../types/content';

// The source of the virtual content module: an import for each image file, then the content as
// the default export, with each image address replaced by its import.
// The bundler turns each import into the address of the copied file (hashed name in dist/assets).
export function contentModule(content: Content): string {
  const plain = JSON.stringify(content);

  // The marker must not appear anywhere in the content, so it is lengthened until it is unique.
  let marker = '@@image';
  while (plain.includes(marker)) marker += '@';

  const files: string[] = [];
  const json = JSON.stringify(content, function (this: { kind?: string }, key, value) {
    if (key !== 'src' || this.kind !== 'image' || typeof value !== 'string') return value;
    if (!files.includes(value)) files.push(value);
    return `${marker}${files.indexOf(value)}`;
  });

  const imports = files.map(
    (path, index) => `import image${index} from ${JSON.stringify(path.replaceAll('\\', '/'))};\n`,
  );
  const body = json.replace(new RegExp(`"${marker}(\\d+)"`, 'g'), 'image$1');
  return `${imports.join('')}export default ${body};`;
}
