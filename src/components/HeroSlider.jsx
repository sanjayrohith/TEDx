import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';
import Button from './Button';
import { siteConfig } from '../data/siteConfig';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

const HeroSlider = () => {
  return (
    <section className="welcome-area">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        loop={true}
        className="welcome-slides"
      >
        <SwiperSlide>
          <div className="single-welcome-slide bg-img bg-overlay">
            <div className="bg-container h-100 bg-img">
              <div className="row h-100 align-items-center">
                <div className="col-12 d-flex justify-content-center align-items-center p-5">
                  <div className="welcome-text text-left w-50">
                    <motion.h2
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      id="main-head"
                    >
                      We Share <span style={{ color: '#eb0028' }}>ideas</span> worth spreading
                    </motion.h2>
                    <motion.h6
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                    >
                      Chennai Institute of Technology
                    </motion.h6>
                    <motion.div
                      className="hero-btn-group"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.7 }}
                    >
                      <Button href={siteConfig.registrationUrl} external>
                        Register Now
                      </Button>
                    </motion.div>
                  </div>
                  <div className="welcome-text w-50">
                    <motion.img
                      src="/img/core-img/tedxdeisgn.svg"
                      alt="TEDx Design"
                      className="tedx-img"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      {/* Scroll Icon */}
      <div className="icon-scroll" id="scrollDown"></div>
    </section>
  );
};

export default HeroSlider;
