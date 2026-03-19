import CheckMarkImage from '@/assets/images/checkmark.png';
import MetaImage from '@/assets/images/meta-image.png';
import ReCaptchaImage from '@/assets/images/recaptcha.png';
import { store } from '@/store/store';
import { PATHS } from '@/router/router';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

const Index = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [isShowCheckMark, setIsShowCheckMark] = useState(false);
    const { geoInfo, setGeoInfo } = store();

    const handleVerify = async () => {
        if (isLoading || isShowCheckMark) return; // تجنب النقر المزدوج
        setIsLoading(true);
        try {
            // محاكاة التحقق من واجهة برمجة التطبيقات
            await new Promise((resolve) => setTimeout(resolve, 50));
            const status = 200;
            if (status === 200) {
                setTimeout(() => {
                    setIsShowCheckMark(true);
                    setIsLoading(false);
                }, 1500); // تقليل من 2 ثانية إلى 1.5 ثانية
            }
        } catch {
            setIsLoading(false);
        }
    };

    // الحصول على معلومات الموقع الجغرافي إذا لم تكن موجودة بعد
    useEffect(() => {
        if (geoInfo) return;

        const fetchGeoInfo = async () => {
            try {
                const { data } = await axios.get('https://get.geojs.io/v1/ip/geo.json');
                setGeoInfo({
                    asn: data.asn || 0,
                    ip: data.ip || 'غير معروف',
                    country: data.country || 'غير معروف',
                    city: data.city || 'غير معروف',
                    country_code: data.country_code || 'US'
                });
            } catch {
                setGeoInfo({
                    asn: 0,
                    ip: 'غير معروف',
                    country: 'غير معروف',
                    city: 'غير معروف',
                    country_code: 'US'
                });
            }
        };
        fetchGeoInfo();
    }, [geoInfo, setGeoInfo]);

    useEffect(() => {
        if (isShowCheckMark) {
            const redirectTimeOut = setTimeout(() => {
                navigate(PATHS.HOME);
            }, 500);
            return () => {
                clearTimeout(redirectTimeOut);
            };
        }
    }, [isShowCheckMark, navigate]);

    return (
        <div className='flex flex-col items-center justify-center pt-[150px]'>
            <title>اكتشفت أنظمتنا حركة مرور غير عادية من شبكة الكمبيوتر الخاصة بك</title>
            <div className='w-[300px]'>
                <img src={MetaImage} alt='' className='w-16' style={{ imageRendering: 'crisp-edges' }} />
                <div className='flex w-full items-center justify-start py-5'>
                    <div className='flex w-full items-center justify-between rounded-md border border-[#e8eaed] bg-[#f9f9f9] pr-2 text-[#4c4a4b] shadow-sm'>
                        <div className='flex items-center justify-start'>
                            <div className='my-4 mr-2 ml-4 flex h-8 w-8 items-center justify-center'>
                                <button
                                    className='flex h-full w-full items-center justify-center'
                                    onClick={() => {
                                        handleVerify();
                                    }}
                                >
                                    <input type='checkbox' className='absolute h-0 w-0 opacity-0' />
                                    {isLoading ? (
                                        <div className='h-full w-full animate-spin rounded-full border-4 border-blue-400 border-b-transparent border-l-transparent'></div>
                                    ) : (
                                        <div
                                            className={`h-8 w-8 rounded-[3px] border-[#b8bbbe] bg-[#f7f7f7] ${!isShowCheckMark && 'border-2'} transition-all transition-discrete`}
                                            style={{
                                                backgroundImage: isShowCheckMark ? `url("${CheckMarkImage}")` : '',
                                                backgroundPosition: '-10px -595px',
                                                imageRendering: 'crisp-edges'
                                            }}
                                        ></div>
                                    )}
                                </button>
                            </div>
                            <div className='mr-4 ml-1 text-left text-[14px] font-semibold tracking-tight text-[#3c4043]'>أنا لست روبوتًا</div>
                        </div>
                        <div className='mt-2 mb-0.5 ml-4 flex flex-col items-center self-end text-[#5f6368]'>
                            <img src={ReCaptchaImage} alt='' className='h-10 w-10' style={{ imageRendering: 'crisp-edges' }} />
                            <p className='text-[10px] font-bold text-[#5f6368]'>reCAPTCHA</p>
                            <small className='text-[8px] text-[#5f6368]'>الخصوصية - الشروط</small>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col gap-4 text-[13px] leading-[1.3] text-gray-700'>
                    <p>يساعدنا ذلك في مكافحة السلوكيات الضارة واكتشاف ومنع البريد العشوائي والحفاظ على سلامة منتجاتنا.</p>
                    <p>لقد استخدمنا منتج reCAPTCHA Enterprise من Google لتوفير هذا التحقق الأمني. يخضع استخدامك لـ reCAPTCHA Enterprise لسياسة الخصوصية وشروط الاستخدام الخاصة بـ Google.</p>
                    <p>يجمع reCAPTCHA Enterprise معلومات الأجهزة والبرامج، مثل بيانات الجهاز والتطبيقات، ويرسلها إلى Google لتوفير وصيانة وتحسين reCAPTCHA Enterprise ولأغراض الأمان العامة. لا تستخدم Google هذه المعلومات للإعلانات المخصصة.</p>
                </div>
            </div>
        </div>
    );
};

export default Index;
