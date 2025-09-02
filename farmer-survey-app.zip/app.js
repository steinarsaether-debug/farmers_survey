// Comprehensive Farmer Data Collection Application

// Application state
const appState = {
    currentStep: 1,
    totalSteps: 9,
    currentLanguage: 'en',
    isOnline: navigator.onLine,
    currentSurveyIndex: 0,
    surveys: [],
    completedSteps: [1], // Track completed steps for navigation
    gpsData: {
        isActive: false,
        currentPlot: null,
        coordinates: [],
        plots: []
    },
    uploadedFiles: {},
    autoSaveTimer: null
};

// Language translations
const translations = {
    en: {
        // Header
        'header-title': '🌴 Comprehensive Farmer Data Collection',
        'header-subtitle': 'Complete farmer registration and loan application form',
        'status-text': 'Online',
        'save-text': 'Saved',
        'survey-count': 'Survey 1 of 1',
        'add-survey-text': '+ Add Survey',
        
        // Steps
        'step1-label': 'Personal',
        'step2-label': 'Family',
        'step3-label': 'Financial',
        'step4-label': 'Farm',
        'step5-label': 'KYC',
        'step6-label': 'Loan',
        'step7-label': 'Documents',
        'step8-label': 'GPS Survey',
        'step9-label': 'Review',
        
        // Personal Information
        'personal-title': 'Personal Information',
        'personal-subtitle': 'Basic personal details and identity verification',
        'fullname-label': 'Full Name *',
        'nik-label': 'NIK (16-digit ID Number) *',
        'birthdate-label': 'Birth Date *',
        'birthplace-label': 'Birth Place *',
        'gender-label': 'Gender *',
        'select-gender': 'Select Gender',
        'male-option': 'Male',
        'female-option': 'Female',
        'ethnicity-label': 'Ethnicity',
        'marital-label': 'Marital Status *',
        'select-marital': 'Select Status',
        'single-option': 'Single',
        'married-option': 'Married',
        'divorced-option': 'Divorced',
        'widowed-option': 'Widowed',
        'education-label': 'Education Level',
        'select-education': 'Select Education',
        'primary-option': 'Primary School',
        'secondary-option': 'Junior High School',
        'high-option': 'Senior High School',
        'vocational-option': 'Vocational School',
        'diploma-option': 'Diploma',
        'bachelor-option': 'Bachelor\'s Degree',
        'master-option': 'Master\'s Degree',
        'phone-label': 'Phone Number *',
        'email-label': 'Email Address',
        'address-label': 'Complete Address *',
        'village-label': 'Village/Desa',
        'district-label': 'District/Kecamatan',
        'city-label': 'City/Kabupaten',
        'province-label': 'Province',
        'emergency-contact-title': 'Emergency Contact',
        'emergency-name-label': 'Contact Name',
        'emergency-phone-label': 'Contact Phone',
        'emergency-relation-label': 'Relationship',
        
        // Family Composition
        'family-title': 'Family Composition',
        'family-subtitle': 'Household members and family structure',
        'household-label': 'Total Household Size *',
        'dependents-label': 'Number of Dependents',
        'spouse-info-title': 'Spouse Information',
        'spouse-name-label': 'Spouse Name',
        'spouse-age-label': 'Spouse Age',
        'spouse-education-label': 'Spouse Education',
        'spouse-occupation-label': 'Spouse Occupation',
        'spouse-income-label': 'Spouse Monthly Income (IDR)',
        'children-info-title': 'Children Information',
        'children-under7-label': 'Children Under 7',
        'children-7to12-label': 'Children 7-12 years',
        'children-13to15-label': 'Children 13-15 years',
        'children-16to18-label': 'Children 16-18 years',
        'children-over18-label': 'Children Over 18',
        
        // Financial Profile
        'financial-title': 'Financial Profile',
        'financial-subtitle': 'Income, expenses, and financial relationships',
        'income-section-title': 'Monthly Income Sources',
        'farm-income-label': 'Farm Income (IDR) *',
        'non-farm-income-label': 'Non-Farm Income (IDR)',
        'other-income-label': 'Other Income Sources (IDR)',
        'total-income-label': 'Total Monthly Income (IDR) *',
        'expenses-section-title': 'Monthly Expenses',
        'household-expenses-label': 'Household Expenses (IDR) *',
        'farm-expenses-label': 'Farm Operating Expenses (IDR)',
        'loan-payments-label': 'Existing Loan Payments (IDR)',
        'total-expenses-label': 'Total Monthly Expenses (IDR) *',
        'banking-section-title': 'Banking Relationships',
        'bank-name-label': 'Primary Bank',
        'select-bank': 'Select Bank',
        'account-number-label': 'Account Number',
        'account-length-label': 'Account Age (years)',
        'savings-amount-label': 'Current Savings (IDR)',
        'assets-section-title': 'Assets and Liabilities',
        'land-value-label': 'Estimated Land Value (IDR)',
        'building-value-label': 'Building Value (IDR)',
        'vehicle-value-label': 'Vehicle Value (IDR)',
        'other-assets-label': 'Other Assets Value (IDR)',
        'total-debt-label': 'Total Outstanding Debt (IDR)',
        'insurance-label': 'Insurance Coverage',
        'select-insurance': 'Select Coverage',
        'life-insurance': 'Life Insurance',
        'health-insurance': 'Health Insurance',
        'crop-insurance': 'Crop Insurance',
        'multiple-insurance': 'Multiple Coverage',
        'no-insurance': 'No Insurance',
        
        // Farm Details
        'farm-title': 'Farm Details',
        'farm-subtitle': 'Land ownership, crops, and production information',
        'land-ownership-title': 'Land Ownership',
        'total-land-label': 'Total Land Area (hectares) *',
        'productive-land-label': 'Productive Land Area (hectares) *',
        'land-ownership-label': 'Land Ownership Status *',
        'select-ownership': 'Select Ownership',
        'owned-certificate-option': 'Owned with Certificate',
        'owned-no-certificate-option': 'Owned without Certificate',
        'rented-option': 'Rented',
        'sharecropping-option': 'Sharecropping',
        'cooperative-option': 'Cooperative',
        'other-ownership-option': 'Other',
        'certificate-number-label': 'Certificate Number',
        'crop-information-title': 'Crop Information',
        'main-crop-label': 'Main Crop Type *',
        'select-crop': 'Select Crop',
        'planting-year-label': 'Main Planting Year *',
        'tree-count-label': 'Number of Trees',
        'variety-type-label': 'Variety/Type',
        'production-data-title': 'Production Data',
        'avg-production-label': 'Average Monthly Production (kg) *',
        'peak-production-label': 'Peak Production Month',
        'avg-price-label': 'Average Selling Price per kg (IDR)',
        'marketing-channel-label': 'Primary Marketing Channel',
        'select-marketing': 'Select Channel',
        'farming-practices-title': 'Farming Practices',
        'fertilizer-usage-label': 'Fertilizer Usage',
        'select-fertilizer': 'Select Type',
        'pest-control-label': 'Pest Control Method',
        'select-pest-control': 'Select Method',
        'irrigation-system-label': 'Irrigation System',
        'select-irrigation': 'Select System',
        'sustainability-label': 'Sustainability Practices',
        'select-sustainability': 'Select Practice',
        
        // KYC Compliance
        'kyc-title': 'KYC Compliance',
        'kyc-subtitle': 'Know Your Customer and Anti-Money Laundering verification',
        'source-funds-title': 'Source of Funds',
        'primary-income-label': 'Primary Income Source *',
        'select-income-source': 'Select Source',
        'income-source-details-label': 'Income Source Details',
        'tax-info-title': 'Tax Information',
        'npwp-label': 'NPWP Number',
        'tax-status-label': 'Tax Filing Status',
        'select-tax-status': 'Select Status',
        'business-info-title': 'Business Information',
        'business-license-label': 'Business License Number',
        'business-type-label': 'Business Type',
        'select-business-type': 'Select Type',
        'aml-questionnaire-title': 'Anti-Money Laundering Questionnaire',
        'pep-status-label': 'Politically Exposed Person (PEP) Status *',
        'select-pep-status': 'Select Status',
        'risk-profile-label': 'Customer Risk Profile *',
        'select-risk-profile': 'Select Risk Level',
        'suspicious-activity-label': 'Any Suspicious Financial Activity to Report?',
        'no-suspicious': 'No',
        'yes-suspicious': 'Yes',
        'beneficial-ownership-title': 'Beneficial Ownership',
        'beneficial-owner-label': 'Are you the beneficial owner of this account? *',
        'select-beneficial': 'Select Option',
        'beneficial-owner-name-label': 'Beneficial Owner Name',
        
        // Loan Application
        'loan-title': 'Loan Application',
        'loan-subtitle': 'Optional loan application section (can be skipped by loan officer)',
        'apply-loan-text': 'Apply for a loan',
        'loan-details-title': 'Loan Details',
        'loan-amount-label': 'Requested Loan Amount (IDR)',
        'loan-purpose-label': 'Loan Purpose',
        'select-loan-purpose': 'Select Purpose',
        'loan-term-label': 'Requested Loan Term (months)',
        'select-loan-term': 'Select Term',
        'repayment-capacity-label': 'Monthly Repayment Capacity (IDR)',
        'collateral-title': 'Collateral Information',
        'collateral-type-label': 'Collateral Type',
        'select-collateral': 'Select Collateral',
        'collateral-value-label': 'Estimated Collateral Value (IDR)',
        'collateral-description-label': 'Collateral Description',
        'business-plan-title': 'Business Plan Summary',
        'loan-usage-plan-label': 'How will you use the loan?',
        'repayment-plan-label': 'Repayment Plan/Strategy',
        'risk-assessment-title': 'Risk Assessment',
        'credit-history-label': 'Credit History',
        'select-credit-history': 'Select History',
        'default-history-label': 'Any Previous Loan Defaults?',
        'no-default': 'No',
        'yes-default': 'Yes',
        'references-label': 'References (Name and Contact)',
        
        // Documentation
        'documents-title': 'Documentation',
        'documents-subtitle': 'Upload photos of required documents and farm images',
        'identity-docs-title': 'Identity Documents',
        'ktp-photo-label': 'KTP (ID Card) Photo *',
        'choose-ktp': '📷 Choose File or Take Photo',
        'kk-photo-label': 'KK (Family Card) Photo *',
        'choose-kk': '📷 Choose File or Take Photo',
        'land-docs-title': 'Land Documents',
        'land-certificate-label': 'Land Certificate Photo',
        'choose-land-cert': '📷 Choose File or Take Photo',
        'tax-payment-label': 'Land Tax Payment Proof (PBB)',
        'choose-tax-proof': '📷 Choose File or Take Photo',
        'farm-photos-title': 'Farm Documentation',
        'farm-overview-label': 'Farm Overview Photos',
        'choose-farm-overview': '📷 Choose Files or Take Photos (Multiple)',
        'tree-photos-label': 'Tree/Plantation Photos',
        'choose-tree-photos': '📷 Choose Files or Take Photos (Multiple)',
        'fruit-photos-label': 'Fruit/Harvest Photos',
        'choose-fruit-photos': '📷 Choose Files or Take Photos (Multiple)',
        'financial-docs-title': 'Financial Documents (Optional)',
        'bank-statement-label': 'Bank Statement',
        'choose-bank-statement': '📷 Choose File or Take Photo',
        'income-proof-label': 'Income Proof Documents',
        'choose-income-proof': '📷 Choose Files or Take Photos (Multiple)',
        
        // GPS Survey
        'gps-survey-title': 'GPS Plot Survey',
        'gps-survey-subtitle': 'Map your farm boundaries using GPS coordinates',
        'plot-name-label': 'Plot Name',
        'start-survey-text': '📍 Start GPS Survey',
        'gps-status-label': 'GPS Status:',
        'accuracy-status-label': 'Accuracy:',
        'points-collected-label': 'Points Collected:',
        'add-point-text': '📍 Add Point',
        'undo-point-text': '↶ Undo Point',
        'finish-survey-text': '✓ Finish Survey',
        'survey-results-title': 'Survey Results',
        'total-area-label': 'Total Area:',
        'perimeter-label': 'Perimeter:',
        'coordinates-title': 'Coordinate Points',
        'multiple-plots-title': 'Multiple Plots',
        'add-new-plot-text': '+ Add Another Plot',
        
        // Review
        'review-title': 'Review Information',
        'review-subtitle': 'Please review all information before submitting',
        'privacy-title': 'Privacy Notice & Data Processing Consent',
        'privacy-text': 'By submitting this form, you consent to the collection, processing, and storage of your personal data for farmer registration and loan processing purposes. Your information will be handled in accordance with applicable data protection regulations and will be used only for legitimate business purposes.',
        'privacy-consent-text': 'I agree to the privacy terms and data processing',
        'kyc-consent-text': 'I confirm that all KYC information provided is accurate and complete',
        'terms-consent-text': 'I agree to the terms and conditions of service',
        
        // Navigation
        'prev-text': '← Previous',
        'next-text': 'Next →',
        'save-progress-text': '💾 Save Progress',
        'submit-text': '📤 Submit Survey',
        
        // Modals
        'survey-modal-title': 'Manage Surveys',
        'sync-title': 'Data Synchronization',
        'sync-description': 'You have completed surveys ready to upload.',
        'sync-all-text': '🔄 Sync All Surveys',
        'close-modal-text': 'Close',
        'success-title': 'Survey Submitted Successfully!',
        'success-message': 'Your farmer survey has been submitted successfully.',
        'farmer-id-label': 'Farmer ID:',
        'submission-time-label': 'Submitted:',
        'add-another-text': '+ Add Another Survey',
        'close-success-text': 'Close',
        
        // Validation Messages
        'required-field': 'This field is required',
        'invalid-nik': 'NIK must be exactly 16 digits',
        'invalid-phone': 'Please enter a valid Indonesian phone number',
        'invalid-email': 'Please enter a valid email address',
        'invalid-npwp': 'NPWP must be exactly 15 digits',
        'file-required': 'This document is required',
        'gps-permission-denied': 'GPS permission denied. Please enable location access.',
        'gps-unavailable': 'GPS is not available on this device.',
        'gps-timeout': 'GPS request timed out. Please try again.',
        'survey-saved': 'Survey progress saved',
        'survey-completed': 'Survey completed and ready for sync'
    },
    id: {
        // Indonesian translations
        'header-title': '🌴 Pengumpulan Data Petani Komprehensif',
        'header-subtitle': 'Formulir pendaftaran petani dan aplikasi pinjaman lengkap',
        'status-text': 'Online',
        'save-text': 'Tersimpan',
        'survey-count': 'Survei 1 dari 1',
        'add-survey-text': '+ Tambah Survei',
        
        // Steps
        'step1-label': 'Pribadi',
        'step2-label': 'Keluarga',
        'step3-label': 'Keuangan',
        'step4-label': 'Kebun',
        'step5-label': 'KYC',
        'step6-label': 'Pinjaman',
        'step7-label': 'Dokumen',
        'step8-label': 'Survei GPS',
        'step9-label': 'Tinjauan',
        
        // Personal Information
        'personal-title': 'Informasi Pribadi',
        'personal-subtitle': 'Detail pribadi dasar dan verifikasi identitas',
        'fullname-label': 'Nama Lengkap *',
        'nik-label': 'NIK (Nomor KTP 16 digit) *',
        'birthdate-label': 'Tanggal Lahir *',
        'birthplace-label': 'Tempat Lahir *',
        'gender-label': 'Jenis Kelamin *',
        'select-gender': 'Pilih Jenis Kelamin',
        'male-option': 'Laki-laki',
        'female-option': 'Perempuan',
        'ethnicity-label': 'Suku/Etnis',
        'marital-label': 'Status Perkawinan *',
        'select-marital': 'Pilih Status',
        'single-option': 'Belum Menikah',
        'married-option': 'Menikah',
        'divorced-option': 'Cerai',
        'widowed-option': 'Janda/Duda',
        'education-label': 'Tingkat Pendidikan',
        'select-education': 'Pilih Pendidikan',
        'primary-option': 'Sekolah Dasar',
        'secondary-option': 'SMP',
        'high-option': 'SMA',
        'vocational-option': 'SMK',
        'diploma-option': 'Diploma',
        'bachelor-option': 'Sarjana',
        'master-option': 'Magister',
        'phone-label': 'Nomor Telepon *',
        'email-label': 'Alamat Email',
        'address-label': 'Alamat Lengkap *',
        'village-label': 'Desa',
        'district-label': 'Kecamatan',
        'city-label': 'Kabupaten/Kota',
        'province-label': 'Provinsi',
        'emergency-contact-title': 'Kontak Darurat',
        'emergency-name-label': 'Nama Kontak',
        'emergency-phone-label': 'Telepon Kontak',
        'emergency-relation-label': 'Hubungan',
        
        // Family Composition
        'family-title': 'Komposisi Keluarga',
        'family-subtitle': 'Anggota rumah tangga dan struktur keluarga',
        'household-label': 'Total Anggota Rumah Tangga *',
        'dependents-label': 'Jumlah Tanggungan',
        'spouse-info-title': 'Informasi Pasangan',
        'spouse-name-label': 'Nama Pasangan',
        'spouse-age-label': 'Usia Pasangan',
        'spouse-education-label': 'Pendidikan Pasangan',
        'spouse-occupation-label': 'Pekerjaan Pasangan',
        'spouse-income-label': 'Pendapatan Bulanan Pasangan (IDR)',
        'children-info-title': 'Informasi Anak',
        'children-under7-label': 'Anak di bawah 7 tahun',
        'children-7to12-label': 'Anak 7-12 tahun',
        'children-13to15-label': 'Anak 13-15 tahun',
        'children-16to18-label': 'Anak 16-18 tahun',
        'children-over18-label': 'Anak di atas 18 tahun',
        
        // Continue with more Indonesian translations...
        'required-field': 'Field ini wajib diisi',
        'invalid-nik': 'NIK harus tepat 16 digit',
        'invalid-phone': 'Harap masukkan nomor telepon Indonesia yang valid',
        'invalid-email': 'Harap masukkan alamat email yang valid',
        'invalid-npwp': 'NPWP harus tepat 15 digit',
        'file-required': 'Dokumen ini wajib diupload',
        'gps-permission-denied': 'Izin GPS ditolak. Harap aktifkan akses lokasi.',
        'gps-unavailable': 'GPS tidak tersedia di perangkat ini.',
        'gps-timeout': 'Permintaan GPS timeout. Silakan coba lagi.',
        'survey-saved': 'Progress survei tersimpan',
        'survey-completed': 'Survei selesai dan siap untuk sinkronisasi'
    }
};

