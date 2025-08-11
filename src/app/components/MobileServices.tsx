import Image from "next/image";
import ServicesCard from "./ServicesCard";

function MobileServices() {
  return (
    <section>
      <div id="service-list" className="grid max-sm:grid-cols-1">
        {/* Pic 1 */}
        {/* <div className="relative w-full h-full min-h-60">
          <Image
            src="/assets/mobile/transform.jpg"
            fill
            alt="service"
            className="object-cover"
          ></Image>
        </div> */}
        {/* Service1 */}
        <ServicesCard
          title="Transform Your Brand"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam
        blanditiis, natus obcaecati sapiente, eligendi saepe nesciunt aliquam
        minus"
          cta="LEARN MORE"
          url="https://google.com"
        ></ServicesCard>

        {/* Pic 2 */}
        <div className="relative w-full h-full min-h-60">
          <Image
            src="/assets/desktop/standout.jpg"
            fill
            alt="service"
            className="object-cover"
          ></Image>
        </div>
        {/* Service 2 */}
        <ServicesCard
          title="Stand Out to The Right Audience"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam
        blanditiis, natus obcaecati sapiente, eligendi saepe nesciunt aliquam
        minus"
          cta="LEARN MORE"
          url="https://google.com"
        ></ServicesCard>

        {/* Pic 2  */}

        {/* Pic1 */}
        <div className="relative w-full h-full">
          <Image
            src="/assets/desktop/transform.jpg"
            fill
            alt="service"
            className="object-cover"
          ></Image>
        </div>
        {/* Pic 2 */}
        <div className="relative w-full min-h-120">
          <Image
            src="/assets/desktop/cherry.jpg"
            fill
            alt="service"
            className="object-cover object-top brightness-80"
          ></Image>
          <div className="absolute text-center top-3/4 xl:top-[80%] 2xl:top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4">
            <p className="font-fraunces text-3xl 2xl:text-4xl font-extrabold text-[#23303eff] 2xl:text-white">
              Graphic Design
            </p>
            <p className="mt-5 2xl:mt-20 font-barlow font-semibold text-[#23303eff] 2xl:text-white 2xl:text-xl">
              Great Design makes you memorable. We deliver artwork that
              underscores your brand message and captures potential clients'
              attention.
            </p>
          </div>
        </div>
        {/* Service 2 */}

        {/* Service and Pic 3 */}

        {/* Service and Pic 4 */}
        <div className="relative w-full h-full min-h-120">
          <Image
            src="/assets/desktop/photography.jpg"
            fill
            alt="service"
            className="object-cover object-top brightness-80"
          ></Image>
          <div className="absolute text-center top-3/4 xl:top-[80%] 2xl:top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4">
            <p className="font-fraunces text-3xl 2xl:text-4xl font-extrabold text-[#23303eff] 2xl:text-white">
              Photography
            </p>
            <p className="mt-5 2xl:mt-20 font-barlow font-semibold text-[#23303eff] 2xl:text-white 2xl:text-xl">
              Increase your credibility by getting the most stunning, high
              quality photos that improve your business image
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MobileServices;
