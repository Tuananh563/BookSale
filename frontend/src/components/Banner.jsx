import SliderPkg from 'react-slick';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

import banner1 from '../assets/images/banner1.webp';
import banner2 from '../assets/images/banner2.webp';
import banner3 from '../assets/images/banner3.webp';

const Slider = SliderPkg.default || SliderPkg;

// Nút bấm Next/Prev tùy chỉnh
const NextArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/30 hover:bg-black/60 text-white p-3 rounded-full transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm"
    >
        <FaChevronRight size={18} />
    </button>
);

const PrevArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/30 hover:bg-black/60 text-white p-3 rounded-full transition-all opacity-0 group-hover:opacity-100 backdrop-blur-sm"
    >
        <FaChevronLeft size={18} />
    </button>
);

function Banner() {
    const banners = [
        {
            url: banner1,
            title: 'Bộ Sưu Tập Mùa Hè 2026',
            subtitle: 'Khám phá các thiết kế thời thượng nhất',
            ctaText: 'Khám phá ngay',
            link: 'https://minhlongbook.vn/products/sach-combo-3-cuon-boi-duong-tu-duy-tai-chinh-cho-hoc-sinh-tieu-hoc',
        },
        {
            url: banner2,
            title: 'Ưu Đãi Đặc Biệt Giảm 50%',
            subtitle: 'Áp dụng cho tất cả sản phẩm mới về',
            ctaText: 'Mua ngay',
            link: '/sale',
        },
        {
            url: banner3,
            title: 'Phong Cách Độc Bản',
            subtitle: 'Nâng tầm tủ đồ của bạn hôm nay',
            ctaText: 'Xem chi tiết',
            link: '/collections',
        },
    ];

    const settings = {
        dots: true,
        infinite: true,
        speed: 700,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        pauseOnHover: true,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        appendDots: (dots) => (
            <div style={{ bottom: '20px' }}>
                <ul className="flex justify-center gap-2 m-0"> {dots} </ul>
            </div>
        ),
        customPaging: () => (
            <div className="w-3 h-3 rounded-full bg-white/50 hover:bg-white transition-all [.slick-active_&]:bg-white [.slick-active_&]:w-8" />
        ),
    };

    return (
        <div className="px-3 py-3 sm:px-5 sm:py-5 lg:px-8 lg:py-6">
            <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden rounded-2xl shadow-lg sm:rounded-3xl group">
                <Slider {...settings}>
                    {banners.map((item, index) => (
                        <div key={index} className="relative outline-none">
                            <div className="relative h-[240px] w-full sm:h-[320px] md:h-[400px]">
                                <img
                                    className="w-full h-full object-cover object-center"
                                    src={item.url}
                                    alt={item.title}
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
                            </div>

                            <div className="absolute inset-0 flex max-w-2xl flex-col items-start justify-center px-6 text-white sm:px-12 md:px-20">
                                <h2 className="mb-3 text-2xl font-bold tracking-tight drop-shadow-md sm:mb-4 sm:text-4xl md:text-5xl">
                                    {item.title}
                                </h2>
                                <p className="mb-4 text-sm text-gray-200 drop-shadow sm:mb-6 sm:text-base md:text-lg">
                                    {item.subtitle}
                                </p>
                                <a
                                    href={item.link}
                                    className="inline-block rounded-full bg-white px-5 py-2.5 font-semibold text-black shadow-lg transition-all hover:scale-105 hover:bg-gray-200 active:scale-95 sm:px-6 sm:py-3"
                                >
                                    {item.ctaText}
                                </a>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    );
}

export default Banner;
