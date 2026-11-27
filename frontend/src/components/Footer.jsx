import {
    BookOpen,
    ChevronRight,
    Headphones,
    Info,
    Mail,
    MapPin,
    Phone,
    RotateCcw,
    ShieldCheck,
    Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const categoryLinks = [
    'Sách văn học',
    'Sách kỹ năng sống',
    'Sách thiếu nhi',
    'Sách kinh tế',
    'Sách khoa học',
    'Sách giáo dục',
    'Sách ngoại ngữ',
    'Sách khác',
];

const aboutLinks = ['Giới thiệu', 'Tin tức', 'Khuyến mãi', 'Tuyển dụng', 'Liên hệ'];

function Footer() {
    return (
        <footer className="site-footer">
            <div className="site-footer__main">
                <div className="footer-brand">
                    <Link to="/" className="footer-brand__logo" aria-label="Trang chủ BookStore">
                        <img src="/book-logo.png" alt="" />
                        <span>
                            <strong>
                                Book'<span>AnhTuan</span>
                            </strong>
                            <small>Tri thức tạo nên tương lai</small>
                        </span>
                    </Link>
                    <p>
                        Cùng Book'AnhTuan khám phá thế giới tri thức với hàng ngàn đầu sách hay, đa dạng thể loại và
                        dịch vụ chuyên nghiệp.
                    </p>

                    <h3>
                        <Mail size={20} /> Đăng ký nhận bản tin
                    </h3>
                    <p className="footer-newsletter__hint">Nhận ngay thông tin khuyến mãi và sách mới nhất!</p>
                    <form className="footer-newsletter" onSubmit={(event) => event.preventDefault()}>
                        <input type="email" placeholder="Nhập email của bạn" aria-label="Email nhận bản tin" />
                        <button type="submit">Đăng ký</button>
                    </form>

                    <div className="footer-socials" aria-label="Mạng xã hội">
                        <a href="#" aria-label="Facebook" className="footer-brand-icon">
                            f
                        </a>
                        <a href="#" aria-label="YouTube" className="footer-brand-icon">
                            ▶
                        </a>
                        <a href="#" aria-label="Instagram" className="footer-brand-icon">
                            ◎
                        </a>
                        <a href="#" aria-label="TikTok" className="footer-brand-icon">
                            ♪
                        </a>
                    </div>
                </div>

                <div className="footer-column">
                    <h2>
                        <BookOpen size={25} /> Danh mục
                    </h2>
                    <ul>
                        {categoryLinks.map((label) => (
                            <li key={label}>
                                <Link to="/">
                                    <span>{label}</span>
                                    <ChevronRight size={16} />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer-column footer-support">
                    <h2>
                        <Headphones size={25} /> Hỗ trợ khách hàng
                    </h2>
                    <ul className="footer-support__list">
                        <li>
                            <Phone size={20} />
                            <span>
                                <strong>Hotline: 1900 2004</strong>
                                <small>(8h00 - 22h00)</small>
                            </span>
                        </li>
                        <li>
                            <Mail size={20} />
                            <span>
                                <strong>Email: BookAnhTuan.vn</strong>
                            </span>
                        </li>
                        <li>
                            <MapPin size={20} />
                            <span>
                                <strong>
                                    Địa chỉ: U03 - L22, kđt Đô Nghĩa, Yên Nghĩa, Hà Đông
                                    <br />
                                    Long Biên, Hà Nội
                                </strong>
                            </span>
                        </li>
                        <li>
                            <Truck size={20} />
                            <span>
                                <strong>Chính sách giao hàng</strong>
                            </span>
                        </li>
                        <li>
                            <RotateCcw size={20} />
                            <span>
                                <strong>Chính sách đổi trả</strong>
                            </span>
                        </li>
                        <li>
                            <ShieldCheck size={20} />
                            <span>
                                <strong>Bảo mật thông tin</strong>
                            </span>
                        </li>
                    </ul>
                </div>

                <div className="footer-column footer-about">
                    <h2>
                        <Info size={25} /> Về chúng tôi
                    </h2>
                    <ul>
                        {aboutLinks.map((label) => (
                            <li key={label}>
                                <Link to="/">
                                    <span>{label}</span>
                                    <ChevronRight size={16} />
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="footer-books" aria-hidden="true">
                        <span className="footer-spark footer-spark--one">✦</span>
                        <span className="footer-spark footer-spark--two">✦</span>
                        <div className="footer-plant">
                            <i className="leaf leaf--one" />
                            <i className="leaf leaf--two" />
                            <i className="leaf leaf--three" />
                            <i className="leaf leaf--four" />
                            <b />
                        </div>
                        <div className="book-stack">
                            <i className="book-stack__top" />
                            <i className="book-stack__middle" />
                            <i className="book-stack__bottom" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="site-footer__bottom">
                <div className="footer-bottom__inner">
                    <div className="footer-copyright">
                        <span>© 2026 BookStore. All rights reserved.</span>
                        <i />
                        <span>Đồng hành cùng bạn trên hành trình tri thức</span>
                    </div>
                    <div className="footer-payments">
                        <b className="payment-visa">VISA</b>
                        <b className="payment-master">
                            <i />
                            <i />
                        </b>
                        <b className="payment-momo">
                            mo
                            <br />
                            mo
                        </b>
                        <b className="payment-zalo">
                            Zalo
                            <br />
                            Pay
                        </b>
                    </div>
                    <div className="footer-bottom__social">
                        <i />
                        <span>Kết nối với chúng tôi:</span>
                        <a href="#" aria-label="Facebook" className="footer-brand-icon">
                            f
                        </a>
                        <a href="#" aria-label="YouTube" className="footer-brand-icon">
                            ▶
                        </a>
                        <a href="#" aria-label="Instagram" className="footer-brand-icon">
                            ◎
                        </a>
                        <a href="#" aria-label="TikTok" className="footer-brand-icon">
                            ♪
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
