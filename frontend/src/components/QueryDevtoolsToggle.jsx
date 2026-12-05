
import { lazy, Suspense, useState } from 'react';

const ReactQueryDevtools = lazy(() =>
  import('@tanstack/react-query-devtools').then((module) => ({
    default: module.ReactQueryDevtools,
  }))
);

export default function QueryDevtoolsToggle() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button type="button" onClick={() => setOpen((value) => !value)}>
        {open ? 'Hide' : 'Show'} React Query Devtools
      </button>

      {open && (
        <Suspense fallback={<p role="status">Loading devtools...</p>}>
          <ReactQueryDevtools initialIsOpen={true} />
        </Suspense>
      )}
    </div>
  );
}
