// COMPLETE MENU DATA WITH ALL CATEGORIES
const categories = {
    'ROTI / BREAD': [
        { name: 'Telachi Mothi Poli', price: 150, priceDisplay: '₹ 150', nameMR: 'तेलाची मोठी पोळी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Fulka Roti', price: 160, priceDisplay: '₹ 160', nameMR: 'फुलका रोटी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Ajwain Puri', price: 180, priceDisplay: '₹ 180', nameMR: 'अजवाइन पुरी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Jowar Bhakri', price: 190, priceDisplay: '₹ 190', nameMR: 'ज्वारी भाकर', suggestions: { 20: '4 Kg', 40: '6 kg', 50: '7 kg' } }
    ],
    'RICE': [
        { name: 'Sada Rice', price: 110, priceDisplay: '₹ 110', nameMR: 'साधा राईस', suggestions: { 20: '4 Kg', 40: '6 kg', 50: '7 kg' } },
        { name: 'Jeera Rice', price: 120, priceDisplay: '₹ 120', nameMR: 'जिरा राईस', suggestions: { 20: '4 Kg', 40: '6 kg', 50: '7 kg' } },
        { name: 'Garlic Rice', price: 130, priceDisplay: '₹ 130', nameMR: 'गार्लिक राईस', suggestions: { 20: '4 Kg', 40: '6 kg', 50: '7 kg' } },
        { name: 'Veg Pulav', price: 160, priceDisplay: '₹ 160', nameMR: 'व्हेज पुलाव', suggestions: { 20: '4 Kg', 40: '6 kg', 50: '7 kg' } },
        { name: 'Masala Bhat', price: 170, priceDisplay: '₹ 170', nameMR: 'मसाला भात', suggestions: { 20: '4 Kg', 40: '6 kg', 50: '7 kg' } },
        { name: 'Moong Dal Khichdi', price: 160, priceDisplay: '₹ 160', nameMR: 'मूंग दाल खिचडी', suggestions: { 20: '4 Kg', 40: '6 kg', 50: '7 kg' } },
        { name: 'Toor Dal Khichdi', price: 180, priceDisplay: '₹ 180', nameMR: 'तुवर दाल खिचडी', suggestions: { 20: '4 Kg', 40: '6 kg', 50: '7 kg' } }
    ],
    'DAL': [
        { name: 'Sadi Dal', price: 160, priceDisplay: '₹ 160', nameMR: 'साधी दाल', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Jeera Dal', price: 160, priceDisplay: '₹ 160', nameMR: 'जिरा दाल', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Dal Tadka', price: 160, priceDisplay: '₹ 160', nameMR: 'दाल तडका', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Dal Palak', price: 170, priceDisplay: '₹ 170', nameMR: 'दाल पालक', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } }
    ],
    'VEG CURRIES': [
        { name: 'Mix Veg Kolhapuri', price: 170, priceDisplay: '₹ 170', nameMR: 'मिक्स व्हेज कोल्हापुरी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Bhendi Masala', price: 210, priceDisplay: '₹ 210', nameMR: 'भेंडी मसाला', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Fanus Curry (Seasonal)', price: 210, priceDisplay: '₹ 210', nameMR: 'फणस करी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Methi Matar Malai', price: 310, priceDisplay: '₹ 310', nameMR: 'मेथी मटर मलाई', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Veg Kofta Curry', price: 300, priceDisplay: '₹ 300', nameMR: 'व्हेज कोफता करी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Malai Kofta', price: 310, priceDisplay: '₹ 310', nameMR: 'मलाई कोफता', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Chole Masala', price: 170, priceDisplay: '₹ 170', nameMR: 'छोले मसाला', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Aloo Chole', price: 170, priceDisplay: '₹ 170', nameMR: 'आलू छोले', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Dal Kanda', price: 190, priceDisplay: '₹ 190', nameMR: 'दाल कांडा', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Aloo Baingan', price: 160, priceDisplay: '₹ 160', nameMR: 'आलू बैंगन', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Baingan Masala', price: 160, priceDisplay: '₹ 160', nameMR: 'बैंगन मसाला', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Dum Aloo', price: 160, priceDisplay: '₹ 160', nameMR: 'दम आलू', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Aloo Gobi Matar', price: 160, priceDisplay: '₹ 160', nameMR: 'आलू गोभी मटर', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Veg Anda Curry', price: 190, priceDisplay: '₹ 190', nameMR: 'व्हेज अंडा करी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Veg Kheema Kasturi', price: 310, priceDisplay: '₹ 310', nameMR: 'व्हेज खीमा कस्तूरी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Veg Kheema Kaleji', price: 320, priceDisplay: '₹ 320', nameMR: 'व्हेज खीमा कलेजी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Patwadi Rassa', price: 190, priceDisplay: '₹ 190', nameMR: 'पटवडी रस्सा', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Baingan Bharta', price: 190, priceDisplay: '₹ 190', nameMR: 'बैंगन भर्ता', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Zunka', price: 210, priceDisplay: '₹ 210', nameMR: 'जुनका', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } }
    ],
    'PANEER ITEMS': [
        { name: 'Paneer Butter Masala', price: 330, priceDisplay: '₹ 330', nameMR: 'पनीर बटर मसाला', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Matar Paneer', price: 330, priceDisplay: '₹ 330', nameMR: 'मटर पनीर', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Kadhai Paneer', price: 330, priceDisplay: '₹ 330', nameMR: 'कढाई पनीर', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Palak Paneer', price: 330, priceDisplay: '₹ 330', nameMR: 'पालक पनीर', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Lacha Paneer', price: 330, priceDisplay: '₹ 330', nameMR: 'लच्छा पनीर', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Paneer Kolhapuri', price: 400, priceDisplay: '₹ 400', nameMR: 'पनीर कोल्हापुरी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } }
    ],
    'NON-VEG ITEMS': [
        { name: 'Mutton Sawji', price: 650, priceDisplay: '₹ 650', nameMR: 'मटण सावजी', suggestions: { 20: '8 Kg', 40: '15 kg', 50: '20 kg' } },
        { name: 'Mutton Masala', price: 700, priceDisplay: '₹ 700', nameMR: 'मटण मसाला', suggestions: { 20: '8 Kg', 40: '15 kg', 50: '20 kg' } },
        { name: 'Bhuna Mutton', price: 700, priceDisplay: '₹ 700', nameMR: 'भूना मटण', suggestions: { 20: '8 Kg', 40: '15 kg', 50: '20 kg' } },
        { name: 'Sawji Khur', price: 1000, priceDisplay: '₹ 1000', nameMR: 'सावजी खूर', suggestions: { 20: '8 Kg', 40: '15 kg', 50: '20 kg' } },
        { name: 'Kheema Kaleji', price: 700, priceDisplay: '₹ 700', nameMR: 'खीमा कलेजी', suggestions: { 20: '8 Kg', 40: '15 kg', 50: '20 kg' } },
        { name: 'Chicken Sawji', price: 450, priceDisplay: '₹ 450', nameMR: 'चिकन सावजी', suggestions: { 20: '8 Kg', 40: '15 kg', 50: '20 kg' } },
        { name: 'Chicken Masala', price: 500, priceDisplay: '₹ 500', nameMR: 'चिकन मसाला', suggestions: { 20: '8 Kg', 40: '15 kg', 50: '20 kg' } },
        { name: 'Butter Chicken', price: 500, priceDisplay: '₹ 500', nameMR: 'बटर चिकन', suggestions: { 20: '8 Kg', 40: '15 kg', 50: '20 kg' } },
        { name: 'Chicken Tikka Masala', price: 500, priceDisplay: '₹ 500', nameMR: 'चिकन टिक्का मसाला', suggestions: { 20: '8 Kg', 40: '15 kg', 50: '20 kg' } },
        { name: 'Anda Curry', price: 200, priceDisplay: '₹ 200', nameMR: 'अंडा करी', suggestions: { 20: '8 Kg', 40: '15 kg', 50: '20 kg' } },
        { name: 'Anda Masala', price: 250, priceDisplay: '₹ 250', nameMR: 'अंडा मसाला', suggestions: { 20: '8 Kg', 40: '15 kg', 50: '20 kg' } }
    ],
    'SNACKS': [
        { name: 'Mattha', price: 130, priceDisplay: '₹ 130', nameMR: 'मठ्ठा', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Boondi Raita', price: 160, priceDisplay: '₹ 160', nameMR: 'बूंदी रायता', suggestions: { 20: '4 Kg', 40: '6 kg', 50: '8 kg' } },
        { name: 'Moong Pakoda', price: 190, priceDisplay: '₹ 190', nameMR: 'मूंग पकोडा', suggestions: { 20: '1 Kg', 40: '3 kg', 50: '4 kg' } },
        { name: 'Kande Bhaje', price: 170, priceDisplay: '₹ 170', nameMR: 'कांदे भाजे', suggestions: { 20: '1 Kg', 40: '3 kg', 50: '4 kg' } },
        { name: 'Mirchi Bhaje', price: 180, priceDisplay: '₹ 180', nameMR: 'मिरची भाजे', suggestions: { 20: '1 Kg', 40: '3 kg', 50: '4 kg' } },
        { name: 'Dahi Vada', price: 230, priceDisplay: '₹ 230', nameMR: 'दही वडा', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Aloo Bonda', price: 260, priceDisplay: '₹ 260', nameMR: 'आलू बोंडा', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Cutlet', price: 270, priceDisplay: '₹ 270', nameMR: 'कटलेट', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Sambar Vadi', price: 300, priceDisplay: '₹ 300', nameMR: 'संभार वडी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Fryums Papad', price: 170, priceDisplay: '₹ 170', nameMR: 'फ्राईम्स पापड', suggestions: { 20: '1 Kg', 40: '2 kg', 50: '4 kg' } }
    ],
    'DESSERTS': [
        { name: 'Moong Dal Halwa', price: 360, priceDisplay: '₹ 360', nameMR: 'मूंग दाल हलवा', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Shrikhand', price: 260, priceDisplay: '₹ 260', nameMR: 'श्रीखंड', suggestions: { 20: '2 Kg', 40: '4 kg', 50: '5 kg' } },
        { name: 'Kheer', price: 260, priceDisplay: '₹ 260', nameMR: 'खीर', suggestions: { 20: '2 Kg', 40: '3 kg', 50: '5 kg' } },
        { name: 'Motichur Ladoo', price: 360, priceDisplay: '₹ 360', nameMR: 'मोतीचूर लाडू', suggestions: { 20: '2 Kg', 40: '3 kg', 50: '5 kg' } },
        { name: 'Besan Barfi', price: 280, priceDisplay: '₹ 280', nameMR: 'बेसन बर्फी', suggestions: { 20: '2 Kg', 40: '3 kg', 50: '5 kg' } },
        { name: 'Puran Poli', price: 240, priceDisplay: '₹ 240', nameMR: 'पूरण पोळी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Khova Poli', price: 340, priceDisplay: '₹ 340', nameMR: 'खोवा पोळी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } }
    ],
    'SWEETS (PIECE-BASED)': [
        { name: 'Gulab Jamun', price: 8, priceDisplay: '₹ 8 / piece', nameMR: 'गुलाब जामून', suggestions: { 20: '20 Pcs', 40: '40 Pcs', 50: '50 Pcs' } },
        { name: 'Cham Cham', price: 8, priceDisplay: '₹ 8 / piece', nameMR: 'चम चम', suggestions: { 20: '20 Pcs', 40: '40 Pcs', 50: '50 Pcs' } },
        { name: 'Rasgulla', price: 8, priceDisplay: '₹ 8 / piece', nameMR: 'रसगुल्ला', suggestions: { 20: '20 Pcs', 40: '40 Pcs', 50: '50 Pcs' } }
    ],
    'SALADS & CHUTNEYS': [
        { name: 'Koshimbir', price: 160, priceDisplay: '₹ 160', nameMR: 'कोशिंबीर', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Green Salad', price: 180, priceDisplay: '₹ 180', nameMR: 'ग्रीन सलाद', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Dal Chutney', price: 120, priceDisplay: '₹ 120', nameMR: 'दाल चटणी', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Thecha', price: 310, priceDisplay: '₹ 310', nameMR: 'ठेचा', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } }
    ],
    'CHINESE ITEMS': [
        { name: 'Veg Noodles', price: 260, priceDisplay: '₹ 260', nameMR: 'व्हेज नूडल्स', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '7 kg' } },
        { name: 'Veg Manchurian', price: 260, priceDisplay: '₹ 260', nameMR: 'व्हेज मंचुरियन', suggestions: { 20: '4 Kg', 40: '6 kg', 50: '8 kg' } },
        { name: 'Veg Cutlet', price: 260, priceDisplay: '₹ 260', nameMR: 'व्हेज कटलेट', suggestions: { 20: '2 Kg', 40: '4 kg', 50: '5 kg' } },
        { name: 'Hara Bhara Kabab', price: 410, priceDisplay: '₹ 410', nameMR: 'हरा भरा कबाब', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Manchurian 65', price: 410, priceDisplay: '₹ 410', nameMR: 'मंचुरियन 65', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Crispy Veg', price: 410, priceDisplay: '₹ 410', nameMR: 'क्रिस्पी व्हेज', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Veg Manchow Soup', price: 310, priceDisplay: '₹ 310', nameMR: 'व्हेज मंचाउ सूप', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } },
        { name: 'Hot & Sour Soup', price: 310, priceDisplay: '₹ 310', nameMR: 'हॉट & साव सूप', suggestions: { 20: '3 Kg', 40: '5 kg', 50: '6 kg' } }
    ]
};

const WHATSAPP_NUMBER = '919370002119';
let cart = {};
let isEnglish = true;

// HAMBURGER MENU
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const menuOverlay = document.getElementById('menuOverlay');
const closeMenu = document.getElementById('closeMenu');
const menuItems = document.querySelectorAll('.menu-item');

hamburger.addEventListener('click', () => {
    hamburger.classList.add('active');
    mobileMenu.classList.add('active');
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

function closeMenuHandler() {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

closeMenu.addEventListener('click', closeMenuHandler);
menuOverlay.addEventListener('click', closeMenuHandler);
menuItems.forEach(item => {
    item.addEventListener('click', closeMenuHandler);
});

// LANGUAGE TOGGLE
function toggleLanguage() {
    isEnglish = !isEnglish;
    const langBtn = document.getElementById('langToggle');
    const langText = document.getElementById('langText');
    langText.textContent = isEnglish ? 'मराठी' : 'English';
    renderMenu();
    updateTexts();
}

document.getElementById('langToggle').addEventListener('click', toggleLanguage);

// SCROLL TO CATEGORY
function scrollToCategory(categoryName) {
    closeMenuHandler();
    setTimeout(() => {
        const categoryElements = document.querySelectorAll('.section-title');
        for (let el of categoryElements) {
            if (el.textContent.trim() === categoryName) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                break;
            }
        }
    }, 300);
}

// GET DISH NAME
function getDishName(item) {
    return isEnglish ? item.name : item.nameMR;
}

// UPDATE ALL TEXTS
function updateTexts() {
    document.getElementById('headerSubtitle').textContent = isEnglish ? 'Premium Catering Service' : 'प्रीमियम केटरिंग सेवा';
    document.getElementById('orderHeading').textContent = isEnglish ? 'Your Order' : 'आपला ऑर्डर';
    document.getElementById('orderEmptyText').textContent = isEnglish ? 'No items added' : 'कोणतीही वस्तू जोडली नाही';
    document.getElementById('totalLabel').textContent = isEnglish ? 'Total:' : 'एकूण:';
    document.getElementById('whatsappText').textContent = isEnglish ? 'Order on WhatsApp' : 'व्हाट्सअ्पवर ऑर्डर करा';
    document.getElementById('clearBtn').textContent = isEnglish ? 'Clear Order' : 'ऑर्डर क्लीयर करा';
    document.getElementById('aboutHeading').textContent = isEnglish ? 'About Us' : 'आमच्या बद्दल';
    document.getElementById('contactHeading').textContent = isEnglish ? 'Contact Us' : 'आमच्याशी संपर्क साधा';
    document.getElementById('phoneLabel').textContent = isEnglish ? 'Phone' : 'फोन';
    document.getElementById('emailLabel').textContent = isEnglish ? 'Email' : 'ईमेल';
    document.getElementById('locationLabel').textContent = isEnglish ? 'Location' : 'स्थान';
    document.getElementById('termsHeading').textContent = isEnglish ? 'Terms & Conditions' : 'अटी आणि शर्ती';
    document.getElementById('mapsHeading').textContent = isEnglish ? 'Visit Us' : 'आमच्याकडे भेट द्या';
    
    // TERMS TRANSLATIONS
    if (isEnglish) {
        document.getElementById('rule1En').textContent = 'Advance Booking:';
        document.getElementById('rule1Text').textContent = 'Orders must be placed 1 day before delivery date.';
        document.getElementById('rule2En').textContent = 'Payment Policy:';
        document.getElementById('rule2Text').textContent = 'Payment at booking or delivery.';
        document.getElementById('rule3En').textContent = 'No Cancellation:';
        document.getElementById('rule3Text').textContent = 'No cancellation allowed once paid.';
        document.getElementById('rule4En').textContent = 'Modification:';
        document.getElementById('rule4Text').textContent = 'Changes 24 hours in advance.';
        document.getElementById('rule5En').textContent = 'Delivery:';
        document.getElementById('rule5Text').textContent = 'Charges may apply based on location.';
        document.getElementById('rule6En').textContent = 'Quality Assurance:';
        document.getElementById('rule6Text').textContent = 'Fresh and hygienic food guaranteed.';
        document.getElementById('rule7En').textContent = 'Extra Cost:';
        document.getElementById('rule7Text').textContent = 'Food will be served in containers, no extra charges for containers, but delivery charges applicable separately.';
    } else {
        document.getElementById('rule1En').textContent = 'अग्रिम बुकिंग:';
        document.getElementById('rule1Text').textContent = 'ऑर्डर डिलिव्हरी तारीखच्या 1 दिवस आधी दिला जावा.';
        document.getElementById('rule2En').textContent = 'भुगतान नीती:';
        document.getElementById('rule2Text').textContent = 'बुकिंग किंवा डिलिव्हरी वेळी भुगतान.';
        document.getElementById('rule3En').textContent = 'रद्दीकरण नाही:';
        document.getElementById('rule3Text').textContent = 'एकदा भरल्यानंतर रद्दीकरण नाही.';
        document.getElementById('rule4En').textContent = 'सुधार:';
        document.getElementById('rule4Text').textContent = '24 तास आधी बदल करा.';
        document.getElementById('rule5En').textContent = 'डिलिव्हरी:';
        document.getElementById('rule5Text').textContent = 'स्थानानुसार शुल्क लागू होऊ शकतात.';
        document.getElementById('rule6En').textContent = 'गुणवत्ता आश्वासन:';
        document.getElementById('rule6Text').textContent = 'ताज आणि स्वच्छ अन्न हमी आहे.';
        document.getElementById('rule7En').textContent = 'अतिरिक्त खर्च:';
        document.getElementById('rule7Text').textContent = 'जेवणा कंटेनरमध्ये दिले जाईल, कंटेनरसाठी कोणतेही अतिरिक्त शुल्क नाही, परंतु डिलिव्हरी शुल्क वेगळे लागू होते.';
    }
}

// RENDER MENU
function renderMenu() {
    const section = document.getElementById('menuSection');
    let html = '';

    Object.keys(categories).forEach(cat => {
        const items = categories[cat];
        if (!items || items.length === 0) return;

        html += `
            <div class="category-section">
                <div class="section-title">${cat}</div>
                <table class="menu-table">
                    <thead>
                        <tr>
                            <th style="text-align: left;">MENU</th>
                            <th>1 KG<br>PRICE</th>
                            <th>20<br>PEOPLE</th>
                            <th>40<br>PEOPLE</th>
                            <th>50<br>PEOPLE</th>
                            <th>QTY</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        items.forEach(item => {
            const currentQty = cart[item.name]?.quantity || 0;
            const displayName = getDishName(item);
            html += `
                <tr>
                    <td class="item-name">${displayName}</td>
                    <td class="item-price">${item.priceDisplay}</td>
                    <td>${item.suggestions[20]}</td>
                    <td>${item.suggestions[40]}</td>
                    <td>${item.suggestions[50]}</td>
                    <td>
                        <div class="qty-controls">
                            <button class="qty-btn" onclick="decrementItem('${item.name.replace(/'/g, "\\'")}')" >−</button>
                            <div class="qty-display" id="qty-${item.name}">${currentQty}</div>
                            <button class="qty-btn" onclick="incrementItem('${item.name.replace(/'/g, "\\'")}')" >+</button>
                        </div>
                    </td>
                </tr>
            `;
        });

        html += `</tbody></table></div>`;
    });

    section.innerHTML = html;
}

// INCREMENT
function incrementItem(name) {
    if (!cart[name]) {
        let item = null;
        for (let cat in categories) {
            const found = categories[cat].find(i => i.name === name);
            if (found) {
                item = found;
                break;
            }
        }
        if (!item) return;
        cart[name] = { ...item, quantity: 0 };
    }
    cart[name].quantity++;
    updateUI();
}

// DECREMENT
function decrementItem(name) {
    if (cart[name]) {
        cart[name].quantity--;
        if (cart[name].quantity <= 0) delete cart[name];
    }
    updateUI();
}

// UPDATE UI
function updateUI() {
    for (let cat in categories) {
        categories[cat].forEach(item => {
            const qty = cart[item.name]?.quantity || 0;
            const el = document.getElementById(`qty-${item.name}`);
            if (el) el.textContent = qty;
        });
    }
    updateOrderSummary();
}

// UPDATE ORDER
function updateOrderSummary() {
    const items = Object.values(cart).filter(i => i.quantity > 0);
    const orderItems = document.getElementById('orderItems');
    const orderTotal = document.getElementById('orderTotal');
    const whatsappBtn = document.getElementById('whatsappBtn');
    const clearBtn = document.getElementById('clearBtn');
    let total = 0;

    if (items.length === 0) {
        orderItems.innerHTML = `
            <div class="order-empty">
                <div class="order-empty-icon">🛒</div>
                <p id="orderEmptyText">${isEnglish ? 'No items added' : 'कोणतीही वस्तू जोडली नाही'}</p>
            </div>
        `;
        whatsappBtn.disabled = true;
        clearBtn.style.display = 'none';
        orderTotal.textContent = '₹0';
        return;
    }

    let html = '';
    items.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        const displayName = getDishName(item);
        html += `
            <div class="order-item">
                <div class="order-item-name">${displayName}</div>
                <div style="display: flex; gap: 8px; align-items: center;">
                    <div class="order-item-qty">${item.quantity} kg</div>
                    <div class="order-item-price">₹${subtotal}</div>
                </div>
            </div>
        `;
    });

    orderItems.innerHTML = html;
    orderTotal.textContent = `₹${total}`;
    whatsappBtn.disabled = false;
    clearBtn.style.display = 'block';
}

// WHATSAPP ORDER
function sendWhatsappOrder() {
    const items = Object.values(cart).filter(i => i.quantity > 0);
    if (items.length === 0) {
        alert(isEnglish ? 'Please add items' : 'कृपया आयटम जोडा');
        return;
    }

    let msg = '🍽️ *Raj Kitchen Order*\n\n';
    let total = 0;

    items.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        msg += `• ${item.name}\n   ${item.quantity} kg × ₹${item.price} = ₹${subtotal}\n\n`;
    });

    msg += `\n*Total: ₹${total}*\n\nPlease confirm availability and delivery.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

document.getElementById('whatsappBtn').addEventListener('click', sendWhatsappOrder);

document.getElementById('clearBtn').addEventListener('click', () => {
    cart = {};
    updateUI();
});

// INIT
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    updateTexts();
});