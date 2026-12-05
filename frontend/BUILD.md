
# Assignment 1.5 – Vite Code Splitting

## 1. Build Comparison (Before and After)

| Metric | Before Code Splitting | After Code Splitting |
|---|---:|---:|
| JavaScript files | 1 | 11 |
| Total JavaScript size | 302.61 kB | 307.28 kB |
| Total gzip size | 94.63 kB | 98.94 kB |
| Largest JavaScript chunk | 302.61 kB | 218.79 kB |

The largest JavaScript chunk decreased from 302.61 kB to 218.79 kB, which is below the 250 kB chunk size budget.

## 2. Code Splitting Implementation

- Used React.lazy() to lazy-load route components.
- Used Suspense with a loading fallback.
- Lazy-loaded React Query Devtools using dynamic import().
- Configured separate vendor chunks for React and TanStack Query.
- Used rollup-plugin-visualizer to analyze the production bundle.

## 3. Chunk Map

| Chunk | Size | Purpose |
|---|---:|---|
| react-vendor | 218.79 kB | React and related libraries |
| query | 35.43 kB | TanStack Query libraries |
| index | 44.55 kB | Main application code and shared dependencies |
| Users | 4.17 kB | Users page |
| UserDetail | 1.00 kB | User detail page |
| Login | 0.67 kB | Login page |
| Home | 0.63 kB | Home page |
| Profile | 0.42 kB | Profile page |
| NotFound | 0.38 kB | Not found page |

Other generated chunks include the useUsers module and Rolldown runtime.

## 4. Bundle Analysis

The three largest output chunks are:

1. react-vendor – 218.79 kB
2. index – 44.55 kB
3. query – 35.43 kB

The React vendor chunk is the largest because it contains React and related dependencies. The query chunk contains TanStack Query dependencies.

Further optimization could focus on reducing unnecessary dependencies and reviewing large third-party libraries.

## 5. Webpack Equivalent Configuration

A similar vendor splitting configuration in Webpack would be:

```js
module.exports = {
  entry: './src/main.jsx',
  output: {
    filename: '[name].[contenthash].js',
    clean: true,
  },
  optimization: {
    splitChunks: {
      chunks: 'all',
    },
  },
};
```

## 6. Caching Strategy

Content-hashed filenames allow browsers to cache unchanged JavaScript assets for a long time.

When a file's content changes, its hash changes, so the browser downloads the updated file. HTML should be revalidated so it references the latest asset filenames.

## 7. Why Vite Development Is Faster Than Webpack

Vite uses native ES modules during development and serves modules on demand instead of bundling the entire application upfront. This makes development startup and Hot Module Replacement faster.

## 8. Why Tree-Shaking Requires ES Modules

ES modules use static import and export statements. This allows the bundler to analyze which exports are used and remove unused code during production builds.

## 9. Why Vendor Chunks Improve Caching

Vendor chunks separate third-party libraries from application code. When application code changes but vendor dependencies remain unchanged, browsers can reuse cached vendor files instead of downloading them again.

## 10. Screenshots

- Bundle treemap: `screenshots/bundle-treemap.png`
- Network lazy-loading proof: `screenshots/network-lazy-users.png`


### 1. Why does Vite dev start faster than Webpack?

Vite starts faster because it uses native ES modules (ESM) in the browser during development. It serves source files on demand instead of bundling the entire application before starting the dev server. This reduces startup time.

### 2. What does tree-shaking need from your code?

Tree-shaking works best with ES modules (ESM), which use static `import` and `export` statements. This allows the bundler to identify unused exports and remove dead code from the production bundle.

### 3. Why do vendor chunks help with caching?

Vendor chunks separate third-party libraries from application code. Since dependencies usually change less frequently than application code, browsers can cache vendor files for longer. When application code changes, the browser can reuse the cached vendor chunks instead of downloading them again.