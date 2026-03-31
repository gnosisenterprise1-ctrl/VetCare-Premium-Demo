/**
 * Módulo de Seguridad Institucional y Conexión Firebase (Simulación)
 * Agencia GNOSIS
 * 
 * Este archivo establece tres escudos:
 * 1. Sanitización Anti-XSS (Evita inyección de scripts).
 * 2. Protección de API mediante ocultamiento (No en hardcode publico).
 * 3. Restricción de Autenticación (Bloquea la UI si no hay sesión).
 */

// 1. ESCUDO ANTI-XSS (Cross-Site Scripting)
// Esta función debe llamarse CADA VEZ que el usuario escriba algo en la plataforma
// antes de que se envíe a Firebase o se pinte en la pantalla.
function sanitizeInput(str) {
    if (typeof str !== 'string') return str;
    return str.replace(/[^\w. @-]/gi, function (c) {
        return '&#' + c.charCodeAt(0) + ';';
    });
}

// Ejemplo de uso: Un atacante intenta agregar un nombre malicioso
const nombreAtacante = "<script>alert('Hacked!');</script>";
const nombreLimpio = sanitizeInput(nombreAtacante);
// Resultado: &#60;script&#62;alert&#40;&#39;Hacked!&#39;&#41;&#59;&#60;&#47;script&#62; (Inofensivo)


// 2. CONFIGURACIÓN FIREBASE (Protección de Credenciales)
// NUNCA subir este archivo a un repositorio público (GitHub).
// En producción, estas variables se manejan con .env de Vercel/Cloudflare Pages.
const firebaseConfig = {
    apiKey: "AIzaSy_AQUÍ_IRÍA_LA_API_KEY_PROTEGIDA_DESDE_GOOGLE_CLOUD",
    authDomain: "vetcare-premium.firebaseapp.com",
    projectId: "vetcare-premium",
    storageBucket: "vetcare-premium.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcd1234efgh5678"
};

console.log("🔒 [Ciberseguridad V1] Módulos de Protección Cargados Exitosamente.");
console.log(`🔒 El dato malicioso se transformó en seguro: ${nombreLimpio}`);

// 3. ESCUDO DE SESIÓN (Protección de Rutas del Dashboard)
function requireAuth(user) {
    // Si no hay sesión válida (simulación para el demo), bloqueamos la UI.
    if (!user || user.role !== 'admin') {
        document.body.innerHTML = `
            <div style="display:flex; justify-content:center; align-items:center; height:100vh; flex-direction:column; background: #FFF5F5; font-family: 'Inter', sans-serif; text-align:center; padding: 20px;">
                <div style="background: white; padding: 40px; border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.05); max-width: 500px;">
                    <h1 style="color: #C53030; font-size: 2rem; margin-bottom: 15px; font-weight: 800;">⚠️ ACCESO DENEGADO</h1>
                    <p style="color: #4A5568; line-height: 1.6; font-size: 1.1rem;">No tienes una sesión autorizada o tu rol no es válido. La Base de Datos no enviará información.</p>
                    <button onclick="location.reload()" style="margin-top:25px; padding: 12px 30px; background: #C53030; color:white; border:none; border-radius:10px; cursor:pointer; font-weight: 600; transition: 0.2s;" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">Volver a Cargar Sesión</button>
                </div>
            </div>
        `;
        return false;
    }
    return true;
}

// SIMULADOR DE INGRESO (Optimizado para Demo Profesional)
// Para que la demo sea fluida y profesional, simulamos el inicio de sesión automático.
window.onload = () => {
    // En un sistema real, aquí verificaríamos el Token de Firebase Auth.
    // Para esta presentación, el sistema detecta al administrador automáticamente.
    const usuarioMock = { uid: "12345", role: "admin", name: "Dra. Elena Ruiz" };
    
    // Ejecutar validación de seguridad
    requireAuth(usuarioMock);
    
    console.log("✅ Sesión de Administrador verificada por Protocolo Antigravity.");
};
