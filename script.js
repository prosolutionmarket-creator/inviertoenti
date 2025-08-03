// Datos de empresas ficticias
const companies = [
    {
        id: 1,
        name: "EcoFood Trucks",
        description: "Red de food trucks especializados en comida orgánica y sostenible. Buscamos expandir a 5 ciudades principales con vehículos eléctricos.",
        sector: "Alimentación",
        amount: "$150,000",
        riskLevel: "medium",
        riskText: "Riesgo Medio",
        image: "assets/images/food-truck.jpg",
        fundingType: "Capital + Retorno",
        location: "Ciudad de México",
        foundedYear: 2023,
        employees: "8-12",
        revenue: "$45,000/mes",
        pitch: "Revolucionamos la comida rápida con opciones saludables y sostenibles. Nuestros food trucks utilizan ingredientes 100% orgánicos y envases biodegradables.",
        documents: ["Plan de negocio", "Estados financieros", "Permisos sanitarios"]
    },
    {
        id: 2,
        name: "TechStart Solutions",
        description: "Plataforma SaaS para automatización de procesos empresariales. Tenemos 50+ clientes y buscamos escalar internacionalmente.",
        sector: "Tecnología",
        amount: "$500,000",
        riskLevel: "low",
        riskText: "Bajo Riesgo",
        image: "assets/images/tech-logos.jpg",
        fundingType: "Equity 20%",
        location: "Guadalajara",
        foundedYear: 2022,
        employees: "15-25",
        revenue: "$120,000/mes",
        pitch: "Nuestra plataforma reduce costos operativos en un 40% y aumenta la productividad en un 60%. Clientes incluyen empresas Fortune 500.",
        documents: ["Auditoría financiera", "Contratos de clientes", "Propiedad intelectual"]
    },
    {
        id: 3,
        name: "Verde Vertical",
        description: "Granjas verticales urbanas que producen vegetales frescos 365 días al año. Tecnología hidropónica avanzada.",
        sector: "Agricultura",
        amount: "$300,000",
        riskLevel: "medium",
        riskText: "Riesgo Medio",
        image: "assets/images/retail-store.jpg",
        fundingType: "Capital + Garantía",
        location: "Monterrey",
        foundedYear: 2023,
        employees: "5-10",
        revenue: "$25,000/mes",
        pitch: "Producimos 10x más vegetales por metro cuadrado que la agricultura tradicional, usando 95% menos agua y sin pesticidas.",
        documents: ["Estudios de viabilidad", "Contratos de suministro", "Certificaciones orgánicas"]
    },
    {
        id: 4,
        name: "FitTech Gym",
        description: "Cadena de gimnasios inteligentes con IA para personalización de entrenamientos. Membresías premium con resultados garantizados.",
        sector: "Fitness",
        amount: "$400,000",
        riskLevel: "medium",
        riskText: "Riesgo Medio",
        image: "assets/images/hero-meeting.jpg",
        fundingType: "Equity 25%",
        location: "Puebla",
        foundedYear: 2023,
        employees: "20-30",
        revenue: "$80,000/mes",
        pitch: "Nuestros algoritmos de IA crean planes de entrenamiento personalizados que garantizan resultados en 90 días o devolvemos el dinero.",
        documents: ["Contratos de franquicia", "Estudios de mercado", "Tecnología patentada"]
    },
    {
        id: 5,
        name: "EduVirtual Pro",
        description: "Plataforma de educación virtual para capacitación empresarial. Cursos certificados con realidad virtual inmersiva.",
        sector: "Educación",
        amount: "$250,000",
        riskLevel: "high",
        riskText: "Alto Riesgo",
        image: "assets/images/investment-handshake.jpg",
        fundingType: "Capital + Retorno",
        location: "Tijuana",
        foundedYear: 2024,
        employees: "3-8",
        revenue: "$15,000/mes",
        pitch: "La primera plataforma que combina VR con IA para crear experiencias de aprendizaje inmersivas. Reducimos tiempo de capacitación en 70%.",
        documents: ["Prototipo funcional", "Cartas de intención", "Investigación de mercado"]
    },
    {
        id: 6,
        name: "Belleza Natural",
        description: "Línea de cosméticos orgánicos mexicanos. Productos elaborados con ingredientes ancestrales y procesos sustentables.",
        sector: "Belleza",
        amount: "$180,000",
        riskLevel: "medium",
        riskText: "Riesgo Medio",
        image: "assets/images/retail-store.jpg",
        fundingType: "Capital + Retorno",
        location: "Oaxaca",
        foundedYear: 2022,
        employees: "10-15",
        revenue: "$35,000/mes",
        pitch: "Rescatamos recetas ancestrales mexicanas para crear cosméticos 100% naturales. Vendemos en 50+ tiendas y online.",
        documents: ["Registros sanitarios", "Contratos de distribución", "Certificaciones orgánicas"]
    },
    {
        id: 7,
        name: "LogiSmart",
        description: "Sistema de gestión logística con IoT para optimizar rutas de entrega. Reducimos costos de transporte hasta 35%.",
        sector: "Logística",
        amount: "$350,000",
        riskLevel: "low",
        riskText: "Bajo Riesgo",
        image: "assets/images/tech-logos.jpg",
        fundingType: "Equity 15%",
        location: "Querétaro",
        foundedYear: 2021,
        employees: "12-18",
        revenue: "$95,000/mes",
        pitch: "Nuestra plataforma usa IA y sensores IoT para optimizar rutas en tiempo real. Clientes ahorran 35% en costos de combustible.",
        documents: ["Contratos empresariales", "Patentes de tecnología", "Auditoría financiera"]
    },
    {
        id: 8,
        name: "AgroTech Drones",
        description: "Servicios de monitoreo agrícola con drones especializados. Análisis de cultivos con IA para maximizar rendimientos.",
        sector: "AgTech",
        amount: "$220,000",
        riskLevel: "medium",
        riskText: "Riesgo Medio",
        image: "assets/images/hero-meeting.jpg",
        fundingType: "Capital + Garantía",
        location: "Sinaloa",
        foundedYear: 2023,
        employees: "6-12",
        revenue: "$30,000/mes",
        pitch: "Nuestros drones detectan plagas y enfermedades 2 semanas antes que métodos tradicionales. Aumentamos rendimientos 25%.",
        documents: ["Permisos de vuelo", "Contratos agrícolas", "Tecnología certificada"]
    },
    {
        id: 9,
        name: "CleanEnergy Home",
        description: "Instalación y mantenimiento de sistemas solares residenciales. Financiamiento propio y garantía de 20 años.",
        sector: "Energía",
        amount: "$450,000",
        riskLevel: "low",
        riskText: "Bajo Riesgo",
        image: "assets/images/investment-handshake.jpg",
        fundingType: "Capital + Retorno",
        location: "Mérida",
        foundedYear: 2022,
        employees: "25-35",
        revenue: "$150,000/mes",
        pitch: "Instalamos sistemas solares con 0% de enganche. Los clientes ahorran desde el primer mes y recuperan inversión en 5 años.",
        documents: ["Contratos de instalación", "Certificaciones técnicas", "Estados financieros"]
    },
    {
        id: 10,
        name: "MediConnect",
        description: "Telemedicina especializada para zonas rurales. Conectamos pacientes con especialistas mediante tecnología móvil.",
        sector: "Salud",
        amount: "$320,000",
        riskLevel: "high",
        riskText: "Alto Riesgo",
        image: "assets/images/hero-meeting.jpg",
        fundingType: "Equity 30%",
        location: "Chiapas",
        foundedYear: 2024,
        employees: "8-15",
        revenue: "$20,000/mes",
        pitch: "Llevamos atención médica especializada a comunidades remotas. Reducimos tiempo de diagnóstico de semanas a minutos.",
        documents: ["Licencias médicas", "Alianzas hospitalarias", "Estudios de impacto social"]
    }
];