// Utility Functions
function translate(key) {
    return translations[appState.currentLanguage][key] || key;
}

function updateLanguage() {
    // Update all translatable elements
    Object.keys(translations[appState.currentLanguage]).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            if (element.tagName === 'INPUT' && element.type !== 'checkbox') {
                element.placeholder = translate(key);
            } else {
                element.textContent = translate(key);
            }
        }
    });
    
    // Update language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === appState.currentLanguage);
    });
    
    updateSurveyCount();
    saveAppState();
}

function updateSurveyCount() {
    const surveyCount = document.getElementById('survey-count');
    if (surveyCount) {
        const currentIndex = appState.currentSurveyIndex + 1;
        const totalSurveys = appState.surveys.length || 1;
        surveyCount.textContent = appState.currentLanguage === 'en' 
            ? `Survey ${currentIndex} of ${totalSurveys}`
            : `Survei ${currentIndex} dari ${totalSurveys}`;
    }
}

function formatCurrency(value) {
    if (!value) return '';
    const number = parseInt(value.toString().replace(/[^\d]/g, ''));
    return number.toLocaleString('id-ID');
}

function parseCurrency(value) {
    if (!value) return 0;
    return parseInt(value.toString().replace(/[^\d]/g, '')) || 0;
}

function generateFarmerID() {
    const now = new Date();
    const year = now.getFullYear().toString().substr(2);
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const random = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
    return `FDC${year}${month}${day}${random}`;
}

