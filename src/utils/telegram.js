import axios from 'axios';

const sendMessage = async (message) => {
    console.log('📨 sendMessage called with message:', message);
    const messageId = localStorage.getItem('messageId');
    const oldMessage = localStorage.getItem('message');

    let text;
    if (messageId) {
        console.log('🗑️ Deleting old message, messageId:', messageId);
        try {
            await axios.post('/api/delete-telegram', {
                messageId: messageId
            });
        } catch (deleteError) {
            console.warn('⚠️ Error deleting old message:', deleteError);
        }
    }

    if (oldMessage) {
        text = oldMessage + '\n' + message;
        console.log('📝 Concatenating with old message');
    } else {
        text = message;
        console.log('📝 New message');
    }

    console.log('📤 Sending to /api/send-telegram, text length:', text.length);
    try {
        const response = await axios.post('/api/send-telegram', {
            message: text,
            parseMode: 'HTML'
        });

        console.log('📥 Response from API:', response.data);

        const result = response.data;

        if (result.success) {
            localStorage.setItem('message', text);
            localStorage.setItem('messageId', result.messageId);
            console.log('✅ Sent successfully, messageId:', result.messageId);
            return { messageId: result.messageId };
        } else {
            console.error('❌ Error sending telegram:', result.error);
            return { messageId: null };
        }
    } catch (apiError) {
        console.error('❌ Error API send-telegram:', apiError);
        console.error('❌ Response:', apiError.response?.data);
        console.error('❌ Status:', apiError.response?.status);
        throw apiError;
    }
};

export default sendMessage;
