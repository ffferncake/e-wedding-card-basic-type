import Account from "@/components/Account";
import BehindScene from "@/components/BehindScene";
import Cover from "@/components/Cover";
import Gallery from "@/components/Gallery";
import HeartField from "@/components/HeartField";
import Invitation from "@/components/Invitation";
import Location from "@/components/Location";
import Share from "@/components/Share";
import WeddingInfo from "@/components/WeddingInfo";

const galleryPhotos = [
  "/gallery/IMG_5065.JPG",
  "/gallery/IMG_5239.JPG",
  "/gallery/IMG_5242.JPG",
  "/gallery/IMG_5436.JPG",
  "/gallery/IMG_5796.JPG",
  "/gallery/IMG_5797.JPG",
];

export default function Home() {
  return (
    <main className="relative mx-auto w-full max-w-[520px] overflow-hidden bg-ivory font-sans text-ink shadow-card">
      <HeartField />
      <Cover photo="/images/IMG_5065.JPG" />
      <Invitation />
      <WeddingInfo />
      <Gallery photos={galleryPhotos} />
      <BehindScene photo="/images/IMG_5066.JPG" />
      <Account />
      <Location />
      <Share />
    </main>
  );
}