function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + '-error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    
    const field = document.getElementById(fieldId);
    if (field) {
        field.classList.add('invalid');
    }
}

function hideError(fieldId) {
    const errorElement = document.getElementById(fieldId + '-error');
    if (errorElement) {
        errorElement.classList.remove('show');
    }
    
    const field = document.getElementById(fieldId);
    if (field) {
        field.classList.remove('invalid');
        field.classList.add('valid');
    }
}

function validateField(fieldId, value, validationType = 'required') {
    hideError(fieldId);
    
    switch (validationType) {
        case 'required':
            if (!value || value.trim() === '') {
                showError(fieldId, translate('required-field'));
                return false;
            }
            break;
            
        case 'nik':
            if (!value || value.trim() === '') {
                showError(fieldId, translate('required-field'));
                return false;
            }
            if (!/^[0-9]{16}$/.test(value)) {
                showError(fieldId, translate('invalid-nik'));
                return false;
            }
            break;
            
        case 'phone':
            if (!value || value.trim() === '') {
                showError(fieldId, translate('required-field'));
                return false;
            }
            if (!/^(\+62|62|0)[0-9]{9,13}$/.test(value)) {
                showError(fieldId, translate('invalid-phone'));
                return false;
            }
            break;
            
        case 'email':
            if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                showError(fieldId, translate('invalid-email'));
                return false;
            }
            break;
            
        case 'npwp':
            if (value && !/^[0-9]{15}$/.test(value)) {
                showError(fieldId, translate('invalid-npwp'));
                return false;
            }
            break;
            
        case 'file-required':
            if (!appState.uploadedFiles[fieldId]) {
                showError(fieldId, translate('file-required'));
                return false;
            }
            break;
    }
    
    return true;
}