// Variables globales
let currentCompanyIndex = 0;
const companiesPerPage = 6;

// Funciones de navegación
function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('active');
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Toggle mobile menu
    const navToggle = document.getElementById('nav-toggle');
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }

    // Smooth scrolling para enlaces de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Cargar empresas iniciales
    loadCompanies();

    // Animaciones al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos para animaciones
    document.querySelectorAll('.how-it-works-card, .risk-card, .pricing-card, .company-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Funciones de empresas
function loadCompanies() {
    const companiesGrid = document.getElementById('companies-grid');
    if (!companiesGrid) return;

    companiesGrid.innerHTML = '';
    
    const companiesToShow = companies.slice(0, companiesPerPage);
    
    companiesToShow.forEach(company => {
        const companyCard = createCompanyCard(company);
        companiesGrid.appendChild(companyCard);
    });
}

function createCompanyCard(company) {
    const card = document.createElement('div');
    card.className = 'company-card';
    card.onclick = () => openCompanyModal(company);
    
    card.innerHTML = `
        <img src="${company.image}" alt="${company.name}" class="company-image">
        <div class="company-content">
            <div class="company-header">
                <h3 class="company-title">${company.name}</h3>
                <span class="risk-badge ${company.riskLevel}">${company.riskText}</span>
            </div>
            <p class="company-description">${company.description}</p>
            <div class="company-details">
                <span class="company-amount">${company.amount}</span>
                <span class="company-sector">${company.sector}</span>
            </div>
        </div>
    `;
    
    return card;
}

function showAllCompanies() {
    const companiesGrid = document.getElementById('companies-grid');
    if (!companiesGrid) return;

    companiesGrid.innerHTML = '';
    
    companies.forEach(company => {
        const companyCard = createCompanyCard(company);
        companiesGrid.appendChild(companyCard);
    });

    // Ocultar el botón "Ver Todas"
    const showAllBtn = document.querySelector('.companies-actions');
    if (showAllBtn) {
        showAllBtn.style.display = 'none';
    }
}

// Funciones de modal
function openModal(type) {
    const modal = document.getElementById('modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    
    modal.classList.add('active');
    
    switch(type) {
        case 'login':
            modalTitle.textContent = 'Iniciar Sesión';
            modalBody.innerHTML = createLoginForm();
            break;
        case 'register':
            modalTitle.textContent = 'Tipo de Registro';
            modalBody.innerHTML = createRegisterTypeForm();
            break;
        case 'register-entrepreneur':
            modalTitle.textContent = 'Registro de Emprendedor';
            modalBody.innerHTML = createEntrepreneurForm();
            break;
        case 'register-investor':
            modalTitle.textContent = 'Registro de Inversionista';
            modalBody.innerHTML = createInvestorForm();
            break;
    }
}

function openCompanyModal(company) {
    const modal = document.getElementById('modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    
    modal.classList.add('active');
    modalTitle.textContent = company.name;
    modalBody.innerHTML = createCompanyDetailForm(company);
}

function closeModal() {
    const modal = document.getElementById('modal-overlay');
    modal.classList.remove('active');
}

// Formularios
function createLoginForm() {
    return `
        <form onsubmit="handleLogin(event)">
            <div class="form-group">
                <label for="email">Correo Electrónico</label>
                <input type="email" id="email" name="email" required>
            </div>
            <div class="form-group">
                <label for="password">Contraseña</label>
                <input type="password" id="password" name="password" required>
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%;">Iniciar Sesión</button>
        </form>
    `;
}

function createRegisterTypeForm() {
    return `
        <div style="text-align: center;">
            <p style="margin-bottom: 2rem; color: var(--text-light);">Selecciona el tipo de cuenta que deseas crear:</p>
            <div style="display: flex; gap: 1rem; flex-direction: column;">
                <button class="btn btn-primary btn-large" onclick="openModal('register-entrepreneur')">
                    <i class="fas fa-rocket"></i>
                    Soy Emprendedor
                </button>
                <button class="btn btn-outline btn-large" onclick="openModal('register-investor')">
                    <i class="fas fa-chart-line"></i>
                    Soy Inversionista
                </button>
            </div>
        </div>
    `;
}

function createEntrepreneurForm() {
    return `
        <form onsubmit="handleEntrepreneurRegister(event)">
            <div class="form-group">
                <label for="entrepreneur-name">Nombre Completo</label>
                <input type="text" id="entrepreneur-name" name="name" required>
            </div>
            <div class="form-group">
                <label for="entrepreneur-email">Correo Electrónico</label>
                <input type="email" id="entrepreneur-email" name="email" required>
            </div>
            <div class="form-group">
                <label for="company-name">Nombre de la Empresa</label>
                <input type="text" id="company-name" name="companyName" required>
            </div>
            <div class="form-group">
                <label for="company-sector">Sector</label>
                <select id="company-sector" name="sector" required>
                    <option value="">Selecciona un sector</option>
                    <option value="tecnologia">Tecnología</option>
                    <option value="alimentacion">Alimentación</option>
                    <option value="salud">Salud</option>
                    <option value="educacion">Educación</option>
                    <option value="energia">Energía</option>
                    <option value="agricultura">Agricultura</option>
                    <option value="logistica">Logística</option>
                    <option value="belleza">Belleza</option>
                    <option value="fitness">Fitness</option>
                    <option value="otro">Otro</option>
                </select>
            </div>
            <div class="form-group">
                <label for="funding-amount">Monto de Financiamiento Buscado</label>
                <input type="text" id="funding-amount" name="fundingAmount" placeholder="Ej: $100,000" required>
            </div>
            <div class="form-group">
                <label for="funding-type">Tipo de Financiamiento</label>
                <select id="funding-type" name="fundingType" required>
                    <option value="">Selecciona el tipo</option>
                    <option value="capital-retorno">Capital a cambio de retorno</option>
                    <option value="garantias">Garantías (vehículo, propiedad, maquinaria)</option>
                    <option value="equity">Participación societaria (equity)</option>
                </select>
            </div>
            <div class="form-group">
                <label for="company-description">Descripción de la Empresa</label>
                <textarea id="company-description" name="description" placeholder="Describe tu empresa y lo que hace..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%;">Registrar Empresa</button>
        </form>
    `;
}

function createInvestorForm() {
    return `
        <form onsubmit="handleInvestorRegister(event)">
            <div class="form-group">
                <label for="investor-name">Nombre Completo</label>
                <input type="text" id="investor-name" name="name" required>
            </div>
            <div class="form-group">
                <label for="investor-email">Correo Electrónico</label>
                <input type="email" id="investor-email" name="email" required>
            </div>
            <div class="form-group">
                <label for="investor-plan">Plan de Suscripción</label>
                <select id="investor-plan" name="plan" required>
                    <option value="">Selecciona un plan</option>
                    <option value="free">Free - $0/mes (25 vistas)</option>
                    <option value="bronce">Bronce - $29/mes (50 vistas)</option>
                    <option value="oro">Oro - $99/mes (200 vistas)</option>
                    <option value="diamante">Diamante - $299/mes (Ilimitado)</option>
                </select>
            </div>
            <div class="form-group">
                <label for="investment-range">Rango de Inversión</label>
                <select id="investment-range" name="investmentRange" required>
                    <option value="">Selecciona un rango</option>
                    <option value="10k-50k">$10,000 - $50,000</option>
                    <option value="50k-100k">$50,000 - $100,000</option>
                    <option value="100k-500k">$100,000 - $500,000</option>
                    <option value="500k+">$500,000+</option>
                </select>
            </div>
            <div class="form-group">
                <label for="preferred-sectors">Sectores de Interés</label>
                <select id="preferred-sectors" name="sectors" multiple>
                    <option value="tecnologia">Tecnología</option>
                    <option value="alimentacion">Alimentación</option>
                    <option value="salud">Salud</option>
                    <option value="educacion">Educación</option>
                    <option value="energia">Energía</option>
                    <option value="agricultura">Agricultura</option>
                    <option value="logistica">Logística</option>
                    <option value="belleza">Belleza</option>
                    <option value="fitness">Fitness</option>
                </select>
                <small style="color: var(--text-light);">Mantén presionado Ctrl (Cmd en Mac) para seleccionar múltiples opciones</small>
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%;">Crear Cuenta de Inversionista</button>
        </form>
    `;
}

function createCompanyDetailForm(company) {
    return `
        <div class="company-detail">
            <img src="${company.image}" alt="${company.name}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;">
            
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <h3>${company.name}</h3>
                <span class="risk-badge ${company.riskLevel}">${company.riskText}</span>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem;">
                <div>
                    <strong>Sector:</strong> ${company.sector}
                </div>
                <div>
                    <strong>Ubicación:</strong> ${company.location}
                </div>
                <div>
                    <strong>Fundada:</strong> ${company.foundedYear}
                </div>
                <div>
                    <strong>Empleados:</strong> ${company.employees}
                </div>
                <div>
                    <strong>Ingresos:</strong> ${company.revenue}
                </div>
                <div>
                    <strong>Financiamiento:</strong> ${company.fundingType}
                </div>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 0.5rem;">Descripción</h4>
                <p style="color: var(--text-light); line-height: 1.6;">${company.description}</p>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 0.5rem;">Pitch</h4>
                <p style="color: var(--text-light); line-height: 1.6;">${company.pitch}</p>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 0.5rem;">Documentos Disponibles</h4>
                <ul style="color: var(--text-light);">
                    ${company.documents.map(doc => `<li><i class="fas fa-file-alt"></i> ${doc}</li>`).join('')}
                </ul>
            </div>
            
            <div style="text-align: center; padding-top: 1rem; border-top: 1px solid var(--border-color);">
                <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary-color); margin-bottom: 1rem;">
                    ${company.amount}
                </div>
                <button class="btn btn-primary" onclick="showInterestForm('${company.name}')">
                    <i class="fas fa-handshake"></i>
                    Mostrar Interés
                </button>
            </div>
        </div>
    `;
}

// Manejadores de eventos
function handleLogin(event) {
    event.preventDefault();
    alert('Funcionalidad de login en desarrollo. Esta es una demo.');
    closeModal();
}

function handleEntrepreneurRegister(event) {
    event.preventDefault();
    alert('¡Registro exitoso! Tu empresa ha sido enviada para revisión. Te contactaremos pronto.');
    closeModal();
}

function handleInvestorRegister(event) {
    event.preventDefault();
    alert('¡Cuenta de inversionista creada exitosamente! Ya puedes explorar oportunidades de inversión.');
    closeModal();
}

function showInterestForm(companyName) {
    alert(`Interés registrado en ${companyName}. En la versión completa, esto abriría un formulario de contacto.`);
    closeModal();
}

// Funciones de utilidad
function formatCurrency(amount) {
    return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN'
    }).format(amount);
}

function calculateRiskPercentage(riskLevel) {
    switch(riskLevel) {
        case 'low': return 25;
        case 'medium': return 55;
        case 'high': return 85;
        default: return 50;
    }
}

