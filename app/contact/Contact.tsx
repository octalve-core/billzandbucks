import Hero from './component/hero';
import Details from './component/details';
import Enquiry from './component/enquiry';
export default function Contact() { return <><Hero/><section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16 lg:py-20"><Details/><Enquiry/></section></>; }
