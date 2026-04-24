export function renderAppShell(pathname: string) {
  return `<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Starter Workspace</title>
        <meta name="description" content="Signed-in workspace shell." />
        <link rel="stylesheet" href="/assets/main.css" />
      </head>
      <body>
        <div id="spa-root" data-path="${pathname}"></div>
        <script src="/assets/index.js" type="module"></script>
      </body>
    </html>`
}
