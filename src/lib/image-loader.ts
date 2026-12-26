/** GitHub Pages has no image server, so scripts/pages.mjs makes these sizes during the build. */
export default function loader({ src, width }: { src: string; width: number }) {
  return src.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH}/_img/${width}${src}` : src;
}
