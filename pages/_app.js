import '../styles/globals.css';
import ShellLayout from '../components/ShellLayout';

export default function App({ Component, pageProps }) {
  return (
    <ShellLayout>
      <Component {...pageProps} />
    </ShellLayout>
  );
}
