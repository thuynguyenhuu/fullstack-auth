import type { ReactNode } from 'react';

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <header>/* Add nav here */</header>
      <main>{children}</main>
      <footer>/* Add footer here */</footer>
    </>
  );
};

export default Layout;