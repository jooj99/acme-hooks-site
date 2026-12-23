import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h2: (props) => <h2 className="mt-12 mb-4 text-heading font-semibold" {...props} />,
  p: (props) => <p className="my-5" {...props} />,
  ul: (props) => <ul className="my-5 list-disc space-y-2 pl-5" {...props} />,
  ol: (props) => <ol className="my-5 list-decimal space-y-2 pl-5" {...props} />,
  a: (props) => <a className="font-semibold text-cobalt underline underline-offset-4" {...props} />,
  strong: (props) => <strong className="font-semibold" {...props} />,
  code: (props) => <code className="font-mono text-[0.875em]" {...props} />,
  pre: (props) => (
    <pre
      tabIndex={0}
      className="my-8 overflow-x-auto rounded-control bg-pink-soft p-5 font-mono text-small"
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
