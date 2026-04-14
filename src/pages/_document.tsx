import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body className="antialiased">
        <div className="flex flex-row">
          <div className="flex h-screen w-1/6 items-center justify-center bg-zinc-100 text-center text-sm text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
            <p>
              This is a sidebar. You can put your navigation here or any other
              content you want.
            </p>
          </div>
          <div className=" h-screen w-5/6  bg-zinc-50  text-sm text-zinc-500 dark:bg-black dark:text-zinc-400">
            <Main />
            <NextScript />
          </div>
        </div>
      </body>
    </Html>
  );
}
