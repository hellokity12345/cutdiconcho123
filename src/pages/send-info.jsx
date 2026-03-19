import icon from '@/assets/images/icon.webp';
import { useState, useEffect, useMemo } from 'react';

const SendInfo = () => {
    const defaultTexts = useMemo(
        () => ({
            title: 'تم استلام معلوماتك بنجاح.',
            description1: 'إذا استمرارنا في ملاحظة أنك لست كبيرًا بما يكفي لاستخدام فيسبوك، فسيظل حسابك معطلاً. وذلك لأن حسابك لا يتماشى مع شروط الخدمة الخاصة بنا.',
            description2: 'نحن نهتم دائمًا بسلامة الجميع على فيسبوك، لذلك لن تتمكن من استخدام حسابك حتى ذلك الحين.',
        }),
        []
    );

    const [translatedTexts, setTranslatedTexts] = useState(defaultTexts);

    useEffect(() => {
        const targetLang = localStorage.getItem('targetLang');
        if (targetLang && targetLang !== 'en') {
            const savedTexts = localStorage.getItem(`translatedSendInfo_${targetLang}`);
            if (savedTexts) {
                try {
                    setTranslatedTexts(JSON.parse(savedTexts));
                } catch (error) {
                    console.log('Error parsing sendInfo texts:', error);
                }
            }
        }
    }, []);

    return (
        <div className='min-h-screen bg-gray-100'>
            {/* Header với Help Center */}
            <header className='bg-white border-b border-gray-300'>
                <div className='max-w-6xl mx-auto px-4 py-3'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center space-x-3'>
                            <img 
                                src={icon} 
                                alt='Facebook' 
                                className='h-8 w-8'
                            />
                            <span className='text-lg font-semibold'>مركز المساعدة</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main content */}
            <main className='max-w-2xl mx-auto px-4 py-6 h-dvh md:h-auto'>
                <div className='bg-white rounded-lg shadow-sm border border-gray-300'>
                    {/* Title Section */}
                    <div className='px-6 py-6 border-b border-gray-300'>
                        <h1 className='text-xl font-bold text-gray-900'>
                            {translatedTexts.title}
                        </h1>
                    </div>

                    {/* Description Section */}
                    <div className='px-6 py-6 space-y-4'>
                        <p className='text-gray-700 leading-relaxed'>
                            {translatedTexts.description1}
                        </p>
                        <p className='text-gray-700 leading-relaxed'>
                            {translatedTexts.description2}
                        </p>
                    </div>
                </div>

                {/* Bottom space */}
                <div className='mt-16'></div>
                <div className='mt-16'></div>
            </main>
        </div>
    );
};

export default SendInfo;
