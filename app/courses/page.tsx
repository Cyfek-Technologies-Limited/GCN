import Link from 'next/link'
import { SiteFrame } from '../../components/site-frame'

const courses = [
  { id: 'content-marketing', instructor: 'Gift Arku', title: 'Content Marketing Class', image: '/gcn/media/masterclass/content-marketing-gift-arku.jpeg', preview: 'https://greatconversationnetwork.com/wp-content/themes/gcn-network-theme/assets/videos/Content-Marketing-Promo-Video.mp4', description: 'Build content strategies that attract attention, earn trust and drive business growth.', enroll: 'https://paystack.shop/pay/6v9owzz29t' },
  { id: 'fundraising', instructor: 'Osita Uche James', title: 'Fundraising Class', image: '/gcn/media/masterclass/fundraising-course.jpeg', preview: 'https://greatconversationnetwork.com/wp-content/themes/gcn-network-theme/assets/videos/Fundraising-Promo-Video.mp4', description: 'Prepare your business, structure deals, engage investors and raise capital.', enroll: 'https://paystack.shop/pay/8f0q4jwaq8' },
  { id: 'brand-strategy', instructor: 'Mr. Cyril Nwaoha', title: 'Brand Strategy Class', image: '/gcn/media/masterclass/2353t4-973x1024.webp', preview: 'https://greatconversationnetwork.com/wp-content/themes/gcn-network-theme/assets/videos/Brand-Strategy-Promo-Video.mp4', description: 'Turn consumer insight into powerful campaign ideas and communication that drives impact.', enroll: 'https://paystack.shop/pay/-btjud6sa1' },
  { id: 'brand-story', instructor: 'Chiamaka Udechukwu', title: 'Brand Story Class', image: '/gcn/media/masterclass/image-973x1024.jpeg', preview: 'https://greatconversationnetwork.com/wp-content/themes/gcn-network-theme/assets/videos/Brand-Story-Promo-Video.mp4', description: 'Create authentic stories that sharpen positioning and build lasting brand value.', enroll: 'https://paystack.shop/pay/275m3jn91a' },
  { id: 'business-systems', instructor: 'Ayo Adisa', title: 'Business Systems Class', image: '/gcn/media/masterclass/business-800.jpg', preview: 'https://greatconversationnetwork.com/wp-content/uploads/2026/09/Business-System-Promo-Video.mp4', description: 'Build repeatable systems that improve efficiency, accountability and scalability.', enroll: 'https://paystack.shop/pay/iihcoko811' },
]

export default function CoursesPage() {
  return <SiteFrame pathname="/courses">
    <main>
      <section className="bg-neutral-900 u-section-padding-top u-section-padding-bottom"><div className="container bm-container-md"><h1 className="h2 text-neutral-50 vc-h1 mb-3">All Courses</h1><p className="text-neutral-200">Browse GCN’s masterclasses and select a course for details, pricing, and a preview.</p></div></section>
      <section className="bg-neutral-900 u-section-padding-bottom"><div className="container bm-container-md"><div className="align-items-xs-center d-flex flex-column flex-xs-row justify-content-between vc-carousel__header"><h2 className="mb-0 vc-h2 position-relative text-white">GCN Masterclass</h2></div></div>
        <div className="vc-carousel-wrapper"><div className="vc-carousel vc-carousel--pages-3 vc-carousel--posters u-section-margin-top" data-controller="carousel"><ul className="vc-carousel__list position-relative mb-0">
          {courses.map(course => <li className="position-relative vc-carousel__list__item" key={course.id}>
            <a className="vc-poster position-relative" id={course.id} href={`/courses#${course.id}`} data-preview={course.preview} data-masterclass-card aria-haspopup="dialog" data-turbo="false" data-description={course.description} data-original-price="₦120,000" data-price="₦60,000" data-sale="50% off" data-enroll={course.enroll}>
              <div className="vc-poster__background"><picture><img alt="" src={course.image}/></picture></div><div className="vc-poster__copy"><h2 className="vc-poster__title mb-0 text-tertiary">{course.instructor}</h2><p className="vc-poster__subtitle text-neutral-250 font-xs mt-2 mt-md-3 mb-0">{course.title}</p></div>
            </a>
          </li>)}
        </ul><div className="vc-carousel__controls"><button className="btn btn-chevron vc-carousel__controls--previous" type="button" aria-label="Previous courses"><span aria-hidden="true">‹</span></button><button className="btn btn-chevron vc-carousel__controls--next" type="button" aria-label="Next courses"><span aria-hidden="true">›</span></button></div></div></div>
      </section>
      <section className="bg-neutral-900 u-section-padding-bottom u-scroll-margin-top" id="section-pricing-options"><div className="container bm-container-md"><h2 className="h2 vc-h2 text-neutral-50">Pricing</h2><p className="text-neutral-200">Ask GCN about course availability and current pricing.</p><Link className="btn btn-primary" href="/?enquiry=masterclass#contact">Enquire about a masterclass</Link></div></section>
      <dialog id="gcn-masterclass-dialog" aria-labelledby="gcn-masterclass-title"><div className="gcn-masterclass-dialog__content">
        <form method="dialog" data-turbo="false"><button className="gcn-masterclass-dialog__close" aria-label="Close course details" autoFocus>×</button></form>
        <div className="gcn-masterclass-dialog__media"><img data-masterclass-portrait alt=""/><span className="gcn-masterclass-dialog__sale" data-masterclass-sale/><button className="gcn-masterclass-dialog__preview" type="button" data-masterclass-play>Watch Preview</button><video controls playsInline preload="none" aria-label="Course preview" tabIndex={0} hidden/></div>
        <p className="gcn-masterclass-dialog__instructor" data-masterclass-instructor/><h2 id="gcn-masterclass-title" className="gcn-masterclass-dialog__title" data-masterclass-title/><p className="gcn-masterclass-dialog__description" data-masterclass-description/><p><del className="gcn-masterclass-dialog__old-price" data-masterclass-original-price/><strong className="gcn-masterclass-dialog__price" data-masterclass-price/></p><a className="gcn-masterclass-dialog__enroll" data-masterclass-enroll data-turbo="false" target="_blank" rel="noopener noreferrer">Enroll Now</a>
      </div></dialog>
    </main>
  </SiteFrame>
}
