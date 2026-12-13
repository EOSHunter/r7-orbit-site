/** Public pages use Orbit. Keep the component specimens in their original test frames. */
export function usesOrbitLayout(pathname: string) {
  return !pathname.startsWith('/styleguide/');
}
