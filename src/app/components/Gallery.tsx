import Image from "next/image";

function Gallery() {
  return (
    <section>
      {/* Dekstop Gallery */}
      <div id="desktop-gallery" className="grid grid-cols-4 max-lg:hidden">
        <div className="w-full h-full min-h-100 relative">
          <Image
            src="/assets/desktop/milkbottles.jpg"
            fill
            alt="gallery"
            className="object-cover"
          ></Image>
        </div>
        <div className="w-full h-full min-h-100 relative">
          <Image
            src="/assets/desktop/orange.jpg"
            fill
            alt="gallery"
            className="object-cover"
          ></Image>
        </div>
        <div className="w-full h-full min-h-100 relative">
          <Image
            src="/assets/desktop/cone.jpg"
            fill
            alt="gallery"
            className="object-cover"
          ></Image>
        </div>
        <div className="w-full h-full min-h-100 relative">
          <Image
            src="/assets/desktop/sugarcubes.jpg"
            fill
            alt="gallery"
            className="object-cover"
          ></Image>
        </div>
      </div>
      {/* Mobile Gallery */}
      <div id="mobile-gallery" className="grid grid-cols-2 lg:hidden">
        <div className="min-h-50 md:min-h-80 relative">
          <Image
            src="/assets/mobile/milkbottles.jpg"
            fill
            alt="gallery"
            className="object-cover"
          ></Image>
        </div>
        <div className="min-h-50 md:min-h-80 relative">
          <Image
            src="/assets/mobile/orange.jpg"
            fill
            alt="gallery"
            className="object-cover"
          ></Image>
        </div>
        <div className="min-h-50 md:min-h-80 relative">
          <Image
            src="/assets/mobile/cone.jpg"
            fill
            alt="gallery"
            className="object-cover"
          ></Image>
        </div>
        <div className="min-h-50 md:min-h-80 relative">
          <Image
            src="/assets/mobile/sugarcubes.jpg"
            fill
            alt="gallery"
            className="object-cover"
          ></Image>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