function updateProgressIndicator() {
    const percentage = ((appState.currentStep - 1) / (appState.totalSteps - 1)) * 100;
    const progressFill = document.getElementById('progress-fill');
    if (progressFill) {
        progressFill.style.width = percentage + '%';
    }
    
    document.querySelectorAll('.step').forEach((step, index) => {
        const stepNumber = index + 1;
        step.classList.toggle('active', stepNumber === appState.currentStep);
        step.classList.toggle('completed', appState.completedSteps.includes(stepNumber) && stepNumber !== appState.currentStep);
        
        // Make step clickable if it's completed or is the next available step
        const isClickable = appState.completedSteps.includes(stepNumber) || stepNumber === Math.max(...appState.completedSteps) + 1;
        step.style.cursor = isClickable ? 'pointer' : 'default';
        step.style.opacity = isClickable ? '1' : '0.7';
    });
}

function navigateToStep(targetStep) {
    // Can only navigate to completed steps or the next step
    const maxAllowedStep = Math.max(...appState.completedSteps) + 1;
    
    if (targetStep <= maxAllowedStep && targetStep >= 1 && targetStep <= appState.totalSteps) {
        // Save current step data before navigating
        saveCurrentSurvey();
        
        // Update current step
        appState.currentStep = targetStep;
        showStep(targetStep);
        
        // Save state
        saveAppState();
    }
}

function showStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show target step
    const targetStep = document.getElementById(`step-${stepNumber}`);
    if (targetStep) {
        targetStep.classList.add('active');
    }
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    if (prevBtn) prevBtn.style.display = stepNumber > 1 ? 'block' : 'none';
    if (nextBtn) nextBtn.style.display = stepNumber < appState.totalSteps ? 'block' : 'none';
    if (submitBtn) submitBtn.style.display = stepNumber === appState.totalSteps ? 'block' : 'none';
    
    updateProgressIndicator();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Special handling for review step
    if (stepNumber === 9) {
        generateReviewContent();
    }
}

