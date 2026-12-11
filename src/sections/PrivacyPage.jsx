const SECTIONS = [
  ['Responsable', 'Laura Escobar Ruiz, persona natural, Medellín, Colombia. Contacto: nanescrui+workmao@gmail.com.'],
  ['Qué datos recojo', 'Nombre, correo electrónico y el mensaje que escribes en el formulario de contacto. Este sitio no usa cookies de seguimiento ni herramientas de analítica.'],
  ['Para qué los uso', 'Únicamente para responder tu mensaje y gestionar una posible colaboración. No vendo ni cedo tus datos a terceros con fines comerciales.'],
  ['Terceros y transferencia', 'El formulario se procesa a través de Formspree, un servicio con servidores en Estados Unidos. Al aceptar la casilla autorizas que tus datos pasen por ese servicio para entregarme tu mensaje.'],
  ['Cuánto tiempo los conservo', 'El tiempo necesario para atender tu solicitud, o hasta que pidas su eliminación.'],
  ['Tus derechos', 'Conocer, actualizar y rectificar tus datos; solicitar prueba de la autorización que diste; ser informado del uso que les doy; revocar la autorización y pedir la supresión de tus datos; y presentar quejas ante la Superintendencia de Industria y Comercio (SIC).'],
  ['Cómo ejercerlos', 'Escríbeme a nanescrui+workmao@gmail.com. Las consultas se responden en máximo 10 días hábiles y los reclamos en máximo 15 días hábiles, según la ley.'],
  ['Marco legal', 'Ley 1581 de 2012, Decreto 1377 de 2013 (incorporado en el Decreto 1074 de 2015) y demás normas que los modifiquen.'],
  ['Vigencia', 'Última actualización: 11-12-2026'],
]

const PrivacyPage = () => (
  <section className="min-h-screen bg-[var(--color-black)] px-6 pb-24 pt-32 md:px-16 lg:px-24">
    <div className="mx-auto max-w-3xl font-[Genos] text-lg leading-relaxed text-gray-300">
      <h1 className="mb-10 text-3xl font-bold uppercase tracking-[0.25em] text-[var(--color-red)] md:text-4xl">
        Política de privacidad
      </h1>
      {SECTIONS.map(([title, body]) => (
        <div key={title} className="mb-8">
          <h2 className="mb-2 uppercase tracking-[0.2em] text-[var(--color-red)]">{title}</h2>
          <p>{body}</p>
        </div>
      ))}
    </div>
  </section>
)

export default PrivacyPage