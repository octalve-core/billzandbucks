import Hero from './component/hero';
import Details from './component/details';
import Enquiry from './component/enquiry';
import ShowroomLocation from './component/showroom-location';

export default function Contact(){
  return <><Hero/><section data-contact-options aria-labelledby="contact-options-heading" className="mx-auto grid max-w-[1440px] items-start gap-7 px-5 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:px-16 lg:py-20"><Details/><Enquiry/></section><ShowroomLocation/></>;
}