function validateCurrentStep() {
    const validations = {
        1: [ // Personal Information
            ['fullName', 'required'],
            ['nik', 'nik'],
            ['birthDate', 'required'],
            ['birthPlace', 'required'],
            ['gender', 'required'],
            ['maritalStatus', 'required'],
            ['phone', 'phone'],
            ['email', 'email'],
            ['address', 'required']
        ],
        2: [ // Family Composition
            ['householdSize', 'required']
        ],
        3: [ // Financial Profile
            ['farmIncome', 'required'],
            ['householdExpenses', 'required']
        ],
        4: [ // Farm Details
            ['totalLandArea', 'required'],
            ['productiveLandArea', 'required'],
            ['landOwnership', 'required'],
            ['mainCropType', 'required'],
            ['plantingYear', 'required'],
            ['averageMonthlyProduction', 'required']
        ],
        5: [ // KYC Compliance
            ['primaryIncomeSource', 'required'],
            ['npwp', 'npwp'],
            ['pepStatus', 'required'],
            ['riskProfile', 'required'],
            ['beneficialOwner', 'required']
        ],
        6: [], // Loan Application (optional)
        7: [ // Documentation
            ['ktpPhoto', 'file-required'],
            ['kkPhoto', 'file-required']
        ],
        8: [], // GPS Survey (optional)
        9: [] // Review
    };
    
    const stepValidations = validations[appState.currentStep] || [];
    let isValid = true;
    
    stepValidations.forEach(([fieldId, validationType]) => {
        const field = document.getElementById(fieldId);
        const value = field ? field.value : '';
        
        if (!validateField(fieldId, value, validationType)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function markStepCompleted(stepNumber) {
    if (!appState.completedSteps.includes(stepNumber)) {
        appState.completedSteps.push(stepNumber);
        appState.completedSteps.sort((a, b) => a - b);
        saveAppState();
    }
}

function calculateTotalIncome() {
    const farmIncome = parseCurrency(document.getElementById('farmIncome')?.value || '0');
    const nonFarmIncome = parseCurrency(document.getElementById('nonFarmIncome')?.value || '0');
    const otherIncome = parseCurrency(document.getElementById('otherIncome')?.value || '0');
    const total = farmIncome + nonFarmIncome + otherIncome;
    
    const totalField = document.getElementById('totalMonthlyIncome');
    if (totalField) {
        totalField.value = formatCurrency(total);
    }
}

function calculateTotalExpenses() {
    const householdExpenses = parseCurrency(document.getElementById('householdExpenses')?.value || '0');
    const farmExpenses = parseCurrency(document.getElementById('farmExpenses')?.value || '0');
    const loanPayments = parseCurrency(document.getElementById('loanPayments')?.value || '0');
    const total = householdExpenses + farmExpenses + loanPayments;
    
    const totalField = document.getElementById('totalMonthlyExpenses');
    if (totalField) {
        totalField.value = formatCurrency(total);
    }
}

function handleFileUpload(event) {
    const input = event.target;
    const files = input.files;
    
    if (!files || files.length === 0) return;
    
    const fileData = [];
    let filesProcessed = 0;
    
    Array.from(files).forEach(file => {
        if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
            alert('Please upload only image files or PDF documents.');
            return;
        }
        
        if (file.size > 10 * 1024 * 1024) { // 10MB limit
            alert('File size must be less than 10MB.');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            fileData.push({
                name: file.name,
                size: file.size,
                type: file.type,
                data: e.target.result,
                timestamp: Date.now()
            });
            
            filesProcessed++;
            if (filesProcessed === files.length) {
                appState.uploadedFiles[input.id] = input.multiple ? fileData : fileData[0];
                updateFilePreview(input.id, appState.uploadedFiles[input.id]);
                autoSave();
            }
        };
        reader.readAsDataURL(file);
    });
}

function updateFilePreview(fieldId, fileData) {
    const previewElement = document.getElementById(fieldId + 'Preview');
    if (!previewElement) return;
    
    previewElement.innerHTML = '';
    
    if (!fileData) return;
    
    const files = Array.isArray(fileData) ? fileData : [fileData];
    
    files.forEach(file => {
        if (file.type.startsWith('image/')) {
            const img = document.createElement('img');
            img.src = file.data;
            img.alt = file.name;
            img.title = file.name;
            previewElement.appendChild(img);
        } else {
            const fileInfo = document.createElement('div');
            fileInfo.className = 'file-info';
            fileInfo.textContent = `📄 ${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
            previewElement.appendChild(fileInfo);
        }
    });
}

// GPS Survey Functions
function startGPSSurvey() {
    if (!navigator.geolocation) {
        alert(translate('gps-unavailable'));
        return;
    }
    
    const plotName = document.getElementById('plotName')?.value || `Plot ${appState.gpsData.plots.length + 1}`;
    
    appState.gpsData.isActive = true;
    appState.gpsData.currentPlot = {
        name: plotName,
        coordinates: [],
        startTime: Date.now()
    };
    
    updateGPSStatus('active');
    
    const gpsButtons = document.getElementById('gpsButtons');
    if (gpsButtons) {
        gpsButtons.style.display = 'flex';
    }
    
    const startBtn = document.getElementById('startSurveyBtn');
    if (startBtn) {
        startBtn.disabled = true;
        startBtn.textContent = translate('survey-active') || 'Survey Active';
    }
}

function addGPSPoint() {
    if (!appState.gpsData.isActive || !appState.gpsData.currentPlot) return;
    
    const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000
    };
    
    navigator.geolocation.getCurrentPosition(
        function(position) {
            const point = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy,
                timestamp: Date.now()
            };
            
            appState.gpsData.currentPlot.coordinates.push(point);
            updateCoordinatesDisplay();
            updateGPSStatus('active', position.coords.accuracy);
            
            const pointsCount = appState.gpsData.currentPlot.coordinates.length;
            document.getElementById('pointsCollected').textContent = pointsCount;
        },
        function(error) {
            let message = translate('gps-timeout');
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    message = translate('gps-permission-denied');
                    break;
                case error.POSITION_UNAVAILABLE:
                    message = translate('gps-unavailable');
                    break;
            }
            alert(message);
        },
        options
    );
}

function undoLastGPSPoint() {
    if (!appState.gpsData.currentPlot || appState.gpsData.currentPlot.coordinates.length === 0) return;
    
    appState.gpsData.currentPlot.coordinates.pop();
    updateCoordinatesDisplay();
    
    const pointsCount = appState.gpsData.currentPlot.coordinates.length;
    document.getElementById('pointsCollected').textContent = pointsCount;
}

function finishGPSSurvey() {
    if (!appState.gpsData.currentPlot || appState.gpsData.currentPlot.coordinates.length < 3) {
        alert('Please collect at least 3 points to create a valid plot boundary.');
        return;
    }
    
    // Calculate area and perimeter
    const coords = appState.gpsData.currentPlot.coordinates;
    const area = calculatePolygonArea(coords);
    const perimeter = calculatePolygonPerimeter(coords);
    
    appState.gpsData.currentPlot.area = area;
    appState.gpsData.currentPlot.perimeter = perimeter;
    appState.gpsData.currentPlot.endTime = Date.now();
    
    appState.gpsData.plots.push(appState.gpsData.currentPlot);
    
    // Show results
    displaySurveyResults(area, perimeter);
    updatePlotsDisplay();
    
    // Reset current plot
    appState.gpsData.currentPlot = null;
    appState.gpsData.isActive = false;
    
    updateGPSStatus('completed');
    
    const gpsButtons = document.getElementById('gpsButtons');
    if (gpsButtons) {
        gpsButtons.style.display = 'none';
    }
    
    const startBtn = document.getElementById('startSurveyBtn');
    if (startBtn) {
        startBtn.disabled = false;
        startBtn.textContent = translate('start-survey-text');
    }
    
    // Clear plot name for next survey
    const plotNameField = document.getElementById('plotName');
    if (plotNameField) {
        plotNameField.value = '';
    }
    
    autoSave();
}

function calculatePolygonArea(coordinates) {
    if (coordinates.length < 3) return 0;
    
    let area = 0;
    const earthRadius = 6371000; // Earth's radius in meters
    
    // Convert to radians and use shoelace formula for spherical coordinates
    const coords = coordinates.map(coord => ({
        lat: coord.latitude * Math.PI / 180,
        lng: coord.longitude * Math.PI / 180
    }));
    
    for (let i = 0; i < coords.length; i++) {
        const j = (i + 1) % coords.length;
        area += coords[i].lng * Math.sin(coords[j].lat);
        area -= coords[j].lng * Math.sin(coords[i].lat);
    }
    
    area = Math.abs(area) * earthRadius * earthRadius / 2;
    return area / 10000; // Convert to hectares
}

function calculatePolygonPerimeter(coordinates) {
    if (coordinates.length < 2) return 0;
    
    let perimeter = 0;
    const earthRadius = 6371000;
    
    for (let i = 0; i < coordinates.length; i++) {
        const j = (i + 1) % coordinates.length;
        const coord1 = coordinates[i];
        const coord2 = coordinates[j];
        
        const dLat = (coord2.latitude - coord1.latitude) * Math.PI / 180;
        const dLng = (coord2.longitude - coord1.longitude) * Math.PI / 180;
        
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                Math.cos(coord1.latitude * Math.PI / 180) * Math.cos(coord2.latitude * Math.PI / 180) *
                Math.sin(dLng/2) * Math.sin(dLng/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        const distance = earthRadius * c;
        
        perimeter += distance;
    }
    
    return perimeter;
}

function updateGPSStatus(status, accuracy = null) {
    const statusElement = document.getElementById('gpsStatus');
    const accuracyElement = document.getElementById('accuracyStatus');
    
    if (statusElement) {
        switch(status) {
            case 'active':
                statusElement.textContent = 'Active';
                statusElement.className = 'status-value gps-good';
                break;
            case 'completed':
                statusElement.textContent = 'Completed';
                statusElement.className = 'status-value gps-excellent';
                break;
            default:
                statusElement.textContent = 'Not Started';
                statusElement.className = 'status-value';
        }
    }
    
    if (accuracyElement && accuracy !== null) {
        accuracyElement.textContent = `±${Math.round(accuracy)}m`;
        if (accuracy <= 5) {
            accuracyElement.className = 'status-value gps-excellent';
        } else if (accuracy <= 10) {
            accuracyElement.className = 'status-value gps-good';
        } else if (accuracy <= 20) {
            accuracyElement.className = 'status-value gps-fair';
        } else {
            accuracyElement.className = 'status-value gps-poor';
        }
    }
}

function updateCoordinatesDisplay() {
    const tableElement = document.getElementById('coordinatesTable');
    if (!tableElement || !appState.gpsData.currentPlot) return;
    
    tableElement.innerHTML = '';
    
    appState.gpsData.currentPlot.coordinates.forEach((coord, index) => {
        const row = document.createElement('div');
        row.className = 'coordinate-item';
        row.innerHTML = `
            <span>${index + 1}</span>
            <span>${coord.latitude.toFixed(6)}</span>
            <span>${coord.longitude.toFixed(6)}</span>
            <span>±${Math.round(coord.accuracy)}m</span>
        `;
        tableElement.appendChild(row);
    });
}

function displaySurveyResults(area, perimeter) {
    const resultsElement = document.getElementById('surveyResults');
    if (resultsElement) {
        resultsElement.style.display = 'block';
        
        document.getElementById('totalArea').textContent = `${area.toFixed(2)} hectares`;
        document.getElementById('perimeter').textContent = `${Math.round(perimeter)} meters`;
    }
}

function updatePlotsDisplay() {
    const plotsList = document.getElementById('plotsList');
    if (!plotsList) return;
    
    plotsList.innerHTML = '';
    
    appState.gpsData.plots.forEach((plot, index) => {
        const plotDiv = document.createElement('div');
        plotDiv.className = 'plot-item';
        plotDiv.innerHTML = `
            <div class="plot-info">
                <div class="plot-name">${plot.name}</div>
                <div class="plot-details">
                    Area: ${plot.area.toFixed(2)} ha | 
                    Points: ${plot.coordinates.length} | 
                    Perimeter: ${Math.round(plot.perimeter)}m
                </div>
            </div>
            <div class="plot-actions">
                <button type="button" class="btn btn--sm btn--outline" onclick="removePlot(${index})">
                    Remove
                </button>
            </div>
        `;
        plotsList.appendChild(plotDiv);
    });
}

function removePlot(index) {
    if (confirm('Are you sure you want to remove this plot?')) {
        appState.gpsData.plots.splice(index, 1);
        updatePlotsDisplay();
        autoSave();
    }
}

function addNewPlot() {
    document.getElementById('plotName').value = `Plot ${appState.gpsData.plots.length + 1}`;
    document.getElementById('plotName').focus();
}

// Auto-save and Data Management
function autoSave() {
    clearTimeout(appState.autoSaveTimer);
    appState.autoSaveTimer = setTimeout(() => {
        saveCurrentSurvey();
        showSaveStatus();
    }, 1000);
}

function saveCurrentSurvey() {
    const form = document.getElementById('farmerForm');
    if (!form) return;
    
    const formData = new FormData(form);
    const data = {
        step: appState.currentStep,
        timestamp: Date.now(),
        status: 'draft'
    };
    
    // Collect form data
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    // Add uploaded files
    data.uploadedFiles = appState.uploadedFiles;
    
    // Add GPS data
    data.gpsData = appState.gpsData;
    
    // Save to current survey
    if (!appState.surveys[appState.currentSurveyIndex]) {
        appState.surveys[appState.currentSurveyIndex] = {
            id: generateFarmerID(),
            createdAt: Date.now()
        };
    }
    
    appState.surveys[appState.currentSurveyIndex].data = data;
    saveAppState();
}

function saveAppState() {
    try {
        localStorage.setItem('farmerCollectionApp', JSON.stringify({
            currentStep: appState.currentStep,
            currentLanguage: appState.currentLanguage,
            currentSurveyIndex: appState.currentSurveyIndex,
            completedSteps: appState.completedSteps,
            surveys: appState.surveys,
            uploadedFiles: appState.uploadedFiles,
            gpsData: appState.gpsData,
            timestamp: Date.now()
        }));
    } catch (error) {
        console.error('Failed to save app state:', error);
    }
}

function loadAppState() {
    try {
        const savedState = localStorage.getItem('farmerCollectionApp');
        if (savedState) {
            const parsed = JSON.parse(savedState);
            
            appState.currentStep = parsed.currentStep || 1;
            appState.currentLanguage = parsed.currentLanguage || 'en';
            appState.currentSurveyIndex = parsed.currentSurveyIndex || 0;
            appState.completedSteps = parsed.completedSteps || [1];
            appState.surveys = parsed.surveys || [];
            appState.uploadedFiles = parsed.uploadedFiles || {};
            appState.gpsData = parsed.gpsData || { isActive: false, currentPlot: null, coordinates: [], plots: [] };
            
            // Restore current survey data
            const currentSurvey = appState.surveys[appState.currentSurveyIndex];
            if (currentSurvey && currentSurvey.data) {
                restoreFormData(currentSurvey.data);
            }
        }
    } catch (error) {
        console.error('Failed to load app state:', error);
    }
}

function restoreFormData(data) {
    // Restore form field values
    Object.entries(data).forEach(([key, value]) => {
        if (key === 'uploadedFiles' || key === 'gpsData' || key === 'step' || key === 'timestamp' || key === 'status') return;
        
        const field = document.getElementById(key);
        if (field && value !== undefined && value !== null) {
            field.value = value;
        }
    });
    
    // Restore file previews
    if (data.uploadedFiles) {
        Object.entries(data.uploadedFiles).forEach(([fieldId, fileData]) => {
            updateFilePreview(fieldId, fileData);
        });
    }
    
    // Restore GPS data
    if (data.gpsData && data.gpsData.plots) {
        updatePlotsDisplay();
    }
    
    // Update calculated fields
    calculateTotalIncome();
    calculateTotalExpenses();
}

function showSaveStatus() {
    const saveStatus = document.getElementById('save-status');
    if (saveStatus) {
        saveStatus.classList.remove('hidden');
        setTimeout(() => {
            saveStatus.classList.add('hidden');
        }, 2000);
    }
}

function generateReviewContent() {
    const reviewContent = document.getElementById('reviewContent');
    if (!reviewContent) return;
    
    const sections = [
        {
            title: translate('personal-title'),
            fields: [
                ['fullName', translate('fullname-label')],
                ['nik', translate('nik-label')],
                ['birthDate', translate('birthdate-label')],
                ['gender', translate('gender-label')],
                ['phone', translate('phone-label')],
                ['address', translate('address-label')]
            ]
        },
        {
            title: translate('family-title'),
            fields: [
                ['householdSize', translate('household-label')],
                ['spouseName', translate('spouse-name-label')],
                ['dependents', translate('dependents-label')]
            ]
        },
        {
            title: translate('financial-title'),
            fields: [
                ['totalMonthlyIncome', translate('total-income-label')],
                ['totalMonthlyExpenses', translate('total-expenses-label')],
                ['bankName', translate('bank-name-label')]
            ]
        },
        {
            title: translate('farm-title'),
            fields: [
                ['totalLandArea', translate('total-land-label')],
                ['landOwnership', translate('land-ownership-label')],
                ['mainCropType', translate('main-crop-label')],
                ['averageMonthlyProduction', translate('avg-production-label')]
            ]
        }
    ];
    
    reviewContent.innerHTML = '';
    
    sections.forEach(section => {
        const sectionDiv = document.createElement('div');
        sectionDiv.className = 'review-section';
        
        const title = document.createElement('h4');
        title.textContent = section.title;
        sectionDiv.appendChild(title);
        
        section.fields.forEach(([fieldId, label]) => {
            const field = document.getElementById(fieldId);
            if (field && field.value) {
                const item = document.createElement('div');
                item.className = 'review-item';
                
                const labelSpan = document.createElement('span');
                labelSpan.className = 'review-label';
                labelSpan.textContent = label;
                
                const valueSpan = document.createElement('span');
                valueSpan.className = 'review-value';
                valueSpan.textContent = field.value;
                
                item.appendChild(labelSpan);
                item.appendChild(valueSpan);
                sectionDiv.appendChild(item);
            }
        });
        
        reviewContent.appendChild(sectionDiv);
    });
    
    // Add GPS plots summary
    if (appState.gpsData.plots.length > 0) {
        const gpsSection = document.createElement('div');
        gpsSection.className = 'review-section';
        
        const gpsTitle = document.createElement('h4');
        gpsTitle.textContent = translate('gps-survey-title');
        gpsSection.appendChild(gpsTitle);
        
        const totalGPSArea = appState.gpsData.plots.reduce((sum, plot) => sum + plot.area, 0);
        
        const gpsItem = document.createElement('div');
        gpsItem.className = 'review-item';
        gpsItem.innerHTML = `
            <span class="review-label">${translate('multiple-plots-title')}</span>
            <span class="review-value">${appState.gpsData.plots.length} plots, ${totalGPSArea.toFixed(2)} hectares total</span>
        `;
        gpsSection.appendChild(gpsItem);
        
        reviewContent.appendChild(gpsSection);
    }
}

function updateConnectionStatus() {
    const isOnline = navigator.onLine;
    appState.isOnline = isOnline;
    
    const connectionStatus = document.getElementById('connection-status');
    const statusText = document.getElementById('status-text');
    
    if (connectionStatus && statusText) {
        connectionStatus.className = `status ${isOnline ? 'status--success' : 'status--warning'}`;
        statusText.textContent = isOnline ? 'Online' : 'Offline';
    }
}

function submitSurvey() {
    if (!validateCurrentStep()) {
        return;
    }
    
    // Check required consents
    const requiredConsents = ['privacyConsent', 'kycConsent', 'termsConsent'];
    for (const consentId of requiredConsents) {
        const consent = document.getElementById(consentId);
        if (!consent || !consent.checked) {
            alert(`Please agree to ${consentId.replace('Consent', '')} terms.`);
            return;
        }
    }
    
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
    }
    
    // Save final survey data
    saveCurrentSurvey();
    
    // Mark survey as completed
    if (appState.surveys[appState.currentSurveyIndex]) {
        appState.surveys[appState.currentSurveyIndex].data.status = 'completed';
        appState.surveys[appState.currentSurveyIndex].completedAt = Date.now();
    }
    
    setTimeout(() => {
        if (submitBtn) {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
        
        // Show success modal
        const farmerId = appState.surveys[appState.currentSurveyIndex]?.id || generateFarmerID();
        document.getElementById('generatedFarmerId').textContent = farmerId;
        document.getElementById('submissionTime').textContent = new Date().toLocaleString();
        
        const successModal = document.getElementById('successModal');
        if (successModal) {
            successModal.classList.remove('hidden');
        }
        
        saveAppState();
        
    }, 2000);
}

// Event Listeners Setup
function initializeEventListeners() {
    // Language toggle
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            appState.currentLanguage = this.dataset.lang;
            updateLanguage();
        });
    });
    
    // Progress step navigation
    document.querySelectorAll('.step').forEach((step, index) => {
        step.addEventListener('click', function(e) {
            e.preventDefault();
            const targetStep = index + 1;
            navigateToStep(targetStep);
        });
    });
    
    // Navigation buttons
    const nextBtn = document.getElementById('nextBtn');
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (validateCurrentStep()) {
                markStepCompleted(appState.currentStep);
                saveCurrentSurvey();
                if (appState.currentStep < appState.totalSteps) {
                    appState.currentStep++;
                    showStep(appState.currentStep);
                }
            }
        });
    }
    
    const prevBtn = document.getElementById('prevBtn');
    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            saveCurrentSurvey();
            if (appState.currentStep > 1) {
                appState.currentStep--;
                showStep(appState.currentStep);
            }
        });
    }
    
    // Save progress button
    const saveProgressBtn = document.getElementById('saveProgressBtn');
    if (saveProgressBtn) {
        saveProgressBtn.addEventListener('click', function(e) {
            e.preventDefault();
            saveCurrentSurvey();
            showSaveStatus();
        });
    }
    
    // Form submission
    const form = document.getElementById('farmerForm');
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            submitSurvey();
        });
    }
    
    // File uploads
    document.querySelectorAll('input[type="file"]').forEach(input => {
        input.addEventListener('change', handleFileUpload);
    });
    
    // Currency inputs
    document.querySelectorAll('.currency-input').forEach(input => {
        input.addEventListener('input', function(e) {
            const value = e.target.value.replace(/[^\d]/g, '');
            e.target.value = formatCurrency(value);
            
            // Update totals for income and expenses
            if (['farmIncome', 'nonFarmIncome', 'otherIncome'].includes(e.target.id)) {
                calculateTotalIncome();
            }
            if (['householdExpenses', 'farmExpenses', 'loanPayments'].includes(e.target.id)) {
                calculateTotalExpenses();
            }
            
            autoSave();
        });
    });
    
    // Loan application toggle
    const applyForLoan = document.getElementById('applyForLoan');
    if (applyForLoan) {
        applyForLoan.addEventListener('change', function(e) {
            const loanSection = document.getElementById('loanApplicationSection');
            if (loanSection) {
                loanSection.style.display = e.target.checked ? 'block' : 'none';
            }
        });
    }
    
    // Beneficial owner toggle
    const beneficialOwner = document.getElementById('beneficialOwner');
    if (beneficialOwner) {
        beneficialOwner.addEventListener('change', function(e) {
            const detailsSection = document.getElementById('beneficialOwnerDetails');
            if (detailsSection) {
                detailsSection.style.display = e.target.value === 'no' ? 'block' : 'none';
            }
        });
    }
    
    // GPS Survey buttons
    const startSurveyBtn = document.getElementById('startSurveyBtn');
    if (startSurveyBtn) {
        startSurveyBtn.addEventListener('click', startGPSSurvey);
    }
    
    const addPointBtn = document.getElementById('addPointBtn');
    if (addPointBtn) {
        addPointBtn.addEventListener('click', addGPSPoint);
    }
    
    const undoPointBtn = document.getElementById('undoPointBtn');
    if (undoPointBtn) {
        undoPointBtn.addEventListener('click', undoLastGPSPoint);
    }
    
    const finishSurveyBtn = document.getElementById('finishSurveyBtn');
    if (finishSurveyBtn) {
        finishSurveyBtn.addEventListener('click', finishGPSSurvey);
    }
    
    const addNewPlotBtn = document.getElementById('addNewPlotBtn');
    if (addNewPlotBtn) {
        addNewPlotBtn.addEventListener('click', addNewPlot);
    }
    
    // Survey management
    const addSurveyBtn = document.getElementById('addSurveyBtn');
    if (addSurveyBtn) {
        addSurveyBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const surveyModal = document.getElementById('surveyModal');
            if (surveyModal) {
                updateSurveyModal();
                surveyModal.classList.remove('hidden');
            }
        });
    }
    
    // Modal close buttons
    const closeSuccessModal = document.getElementById('closeSuccessModal');
    if (closeSuccessModal) {
        closeSuccessModal.addEventListener('click', function(e) {
            e.preventDefault();
            const successModal = document.getElementById('successModal');
            if (successModal) {
                successModal.classList.add('hidden');
            }
        });
    }
    
    const addAnotherSurvey = document.getElementById('addAnotherSurvey');
    if (addAnotherSurvey) {
        addAnotherSurvey.addEventListener('click', function(e) {
            e.preventDefault();
            startNewSurvey();
            const successModal = document.getElementById('successModal');
            if (successModal) {
                successModal.classList.add('hidden');
            }
        });
    }
    
    const closeSurveyModal = document.getElementById('closeSurveyModal');
    if (closeSurveyModal) {
        closeSurveyModal.addEventListener('click', function(e) {
            e.preventDefault();
            const surveyModal = document.getElementById('surveyModal');
            if (surveyModal) {
                surveyModal.classList.add('hidden');
            }
        });
    }
    
    const syncAllBtn = document.getElementById('syncAllBtn');
    if (syncAllBtn) {
        syncAllBtn.addEventListener('click', function(e) {
            e.preventDefault();
            syncAllSurveys();
        });
    }
    
    // Connection status
    window.addEventListener('online', updateConnectionStatus);
    window.addEventListener('offline', updateConnectionStatus);
    
    // Auto-save on form input
    if (form) {
        form.addEventListener('input', autoSave);
        form.addEventListener('change', autoSave);
    }
    
    // Real-time validation
    document.querySelectorAll('.form-control').forEach(field => {
        field.addEventListener('blur', function() {
            const fieldId = this.id;
            const value = this.value;
            
            let validationType = 'required';
            if (fieldId === 'nik') validationType = 'nik';
            else if (fieldId === 'phone') validationType = 'phone';
            else if (fieldId === 'email') validationType = 'email';
            else if (fieldId === 'npwp') validationType = 'npwp';
            
            if (this.hasAttribute('required') || value) {
                validateField(fieldId, value, validationType);
            }
        });
    });
}

function startNewSurvey() {
    // Reset form
    const form = document.getElementById('farmerForm');
    if (form) {
        form.reset();
    }
    
    // Reset app state for new survey
    appState.currentStep = 1;
    appState.completedSteps = [1];
    appState.uploadedFiles = {};
    appState.gpsData = { isActive: false, currentPlot: null, coordinates: [], plots: [] };
    
    // Add new survey to list
    appState.surveys.push({
        id: generateFarmerID(),
        createdAt: Date.now(),
        data: null
    });
    
    appState.currentSurveyIndex = appState.surveys.length - 1;
    
    // Update UI
    showStep(1);
    updateSurveyCount();
    
    // Clear file previews
    document.querySelectorAll('.file-preview').forEach(preview => {
        preview.innerHTML = '';
    });
    
    saveAppState();
}

function updateSurveyModal() {
    const surveyList = document.getElementById('surveyList');
    if (!surveyList) return;
    
    surveyList.innerHTML = '';
    
    appState.surveys.forEach((survey, index) => {
        const surveyDiv = document.createElement('div');
        surveyDiv.className = 'survey-item';
        
        const status = survey.data?.status || 'draft';
        const statusClass = status === 'completed' ? 'survey-completed' : 'survey-draft';
        
        surveyDiv.innerHTML = `
            <div class="survey-info-modal">
                <div class="survey-name">Survey ${index + 1} - ${survey.id}</div>
                <div class="survey-details">
                    Status: <span class="${statusClass}">${status}</span> | 
                    Created: ${new Date(survey.createdAt).toLocaleDateString()}
                    ${survey.completedAt ? ` | Completed: ${new Date(survey.completedAt).toLocaleDateString()}` : ''}
                </div>
            </div>
            <div class="survey-actions">
                <button type="button" class="btn btn--sm btn--outline" onclick="switchToSurvey(${index})">
                    ${index === appState.currentSurveyIndex ? 'Current' : 'Switch'}
                </button>
                ${survey.data?.status !== 'completed' ? `
                    <button type="button" class="btn btn--sm btn--outline" onclick="deleteSurvey(${index})">
                        Delete
                    </button>
                ` : ''}
            </div>
        `;
        
        surveyList.appendChild(surveyDiv);
    });
}

function switchToSurvey(index) {
    if (index === appState.currentSurveyIndex) return;
    
    // Save current survey
    saveCurrentSurvey();
    
    // Switch to new survey
    appState.currentSurveyIndex = index;
    const survey = appState.surveys[index];
    
    if (survey && survey.data) {
        appState.currentStep = survey.data.step || 1;
        restoreFormData(survey.data);
    } else {
        appState.currentStep = 1;
        appState.completedSteps = [1];
        // Reset form for new survey
        document.getElementById('farmerForm').reset();
        appState.uploadedFiles = {};
        appState.gpsData = { isActive: false, currentPlot: null, coordinates: [], plots: [] };
    }
    
    showStep(appState.currentStep);
    updateSurveyCount();
    
    // Close modal
    document.getElementById('surveyModal').classList.add('hidden');
    
    saveAppState();
}

function deleteSurvey(index) {
    if (confirm('Are you sure you want to delete this survey?')) {
        appState.surveys.splice(index, 1);
        
        // Adjust current survey index if needed
        if (appState.currentSurveyIndex >= index) {
            appState.currentSurveyIndex = Math.max(0, appState.currentSurveyIndex - 1);
        }
        
        // If no surveys left, create a new one
        if (appState.surveys.length === 0) {
            startNewSurvey();
        }
        
        updateSurveyModal();
        updateSurveyCount();
        saveAppState();
    }
}

function syncAllSurveys() {
    const completedSurveys = appState.surveys.filter(survey => survey.data?.status === 'completed');
    
    if (completedSurveys.length === 0) {
        alert('No completed surveys to sync.');
        return;
    }
    
    const syncBtn = document.getElementById('syncAllBtn');
    if (syncBtn) {
        syncBtn.classList.add('loading');
        syncBtn.disabled = true;
    }
    
    // Simulate sync process
    setTimeout(() => {
        // Mark surveys as synced
        completedSurveys.forEach(survey => {
            survey.data.status = 'synced';
            survey.syncedAt = Date.now();
        });
        
        if (syncBtn) {
            syncBtn.classList.remove('loading');
            syncBtn.disabled = false;
        }
        
        alert(`Successfully synced ${completedSurveys.length} survey(s).`);
        
        updateSurveyModal();
        saveAppState();
        
    }, 3000);
}

// Application Initialization
function initializeApp() {
    console.log('Initializing Comprehensive Farmer Data Collection App...');
    
    // Load saved state
    loadAppState();
    
    // Initialize first survey if none exist
    if (appState.surveys.length === 0) {
        appState.surveys.push({
            id: generateFarmerID(),
            createdAt: Date.now(),
            data: null
        });
    }
    
    // Initialize UI
    updateLanguage();
    updateConnectionStatus();
    showStep(appState.currentStep);
    updateSurveyCount();
    
    // Initialize event listeners
    initializeEventListeners();
    
    console.log('App initialized successfully');
}

// Start application when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);

// Fallback if DOMContentLoaded already fired
if (document.readyState !== 'loading') {
    initializeApp();
}

// Make some functions globally available for onclick handlers
window.removePlot = removePlot;
window.switchToSurvey = switchToSurvey;
window.deleteSurvey = deleteSurvey;