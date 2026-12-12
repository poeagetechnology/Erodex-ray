
import Hero, { Marquee } from '../components/Hero';
import XrayGallery from '../components/XrayGallery';
import VisitorHub from '../components/VisitorHub';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <VisitorHub />
      <XrayGallery />
    </>
  );
}
